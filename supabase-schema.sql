-- 化点通 - Supabase 数据库表结构
-- 创建日期：2026-06-16
-- 项目：书法教学应用

-- 1. 用户学习进度表
CREATE TABLE IF NOT EXISTS learning_progress (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id INTEGER NOT NULL, -- 1-7 对应 7 个模块
  module_name VARCHAR(255) NOT NULL,
  progress_percentage INTEGER DEFAULT 0,
  completed BOOLEAN DEFAULT FALSE,
  last_accessed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 2. 书法 PK 游戏分数表
CREATE TABLE IF NOT EXISTS game_scores (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  game_mode VARCHAR(50) NOT NULL, -- 'single', 'versus', 'tournament'
  score INTEGER DEFAULT 0,
  max_combo INTEGER DEFAULT 0,
  correct_answers INTEGER DEFAULT 0,
  total_questions INTEGER DEFAULT 0,
  played_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. 临摹练习记录表
CREATE TABLE IF NOT EXISTS practice_records (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id INTEGER NOT NULL, -- 4 (临摹示范模块)
  practice_type VARCHAR(100), -- 练习类型
  duration_seconds INTEGER, -- 练习时长（秒）
  completion_status VARCHAR(50), -- 'completed', 'partial', 'abandoned'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. 作品提交记录表
CREATE TABLE IF NOT EXISTS work_submissions (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id INTEGER NOT NULL, -- 6 (创作实践模块)
  work_title VARCHAR(255),
  work_description TEXT,
  image_url TEXT, -- 作品图片 URL
  feedback TEXT, -- 教师反馈
  rating INTEGER, -- 评分 1-5
  submitted_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 启用 Row Level Security (RLS)
ALTER TABLE learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE practice_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE work_submissions ENABLE ROW LEVEL SECURITY;

-- 创建策略：用户只能访问自己的数据
CREATE POLICY "Users can view own learning progress"
  ON learning_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own learning progress"
  ON learning_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own learning progress"
  ON learning_progress FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can view own game scores"
  ON game_scores FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own game scores"
  ON game_scores FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own practice records"
  ON practice_records FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own practice records"
  ON practice_records FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can view own work submissions"
  ON work_submissions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own work submissions"
  ON work_submissions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- 创建索引以提高查询性能
CREATE INDEX idx_learning_progress_user_id ON learning_progress(user_id);
CREATE INDEX idx_game_scores_user_id ON game_scores(user_id);
CREATE INDEX idx_practice_records_user_id ON practice_records(user_id);
CREATE INDEX idx_work_submissions_user_id ON work_submissions(user_id);

-- 完成提示
SELECT '化点通数据库表创建成功！' AS result;
