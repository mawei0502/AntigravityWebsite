import { expect, test, type Page } from '@playwright/test'

function distanceFromHeader(page: Page, section: string) {
  return page.locator(section).evaluate(element => {
    const header = document.querySelector('header')!
    return Math.abs(element.getBoundingClientRect().top - header.getBoundingClientRect().bottom)
  })
}

test('首屏 CTA 将键盘访客带到研究成果区', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('link', { name: '查看研究成果' }).press('Enter')

  await expect(page).toHaveURL(/#projects$/)
  await expect.poll(() => distanceFromHeader(page, '#projects')).toBeLessThanOrEqual(2)
  await expect(page.getByRole('heading', { name: '研究成果', exact: true })).toBeInViewport({ ratio: 1 })
})

test('快速切换到最后选择的区段并恢复导航背景', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  const navigation = page.getByRole('navigation', { name: '主导航' })
  const header = page.getByRole('banner')
  const restingBlur = await header.evaluate(element => getComputedStyle(element).backdropFilter)

  await navigation.getByRole('link', { name: '项目' }).click()
  await page.waitForFunction(() => {
    const projects = document.getElementById('projects')!
    return scrollY > 5 && projects.getBoundingClientRect().top > innerHeight / 2
  })
  await expect(header).toHaveAttribute('data-scrolling', 'true')
  await navigation.getByRole('link', { name: '联系我' }).click()

  await expect(page).toHaveURL(/#contact$/)
  await expect.poll(() => distanceFromHeader(page, '#contact')).toBeLessThanOrEqual(2)
  await expect(header).not.toHaveAttribute('data-scrolling', 'true')
  await expect(header).toHaveCSS('backdrop-filter', restingBlur)
})

test('窄屏直达和刷新联系区时标题不被导航遮挡', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  const heading = page.getByRole('heading', { name: '联系我', exact: true })

  async function expectContactVisible() {
    await expect(page).toHaveURL(/#contact$/)
    await expect.poll(() => distanceFromHeader(page, '#contact')).toBeLessThanOrEqual(2)
    await expect(heading).toBeInViewport({ ratio: 1 })
    const belowHeader = await heading.evaluate(element =>
      element.getBoundingClientRect().top >= document.querySelector('header')!.getBoundingClientRect().bottom,
    )
    expect(belowHeader).toBe(true)
  }

  await test.step('直接打开联系区', async () => {
    await page.goto('/#contact')
    await expectContactVisible()
  })

  await test.step('刷新后仍定位到联系区', async () => {
    await page.reload()
    await expectContactVisible()
  })
})

test('减少动态效果时立即定位并保持常态背景', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 })
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  const navigation = page.getByRole('navigation', { name: '主导航' })
  const header = page.getByRole('banner')
  const restingBlur = await header.evaluate(element => getComputedStyle(element).backdropFilter)

  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto')
  await navigation.getByRole('link', { name: '联系我' }).press('Enter')

  expect(new URL(page.url()).hash).toBe('#contact')
  expect(await distanceFromHeader(page, '#contact')).toBeLessThanOrEqual(2)
  await expect(header).not.toHaveAttribute('data-scrolling', 'true')
  await expect(header).toHaveCSS('backdrop-filter', restingBlur)
})
