export const CATEGORY_WEIGHTS = {
  A: 0.35,
  B: 0.35,
  C: 0.2,
  D: 0.1
};

export const CATEGORY_LABELS = {
  A: '好み / 価値観',
  B: 'パフォーマンス',
  C: '性格 / コミュニケーション',
  D: '物語 / 人気'
};

export const QUESTIONS = [
  {
    id: 'A1',
    category: 'A',
    text: '理想の走りの輪郭は？',
    options: [
      { label: '攻めて切り開く', effects: [{ field: 'preference_axes.style', value: 'aggressive', weight: 2 }] },
      { label: '滑らかに流す', effects: [{ field: 'preference_axes.style', value: 'smooth', weight: 2 }] },
      { label: 'バランス重視', effects: [{ field: 'preference_axes.style', value: 'balanced', weight: 2 }] },
      { label: '状況適応型', effects: [{ field: 'preference_axes.style', value: 'adaptive', weight: 2 }] }
    ]
  },
  {
    id: 'A2',
    category: 'A',
    text: '勝負の判断は？',
    options: [
      { label: '直感で切る', effects: [{ field: 'preference_axes.mindset', value: 'instinctive', weight: 2 }] },
      { label: '戦略で組む', effects: [{ field: 'preference_axes.mindset', value: 'strategic', weight: 2 }] }
    ]
  },
  {
    id: 'A3',
    category: 'A',
    text: '推しの空気感は？',
    options: [
      { label: '炎の熱量', effects: [{ field: 'preference_axes.image', value: 'fiery', weight: 2 }] },
      { label: 'クールな鋭さ', effects: [{ field: 'preference_axes.image', value: 'cool', weight: 2 }] }
    ]
  },
  {
    id: 'A4',
    category: 'A',
    text: '惹かれる物語は？',
    options: [
      {
        label: '王者・伝説',
        effects: [
          { field: 'preference_axes.story', value: ['dynasty', 'legend', 'world_champion'], weight: 2 }
        ]
      },
      {
        label: '新人台頭・急成長',
        effects: [
          { field: 'preference_axes.story', value: ['rookie_rise', 'rapid_rise', 'academy_rise'], weight: 2 }
        ]
      },
      {
        label: '逆転・再起',
        effects: [
          { field: 'preference_axes.story', value: ['comeback', 'late_bloom', 'underdog'], weight: 2 }
        ]
      },
      {
        label: '地元・組織支援',
        effects: [
          { field: 'preference_axes.story', value: ['home_hero', 'homegrown', 'new_project'], weight: 2 }
        ]
      }
    ]
  },
  {
    id: 'A5',
    category: 'A',
    text: '共感する価値観は？',
    options: [
      { label: '個の才能', effects: [{ field: 'preference_axes.values', value: 'individual_brilliance', weight: 2 }] },
      { label: 'チームワーク', effects: [{ field: 'preference_axes.values', value: 'teamwork', weight: 2 }] },
      { label: '冷静さ', effects: [{ field: 'preference_axes.values', value: 'composure', weight: 2 }] }
    ]
  },
  {
    id: 'B1',
    category: 'B',
    text: '実走スタイルの好みは？',
    options: [
      { label: '攻撃的', effects: [{ field: 'driving_style', value: 'aggressive', weight: 2 }] },
      { label: 'スムーズ', effects: [{ field: 'driving_style', value: 'smooth', weight: 2 }] },
      { label: 'バランス', effects: [{ field: 'driving_style', value: 'balanced', weight: 2 }] },
      { label: '適応型', effects: [{ field: 'driving_style', value: 'adaptive', weight: 2 }] }
    ]
  },
  {
    id: 'B2',
    category: 'B',
    text: 'リスク許容は？',
    options: [
      { label: '限界で勝負', effects: [{ field: 'risk_profile', value: 'medium', weight: 2 }] },
      { label: '安定優先', effects: [{ field: 'risk_profile', value: 'low', weight: 2 }] }
    ]
  },
  {
    id: 'B3',
    category: 'B',
    text: '勝負を決める瞬間は？',
    options: [
      { label: '予選の一撃', effects: [{ field: 'race_strengths', value: 'qualifying', weight: 2 }] },
      { label: 'レースペース', effects: [{ field: 'race_strengths', value: 'race_pace', weight: 2 }] },
      { label: 'レースクラフト', effects: [{ field: 'race_strengths', value: 'racecraft', weight: 2 }] }
    ]
  },
  {
    id: 'B4',
    category: 'B',
    text: 'バトルで見たい武器は？',
    options: [
      { label: 'オーバーテイク', effects: [{ field: 'race_strengths', value: 'overtaking', weight: 2 }] },
      { label: '守りの巧さ', effects: [{ field: 'race_strengths', value: 'defending', weight: 2 }] },
      { label: 'スタート勝負', effects: [{ field: 'race_strengths', value: 'starts', weight: 2 }] }
    ]
  },
  {
    id: 'B5',
    category: 'B',
    text: '路面への強さは？',
    options: [
      { label: 'タイヤマネジメント', effects: [{ field: 'race_strengths', value: 'tyre_management', weight: 2 }] },
      { label: '雨の巧みさ', effects: [{ field: 'race_strengths', value: 'wet_weather', weight: 2 }] },
      { label: '変化対応力', effects: [{ field: 'race_strengths', value: 'adaptability', weight: 2 }] }
    ]
  },
  {
    id: 'B6',
    category: 'B',
    text: 'レースの芯にある強みは？',
    options: [
      { label: '安定感', effects: [{ field: 'race_strengths', value: 'consistency', weight: 2 }] },
      { label: '生の速さ', effects: [{ field: 'race_strengths', value: 'raw_speed', weight: 2 }] },
      { label: '技術フィードバック', effects: [{ field: 'race_strengths', value: 'technical_feedback', weight: 2 }] },
      { label: '守備的な読み', effects: [{ field: 'race_strengths', value: 'defensive_driving', weight: 2 }] }
    ]
  },
  {
    id: 'B7',
    category: 'B',
    text: '成績の安定感は？',
    options: [
      { label: 'エリート級', effects: [{ field: 'consistency_profile', value: 'elite', weight: 2 }] },
      { label: '堅実型', effects: [{ field: 'consistency_profile', value: 'steady', weight: 2 }] },
      { label: '平均的', effects: [{ field: 'consistency_profile', value: 'medium', weight: 2 }] },
      { label: '伸びしろ', effects: [{ field: 'consistency_profile', value: 'developing', weight: 2 }] }
    ]
  },
  {
    id: 'B8',
    category: 'B',
    text: 'プレッシャーでの強さは？',
    options: [
      { label: '大舞台で爆発', effects: [{ field: 'pressure_performance', value: 'clutch', weight: 2 }] },
      { label: '安定して強い', effects: [{ field: 'pressure_performance', value: 'steady', weight: 2 }] },
      { label: '成長途中', effects: [{ field: 'pressure_performance', value: 'developing', weight: 2 }] },
      { label: '未知数が好き', effects: [{ field: 'pressure_performance', value: 'unknown', weight: 2 }] }
    ]
  },
  {
    id: 'C1',
    category: 'C',
    text: '性格の第一印象は？',
    options: [
      { label: '冷静', effects: [{ field: 'personality_keywords', value: 'calm', weight: 2 }] },
      { label: '闘志', effects: [{ field: 'personality_keywords', value: ['driven', 'intense'], weight: 2 }] },
      { label: '華やか', effects: [{ field: 'personality_keywords', value: 'charismatic', weight: 2 }] },
      { label: '分析的', effects: [{ field: 'personality_keywords', value: 'analytical', weight: 2 }] }
    ]
  },
  {
    id: 'C2',
    category: 'C',
    text: '仕事の進め方は？',
    options: [
      { label: '几帳面に詰める', effects: [{ field: 'personality_keywords', value: 'methodical', weight: 2 }] },
      { label: 'ロジック派', effects: [{ field: 'personality_keywords', value: ['clever', 'analytical'], weight: 2 }] },
      { label: '即断で動く', effects: [{ field: 'personality_keywords', value: 'decisive', weight: 2 }] }
    ]
  },
  {
    id: 'C3',
    category: 'C',
    text: '周囲との距離感は？',
    options: [
      { label: '陽気でオープン', effects: [{ field: 'personality_keywords', value: 'playful', weight: 2 }] },
      { label: '落ち着き重視', effects: [{ field: 'personality_keywords', value: ['composed', 'calm'], weight: 2 }] },
      { label: '粘り強く信頼型', effects: [{ field: 'personality_keywords', value: ['resilient', 'determined'], weight: 2 }] }
    ]
  },
  {
    id: 'C4',
    category: 'C',
    text: '勝負時の姿勢は？',
    options: [
      { label: '怖さを恐れない', effects: [{ field: 'personality_keywords', value: ['fearless', 'intense', 'competitive'], weight: 2 }] },
      { label: '粘り強く耐える', effects: [{ field: 'personality_keywords', value: ['resilient', 'tenacious'], weight: 2 }] }
    ]
  },
  {
    id: 'C5',
    category: 'C',
    text: 'チーム内の言葉のトーンは？',
    options: [
      { label: '直球', effects: [{ field: 'communication_tone', value: 'direct', weight: 2 }] },
      { label: '落ち着き', effects: [{ field: 'communication_tone', value: 'calm', weight: 2 }] },
      { label: '技術的', effects: [{ field: 'communication_tone', value: 'technical', weight: 2 }] }
    ]
  },
  {
    id: 'C6',
    category: 'C',
    text: 'モチベーションの源は？',
    options: [
      { label: '野心・勝利欲', effects: [{ field: 'personality_keywords', value: ['ambitious', 'driven', 'tenacious'], weight: 2 }] },
      { label: '集中と規律', effects: [{ field: 'personality_keywords', value: ['focused', 'methodical'], weight: 2 }] },
      { label: '自己確信', effects: [{ field: 'personality_keywords', value: ['confident', 'determined'], weight: 2 }] }
    ]
  },
  {
    id: 'D1',
    category: 'D',
    text: '推しのキャリアステージは？',
    options: [
      { label: 'ルーキー', effects: [{ field: 'career_stage', value: 'rookie', weight: 2 }] },
      { label: '伸び盛り', effects: [{ field: 'career_stage', value: 'early', weight: 2 }] },
      { label: '全盛期', effects: [{ field: 'career_stage', value: 'prime', weight: 2 }] },
      { label: 'ベテラン', effects: [{ field: 'career_stage', value: 'veteran', weight: 2 }] }
    ]
  },
  {
    id: 'D2',
    category: 'D',
    text: '主役の型は？',
    options: [
      { label: 'レジェンド', effects: [{ field: 'persona_archetype', value: 'legend', weight: 2 }] },
      { label: 'クール', effects: [{ field: 'persona_archetype', value: 'cool', weight: 2 }] },
      { label: '炎', effects: [{ field: 'persona_archetype', value: 'fiery', weight: 2 }] },
      { label: '静', effects: [{ field: 'persona_archetype', value: 'calm', weight: 2 }] },
      { label: 'ベテラン', effects: [{ field: 'persona_archetype', value: 'veteran', weight: 2 }] }
    ]
  },
  {
    id: 'D3',
    category: 'D',
    text: '惹かれる肩書は？',
    options: [
      {
        label: '王者・記録',
        effects: [
          { field: 'fan_appeal', value: ['world_champion', 'seven_time_champion', 'four_time_champion', 'two_time_champion', 'back_to_back_champion', 'record_wins'], weight: 2 }
        ]
      },
      {
        label: '未来のスター',
        effects: [
          { field: 'fan_appeal', value: ['future_star', 'future_champion', 'future_leader', 'rookie_rise'], weight: 2 }
        ]
      },
      {
        label: '逆境の戦士',
        effects: [
          { field: 'fan_appeal', value: ['underdog', 'grit', 'comeback_story', 'late_bloom'], weight: 2 }
        ]
      },
      {
        label: '技術・知性',
        effects: [
          { field: 'fan_appeal', value: ['strategist', 'team_builder'], weight: 2 }
        ]
      },
      {
        label: '国民的ヒーロー',
        effects: [
          { field: 'fan_appeal', value: ['home_hero', 'national_pride', 'brazilian_hope'], weight: 2 }
        ]
      }
    ]
  },
  {
    id: 'D4',
    category: 'D',
    text: 'チームとの関係性は？',
    options: [
      {
        label: 'チームリーダー',
        effects: [
          { field: 'fan_appeal', value: ['team_leader', 'homegrown', 'experienced_anchor'], weight: 2 },
          { field: 'offtrack_identity', value: ['homegrown_leader', 'team_builder'], weight: 1 }
        ]
      },
      {
        label: '育成・ジュニア系',
        effects: [
          { field: 'fan_appeal', value: ['junior_graduate', 'junior_star', 'ferrari_academy', 'red_bull_junior'], weight: 2 },
          { field: 'offtrack_identity', value: ['academy_graduate', 'fast_track'], weight: 1 }
        ]
      },
      {
        label: '新プロジェクト',
        effects: [
          { field: 'fan_appeal', value: ['new_team_builder', 'team_builder'], weight: 2 },
          { field: 'offtrack_identity', value: ['steady_builder', 'team_builder'], weight: 1 }
        ]
      }
    ]
  },
  {
    id: 'D5',
    category: 'D',
    text: 'オフコースの顔は？',
    options: [
      {
        label: 'グローバルアイコン',
        effects: [
          { field: 'offtrack_identity', value: ['global_icon', 'global_ambassador'], weight: 2 }
        ]
      },
      {
        label: 'ファン人気',
        effects: [
          { field: 'offtrack_identity', value: ['fan_favorite', 'cool_head'], weight: 2 }
        ]
      },
      {
        label: '次世代・昇格ルート',
        effects: [
          { field: 'offtrack_identity', value: ['academy_graduate', 'fast_track'], weight: 2 }
        ]
      }
    ]
  },
  {
    id: 'D6',
    category: 'D',
    text: 'SNS/露出の好みは？',
    options: [
      { label: '発信が多い', effects: [{ field: 'social_presence', value: 'high', weight: 2 }] },
      { label: '控えめ', effects: [{ field: 'social_presence', value: 'medium', weight: 2 }] }
    ]
  },
  {
    id: 'D7',
    category: 'D',
    text: '物語の原点は？',
    options: [
      {
        label: 'モータースポーツ一家',
        effects: [
          { field: 'offtrack_identity', value: ['motorsport_family'], weight: 2 }
        ]
      },
      {
        label: '地元の英雄',
        effects: [
          { field: 'fan_appeal', value: ['home_hero', 'national_pride'], weight: 2 },
          { field: 'offtrack_identity', value: ['monaco_hero', 'national_pioneer'], weight: 1 }
        ]
      },
      {
        label: '再起の物語',
        effects: [
          { field: 'fan_appeal', value: ['comeback_story', 'late_bloom', 'grit'], weight: 2 },
          { field: 'offtrack_identity', value: ['comeback_story', 'grit_story'], weight: 1 }
        ]
      },
      {
        label: '育成からの昇格',
        effects: [
          { field: 'fan_appeal', value: ['junior_graduate', 'junior_star', 'red_bull_junior', 'ferrari_academy'], weight: 2 }
        ]
      }
    ]
  },
  {
    id: 'D8',
    category: 'D',
    text: '支持される理由は？',
    options: [
      {
        label: 'ファン人気',
        effects: [{ field: 'fan_appeal', value: ['fan_favorite', 'cool_head'], weight: 2 }]
      },
      {
        label: '勝ち切る力',
        effects: [{ field: 'fan_appeal', value: ['race_winner', 'record_wins', 'front_row_flash'], weight: 2 }]
      },
      {
        label: '予選番長',
        effects: [{ field: 'fan_appeal', value: ['qualifying_ace'], weight: 2 }]
      },
      {
        label: '戦略・構築力',
        effects: [{ field: 'fan_appeal', value: ['strategist', 'team_builder'], weight: 2 }]
      }
    ]
  },
  {
    id: 'D9',
    category: 'D',
    text: '推しの温度は？',
    options: [
      {
        label: '象徴的なアイコン',
        effects: [{ field: 'fan_appeal', value: ['global_icon', 'red_bull_icon', 'ferrari_star'], weight: 2 }]
      },
      {
        label: '国や地元の誇り',
        effects: [{ field: 'fan_appeal', value: ['national_pride', 'home_hero'], weight: 2 }]
      },
      {
        label: '実力で積み上げる',
        effects: [{ field: 'fan_appeal', value: ['steady_points', 'experienced_anchor'], weight: 2 }]
      }
    ]
  }
];
