-- 化点通 - Supabase 数据库表结构（V2 - 可重复执行）
-- 创建日期：2026-06-16
-- 项目：书法教学应用

-- ========================================
-- 步骤 1：删除已存在的表和策略（清理）
-- ========================================

-- 删除策略（如果已存在）
DROP POLICY IF EXISTS "Users can view own learning progress" ON learning_progress;
DROP POLICY IF EXISTS "Users can insert own learning progress" ON learning_progress;
DROP POLICY IF EXISTS "Users can update own learning progress" ON learning_progress;
DROP POLICY IF EXISTS "Users can view own game scores" ON game_scores;
DROP POLICY IF EXISTS "Users can insert own game scores" ON game_scores;
DROP POLICY IF EXISTS "Users can view own practice records" ON practice_records;
DROP POLICY IF EXISTS "Users can insert own practice records" ON practice_records;
DROP POLICY IF EXISTS "Users can view own work submissions" ON work_submissions;
DROP POLICY IF EXISTS "Users can insert own work submissions" ON work_submissions;

-- 删除表（如果已存在）
DROP TABLE IF EXISTS work_submissions CASCADE;
DROP TABLE IF EXISTS practice_records CASCADE;
DROP TABLE IF EXISTS game_scores CASCADE;
DROP TABLE IF EXISTS learning_progress CASCADE;

-- ========================================
-- 步骤 2：重新创建表
-- ========================================

-- 1. 用户学习进度表
CREATE TABLE learning_progress (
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
CREATE TABLE game_scores (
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
CREATE TABLE practice_records (
  id SERIAL PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  module_id INTEGER NOT NULL, -- 4 (临摹示范模块)
  practice_type VARCHAR(100), -- 练习类型
  duration_seconds INTEGER, -- 练习时长（秒）
  completion_status VARCHAR(50), -- 'completed', 'partial', 'abandoned'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 4. 作品提交记录表
CREATE TABLE work_submissions (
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

-- ========================================
-- 步骤 3：启用 Row Level Security (RLS)
-- ========================================

ALTER TABLE learning_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE game_scores ENABLE ROW LEVEL SECURITY;
ALTER TABLE practice_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE work_submissions ENABLE ROW LEVEL SECURITY;

-- ========================================
-- 步骤 4：创建策略（RLS Policies）
-- ========================================

-- learning_progress 表的策略
CREATE POLICY "Users can view own learning progress"
  ON learning_progress FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own learning progress"
  ON learning_progress FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own learning progress"
  ON learning_progress FOR UPDATE
  USING (auth.uid() = user_id);

-- game_scores 表的策略
CREATE POLICY "Users can view own game scores"
  ON game_scores FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own game scores"
  ON game_scores FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- practice_records 表的策略
CREATE POLICY "Users can view own practice records"
  ON practice_records FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own practice records"
  ON practice_records FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- work_submissions 表的策略
CREATE POLICY "Users can view own work submissions"
  ON work_submissions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own work submissions"
  ON work_submissions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

-- ========================================
-- 步骤 5：创建索引
-- ========================================

CREATE INDEX IF NOT EXISTS idx_learning_progress_user_id ON learning_progress(user_id);
CREATE INDEX IF NOT EXISTS idx_game_scores_user_id ON game_scores(user_id);
CREATE INDEX IF NOT EXISTS idx_practice_records_user_id ON practice_records(user_id);
CREATE INDEX IF NOT EXISTS idx_work_submissions_user_id ON work_submissions(user_id);

-- ========================================
-- 步骤 6：完成提示
-- ========================================

SELECT '化点通数据库表创建成功！(V2)' AS result;
