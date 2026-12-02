import { expect, test } from '@playwright/test'

const introduction = '基于水文机理与机器学习融合的可解释径流预报及水文预报智能体开发'

test('研究成果按方向展示三篇论文并加载原论文图表', async ({ page }) => {
  await page.goto('/#projects')
  const showcase = page.getByRole('region', { name: '研究成果' })
  const forecasting = showcase.getByRole('region', { name: '径流预报' })
  const waterResources = showcase.getByRole('region', { name: '流域水资源评估' })

  await expect(forecasting.getByRole('article')).toHaveCount(2)
  await expect(waterResources.getByRole('article')).toHaveCount(1)

  const expectedDOIs = [
    '10.1007/s00477-024-02877-y',
    '10.3390/w16213102',
    '10.1016/j.ecolind.2024.111823',
  ]

  for (const [index, doi] of expectedDOIs.entries()) {
    const card = showcase.getByRole('article').nth(index)
    const chart = card.getByRole('img')
    await expect(card.getByRole('link', { name: /^查看论文 DOI/ })).toHaveAttribute('href', `https://doi.org/${doi}`)
    await expect(chart).toHaveAttribute('loading', 'lazy')
    await chart.scrollIntoViewIfNeeded()
    await expect.poll(() => chart.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)
  }
})

test('窄屏完整居中显示单行介绍', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto('/')
  const intro = page.getByText(introduction, { exact: true })
  await expect(intro).toBeVisible()
  await page.evaluate(() => document.fonts.ready)

  for (const width of [390, 320]) {
    await page.setViewportSize({ width, height: 844 })

    const layout = await intro.evaluate(element => {
      const range = document.createRange()
      range.selectNodeContents(element)
      const text = range.getBoundingClientRect()
      const viewport = document.documentElement

      return {
        lines: range.getClientRects().length,
        textFits: text.left >= 0 && text.right <= viewport.clientWidth,
        centered: Math.abs(text.left + text.width / 2 - viewport.clientWidth / 2) < 2,
        noHorizontalScroll: viewport.scrollWidth === viewport.clientWidth,
      }
    })

    expect(layout, `${width} 像素视口`).toEqual({
      lines: 1,
      textFits: true,
      centered: true,
      noHorizontalScroll: true,
    })
  }
})

test('减少动态效果时粒子可见且不随指针变化，恢复偏好后继续动画', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')

  const canvas = page.locator('canvas')
  await expect.poll(() => canvas.evaluate(node => {
    const element = node as HTMLCanvasElement
    const context = element.getContext('2d')
    const pixels = context?.getImageData(0, 0, element.width, element.height).data
    return pixels?.some((value, index) => index % 4 === 3 && value > 0) ?? false
  })).toBe(true)

  const frame = () => canvas.evaluate(node => (node as HTMLCanvasElement).toDataURL())
  const staticFrame = await frame()
  await page.mouse.move(120, 160)
  await page.mouse.move(620, 240, { steps: 8 })
  await page.evaluate(() => new Promise<void>(resolve => {
    let frames = 0
    function sample() {
      frames += 1
      if (frames === 12) resolve()
      else requestAnimationFrame(sample)
    }
    requestAnimationFrame(sample)
  }))
  expect(await frame()).toBe(staticFrame)

  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await expect.poll(frame).not.toBe(staticFrame)
})
