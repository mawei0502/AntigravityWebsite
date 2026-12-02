type Project = {
  name: string
  insight: string
  publication: string
  image: string
  imageAlt: string
  caption: string
  doi: string
}

export const researchGroups: readonly { name: string; projects: readonly Project[] }[] = [
  {
    name: '径流预报',
    projects: [
      {
        name: '渭河流域非平稳日径流预报',
        insight: '结合两阶段序列分解、差分和增长率特征，对林家村和魏家堡站开展提前 1–7 天的径流预报。林家村测试中，EEMD–VMD 与 XGBoost 的组合在 7 个预见期的 NSE 均超过 0.95。',
        publication: 'Stochastic Environmental Research and Risk Assessment · 2025 · 第一作者',
        image: 'daily-streamflow.webp',
        imageAlt: '林家村站日径流预报在不同分解与特征提取方案下的三项指标对比',
        caption: '图 14 · 林家村站提前 1 天的 LightGBM 预报对比',
        doi: '10.1007/s00477-024-02877-y',
      },
      {
        name: '汉江流域月径流预报',
        insight: '先用奇异谱分析分解月径流序列，再用带交叉验证的递归特征消除筛选预测因子。在洋县和汉中站提前 1–7 个月的预报中，结合 LSTM 的方案表现稳定，优于直接使用 LSTM 的基线。',
        publication: 'Water · 2024 · 第一作者',
        image: 'monthly-streamflow.webp',
        imageAlt: '洋县站月径流序列经奇异谱分析分解后的 8 个分量',
        caption: '图 6 · 洋县站月径流的奇异谱分解结果',
        doi: '10.3390/w16213102',
      },
    ],
  },
  {
    name: '流域水资源评估',
    projects: [
      {
        name: '渭河流域蓝绿水资源评估',
        insight: '结合地理探测器、FLUS 和 SWAT，评估气候和土地利用变化对渭河流域水资源的影响。研究发现，蓝水和绿水流受气候影响更明显，绿水储量则对土地利用变化更敏感。',
        publication: 'Ecological Indicators · 2024 · 共同作者',
        image: 'blue-water-scenarios.webp',
        imageAlt: '不同情景下渭河流域蓝水量的空间分布地图',
        caption: '图 10 · 不同情景下的渭河流域蓝水量',
        doi: '10.1016/j.ecolind.2024.111823',
      },
    ],
  },
]
