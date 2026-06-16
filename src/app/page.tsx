'use client';

import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription } from '@/components/ui/alert';

import {
  BookOpen,
  Atom,
  Trophy,
  Target,
  FlaskConical,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Zap,
  ArrowRight,
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  UserCheck,
  Sparkles,
  AlertCircle,
} from 'lucide-react';

// ====== 情景导入组件 ======
function ScenarioImport() {
  const [selectedScenario, setSelectedScenario] = useState<number | null>(null);
  const [selectedQuestionLevel, setSelectedQuestionLevel] = useState<'basic' | 'medium' | 'advanced'>('basic');
  const [showAnswer, setShowAnswer] = useState(false);
  const [randomStudent, setRandomStudent] = useState<number | null>(null);
  const [studentRangeStart, setStudentRangeStart] = useState<number>(1);
  const [studentRangeEnd, setStudentRangeEnd] = useState<number>(45);
  const [rangeError, setRangeError] = useState<string>('');

  const scenarios = [
    {
      id: 1,
      title: '生锈的铁钉',
      description: '观察铁钉在空气中逐渐生锈的过程',
      image: '/微信图片_20260129160642_47_2.jpg',
      concepts: ['氧化反应', '缓慢氧化', '物质变化'],
      redoxExplanation: '铁与氧气反应生成氧化铁（铁锈），这是一个氧化还原反应。铁元素的化合价从0升高到+3，被氧化。',
      questions: {
        basic: {
          question: '铁钉在空气中生锈，你观察到了哪些现象？',
          answer: '观察到铁钉表面逐渐出现红褐色的物质（铁锈），颜色从银白色变为红褐色，质地变得疏松。'
        },
        medium: {
          question: '这个过程中发生了什么类型的反应？如何判断？',
          answer: '发生了氧化还原反应。通过观察元素化合价的变化：铁从0价升高到+3价，被氧化；氧从0价降低到-2价，被还原。化合价发生变化说明有电子转移。'
        },
        advanced: {
          question: '在这个反应中，什么是氧化剂？什么是还原剂？写出电子转移方向和数量。',
          answer: '氧气（O₂）是氧化剂，被还原；铁（Fe）是还原剂，被氧化。电子转移方向：Fe → O₂，每1个Fe原子失去3个电子，每1个O₂分子得到4个电子。'
        }
      }
    },
    {
      id: 2,
      title: '氧化的苹果',
      description: '苹果切开后在空气中逐渐变色的过程',
      image: '/微信图片_20260129160643_48_2.jpg',
      concepts: ['氧化反应', '缓慢氧化', '酚类物质'],
      redoxExplanation: '苹果中的酚类物质与空气中的氧气发生氧化反应，生成醌类物质，颜色变深。酚类物质的化合价升高，被氧化；氧元素的化合价降低，被还原。',
      questions: {
        basic: {
          question: '苹果切开后为什么会变色？颜色变成了什么？',
          answer: '苹果切开后暴露在空气中，与氧气发生反应，颜色从白色或淡黄色逐渐变为褐色或棕色。'
        },
        medium: {
          question: '这个变色过程属于什么类型的化学反应？本质是什么？',
          answer: '属于氧化还原反应。本质是苹果中的酚类物质被氧化，化合价升高，氧元素被还原，化合价降低，发生了电子转移。'
        },
        advanced: {
          question: '如何防止或延缓苹果氧化变色？从氧化还原反应的角度解释。',
          answer: '方法：1）柠檬汁浸泡（含维生素C，具有还原性，可优先被氧化）；2）盐糖溶液覆盖（隔绝氧气）；3）真空包装。原理：通过提供还原剂优先被氧化，或隔绝氧化剂（氧气），阻止酚类物质被氧化。'
        }
      }
    },
    {
      id: 3,
      title: '电池供电',
      description: '手机电池供电时的能量转换',
      image: '/微信图片_20260129160644_49_2.jpg',
      concepts: ['电化学', '氧化还原', '能量转换'],
      redoxExplanation: '电池放电时，锂原子失去电子（氧化），正极材料得到电子（还原），电子从负极流向正极，形成电流。',
      questions: {
        basic: {
          question: '手机电池是如何提供电力的？电子流向如何？',
          answer: '电池通过化学反应提供电力。电子从电池的负极（负极材料失去电子）流向正极（正极材料得到电子），形成电流。'
        },
        medium: {
          question: '电池放电过程中发生了什么类型的反应？写出电极反应式。',
          answer: '发生了氧化还原反应。负极：Li → Li⁺ + e⁻（氧化反应）；正极：正极材料 + e⁻ → 还原产物（还原反应）。电子通过外电路从负极流向正极。'
        },
        advanced: {
          question: '电池的电动势是如何产生的？与氧化还原反应有什么关系？',
          answer: '电池电动势来源于氧化还原反应的自由能变化。当氧化剂和还原剂被电极隔离时，它们之间的电势差就是电池电动势。氧化还原反应释放的化学能转化为电能，电动势越大，反应越容易进行。'
        }
      }
    },
    {
      id: 4,
      title: '蜡烛燃烧',
      description: '蜡烛燃烧时的发光发热现象',
      image: '/微信图片_20260129160644_50_2.jpg',
      concepts: ['燃烧反应', '氧化还原', '能量释放'],
      redoxExplanation: '蜡烛（石蜡）与氧气反应生成二氧化碳和水。碳和氢元素的化合价升高，被氧化；氧元素的化合价降低，被还原，同时释放光能和热能。',
      questions: {
        basic: {
          question: '蜡烛燃烧时你观察到了哪些现象？产物是什么？',
          answer: '观察到蜡烛燃烧时发出明亮的火焰，释放光和热，有二氧化碳气体生成（可用澄清石灰水检验），还有水蒸气产生（烧杯内壁有水珠）。'
        },
        medium: {
          question: '蜡烛燃烧属于什么类型的反应？写出化学反应方程式并标注化合价变化。',
          answer: '属于氧化还原反应。方程式：C₂₅H₅₂ + 38O₂ → 25CO₂ + 26H₂O。碳从-4价升高到+4价（被氧化），氢从+1价升高到+1价（不变），氧从0价降低到-2价（被还原）。'
        },
        advanced: {
          question: '蜡烛燃烧释放的能量来源于哪里？这个过程中氧化剂和还原剂分别是什么？',
          answer: '能量来源于化学键的断裂和形成，主要是C-H和C-C键断裂，C=O和O-H键形成释放能量。氧化剂是O₂（被还原），还原剂是石蜡（被氧化）。这是剧烈的氧化反应，同时释放光能和热能。'
        }
      }
    },
  ];

  const pickRandomStudent = () => {
    // 验证区间
    if (studentRangeStart < 1 || studentRangeEnd < 1) {
      setRangeError('学号必须大于0');
      return;
    }
    if (studentRangeStart > studentRangeEnd) {
      setRangeError('起始学号不能大于结束学号');
      return;
    }
    
    setRangeError('');
    const range = studentRangeEnd - studentRangeStart + 1;
    const studentNumber = Math.floor(Math.random() * range) + studentRangeStart;
    setRandomStudent(studentNumber);
  };

  const currentScenario = scenarios.find(s => s.id === selectedScenario);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <BookOpen className="w-5 h-5" />
            情景导入
          </CardTitle>
          <CardDescription>从生活实例中认识氧化还原反应</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-6 md:grid-cols-4 mb-6">
            {scenarios.map((scenario) => (
              <Card
                key={scenario.id}
                className={`cursor-pointer transition-all ${
                  selectedScenario === scenario.id
                    ? 'ring-2 ring-primary'
                    : 'hover:shadow-lg hover:scale-105'
                }`}
                onClick={() => setSelectedScenario(scenario.id)}
              >
                <div className="aspect-video bg-muted rounded-t-lg overflow-hidden">
                  <img
                    src={scenario.image}
                    alt={scenario.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      target.src = 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/No_image_available.svg/1280px-No_image_available.svg.png';
                    }}
                  />
                </div>
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{scenario.title}</CardTitle>
                  <CardDescription className="text-xs">{scenario.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1">
                    {scenario.concepts.map((concept) => (
                      <Badge key={concept} variant="secondary" className="text-xs">
                        {concept}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {selectedScenario && (
            <div className="space-y-4">
              <Alert>
                <Sparkles className="w-4 h-4" />
                <AlertDescription className="mt-2">
                  <strong>氧化还原解析：</strong>
                  {currentScenario?.redoxExplanation}
                </AlertDescription>
              </Alert>

              {/* 分层问题区域 */}
              <div className="space-y-4">
                <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
                  <h3 className="font-semibold mb-3 flex items-center gap-2">
                    <Target className="w-4 h-4" />
                    课堂提问（由浅入深）
                  </h3>
                  
                  {/* 难度选择按钮 */}
                  <div className="flex gap-2 mb-4 flex-wrap">
                    <Button
                      variant={selectedQuestionLevel === 'basic' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setSelectedQuestionLevel('basic');
                        setShowAnswer(false);
                      }}
                      className="flex-1 min-w-[100px]"
                    >
                      <CheckCircle2 className="w-4 h-4 mr-1" />
                      基础问题
                    </Button>
                    <Button
                      variant={selectedQuestionLevel === 'medium' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setSelectedQuestionLevel('medium');
                        setShowAnswer(false);
                      }}
                      className="flex-1 min-w-[100px]"
                    >
                      <Zap className="w-4 h-4 mr-1" />
                      中等问题
                    </Button>
                    <Button
                      variant={selectedQuestionLevel === 'advanced' ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => {
                        setSelectedQuestionLevel('advanced');
                        setShowAnswer(false);
                      }}
                      className="flex-1 min-w-[100px]"
                    >
                      <Trophy className="w-4 h-4 mr-1" />
                      高级问题
                    </Button>
                  </div>

                  {/* 问题内容 */}
                  <Card>
                    <CardContent className="p-4">
                      <div className="mb-3">
                        <span className="text-sm font-medium text-muted-foreground">问题：</span>
                        <p className="text-base mt-1">{currentScenario?.questions[selectedQuestionLevel]?.question}</p>
                      </div>
                      
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => setShowAnswer(!showAnswer)}
                        className="w-full mt-2"
                      >
                        {showAnswer ? (
                          <>
                            <ArrowUp className="w-4 h-4 mr-2" />
                            隐藏答案
                          </>
                        ) : (
                          <>
                            <ArrowDown className="w-4 h-4 mr-2" />
                            显示答案
                          </>
                        )}
                      </Button>

                      {showAnswer && (
                        <Alert className="mt-3 border-green-500 bg-green-50 dark:bg-green-950">
                          <CheckCircle2 className="w-4 h-4 text-green-600 dark:text-green-400" />
                          <AlertDescription className="mt-2">
                            <strong className="text-green-700 dark:text-green-300">参考答案：</strong>
                            <p className="mt-1 text-sm">{currentScenario?.questions[selectedQuestionLevel]?.answer}</p>
                          </AlertDescription>
                        </Alert>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <div className="flex items-center gap-3">
                  <UserCheck className="w-5 h-5 text-primary" />
                  <div>
                    <p className="font-semibold">随机点名</p>
                    <p className="text-sm text-muted-foreground">设置学号区间，点击按钮随机抽取同学回答问题</p>
                  </div>
                </div>
                <Button onClick={pickRandomStudent}>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  随机点名
                </Button>
              </div>

              {/* 学号区间设置 */}
              <div className="p-4 bg-muted/50 rounded-lg border border-border">
                <div className="flex items-center gap-4 flex-wrap">
                  <div className="flex items-center gap-2 flex-1 min-w-[150px]">
                    <Label htmlFor="range-start" className="whitespace-nowrap">起始学号:</Label>
                    <Input
                      id="range-start"
                      type="number"
                      min="1"
                      value={studentRangeStart}
                      onChange={(e) => setStudentRangeStart(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div className="flex items-center gap-2 flex-1 min-w-[150px]">
                    <Label htmlFor="range-end" className="whitespace-nowrap">结束学号:</Label>
                    <Input
                      id="range-end"
                      type="number"
                      min="1"
                      value={studentRangeEnd}
                      onChange={(e) => setStudentRangeEnd(Number(e.target.value))}
                      className="w-full"
                    />
                  </div>
                  <div className="text-sm text-muted-foreground whitespace-nowrap">
                    当前区间: {studentRangeStart} - {studentRangeEnd}
                  </div>
                </div>
                {rangeError && (
                  <Alert className="mt-3 border-red-500 bg-red-50 dark:bg-red-950">
                    <AlertCircle className="w-4 h-4" />
                    <AlertDescription className="mt-2">{rangeError}</AlertDescription>
                  </Alert>
                )}
              </div>

              {randomStudent && (
                <Alert className="border-primary">
                  <UserCheck className="w-4 h-4 text-primary" />
                  <AlertDescription className="mt-2 text-lg">
                    请 <strong className="text-primary">{randomStudent}号同学</strong> 回答：这个反应中，哪些物质被氧化？哪些物质被还原？
                  </AlertDescription>
                </Alert>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ====== 课中讲解组件 ======
function LessonExplanation() {
  const [activeSection, setActiveSection] = useState('definition');

  const sections = [
    {
      id: 'definition',
      title: '氧化还原反应定义',
      icon: <Atom className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <p className="text-lg">
            <strong>氧化还原反应：</strong>有电子转移（得失或偏移）的化学反应。
          </p>
          <Alert>
            <AlertCircle className="w-4 h-4" />
            <AlertDescription>
              <strong>判断方法：</strong>观察反应前后元素的化合价是否有变化
            </AlertDescription>
          </Alert>
          <div className="grid gap-4 md:grid-cols-2">
            <Card className="bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800">
              <CardHeader>
                <CardTitle className="text-base text-green-800 dark:text-green-200">氧化反应</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-green-700 dark:text-green-300">
                  <li>• 物质失去电子</li>
                  <li>• 元素化合价升高</li>
                  <li>• 物质被氧化</li>
                </ul>
              </CardContent>
            </Card>
            <Card className="bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800">
              <CardHeader>
                <CardTitle className="text-base text-blue-800 dark:text-blue-200">还原反应</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-blue-700 dark:text-blue-300">
                  <li>• 物质得到电子</li>
                  <li>• 元素化合价降低</li>
                  <li>• 物质被还原</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: 'rules',
      title: '守恒规律',
      icon: <Target className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <div className="space-y-3">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">电子守恒</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">氧化反应中失去的电子总数 = 还原反应中得到的电子总数</p>
                <p className="text-xs text-muted-foreground mt-2">例如：Fe + CuSO₄ = FeSO₄ + Cu 中，铁失去2个电子，铜得到2个电子</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">化合价守恒</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">氧化剂化合价降低的总数 = 还原剂化合价升高的总数</p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">质量守恒</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm">反应前后各元素的质量相等</p>
              </CardContent>
            </Card>
          </div>
        </div>
      ),
    },
    {
      id: 'examples',
      title: '典型反应',
      icon: <Sparkles className="w-5 h-5" />,
      content: (
        <div className="space-y-4">
          <div className="grid gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">燃烧反应</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-sm mb-2">2Mg + O₂ = 2MgO</p>
                <p className="text-sm text-muted-foreground">
                  镁（0价）→ 氧化镁中镁（+2价），化合价升高，被氧化
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">置换反应</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-sm mb-2">Fe + CuSO₄ = FeSO₄ + Cu</p>
                <p className="text-sm text-muted-foreground">
                  铁（0价）→ 铁离子（+2价），化合价升高，被氧化
                </p>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="text-base">化合反应</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="font-mono text-sm mb-2">2H₂ + O₂ = 2H₂O</p>
                <p className="text-sm text-muted-foreground">
                  氢（0价）→ 水（+1价），氧（0价）→ 水（-2价），都有化合价变化
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Atom className="w-5 h-5" />
            课中讲解
          </CardTitle>
          <CardDescription>系统学习氧化还原反应的基本概念和规律</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeSection} onValueChange={setActiveSection}>
            <TabsList className="grid w-full grid-cols-3">
              {sections.map((section) => (
                <TabsTrigger key={section.id} value={section.id} className="flex items-center gap-2">
                  {section.icon}
                  {section.title}
                </TabsTrigger>
              ))}
            </TabsList>
            {sections.map((section) => (
              <TabsContent key={section.id} value={section.id} className="mt-6">
                {section.content}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>
    </div>
  );
}

// ====== 电子模型组件 ======
function ElectronModel() {
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [zinoxidationState, setZinoxidationState] = useState<'idle' | 'oxidizing' | 'oxidized'>('idle');
  const [cuoixidationState, setCuoixidationState] = useState<'idle' | 'reducing' | 'reduced'>('idle');
  const [showElectrons, setShowElectrons] = useState(false);
  const [electronPositions, setElectronPositions] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [reactionStage, setReactionStage] = useState<'before' | 'during' | 'after'>('before');
  const [autoLoop, setAutoLoop] = useState(false);
  const [countdown, setCountdown] = useState<number | null>(null);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const countdownRef = useRef<NodeJS.Timeout | null>(null);

  const startAnimation = () => {
    setIsRunning(true);
    setProgress(0);
    setZinoxidationState('idle');
    setCuoixidationState('idle');
    setShowElectrons(false);
    setReactionStage('during');

    if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }

    intervalRef.current = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev + 1;

        if (newProgress >= 20) {
          setZinoxidationState('oxidizing');
          setShowElectrons(true);
          setElectronPositions([
            { id: 1, x: 30, y: 50 },
            { id: 2, x: 35, y: 55 },
          ]);
        }
        if (newProgress >= 40) {
          setElectronPositions([
            { id: 1, x: 45, y: 48 },
            { id: 2, x: 50, y: 52 },
          ]);
        }
        if (newProgress >= 60) {
          setElectronPositions([
            { id: 1, x: 60, y: 50 },
            { id: 2, x: 65, y: 55 },
          ]);
          setCuoixidationState('reducing');
        }
        if (newProgress >= 80) {
          setZinoxidationState('oxidized');
          setCuoixidationState('reduced');
          setShowElectrons(false);
          setReactionStage('after');
        }
        if (newProgress >= 100) {
          if (autoLoop) {
            // 自动循环：开始倒计时
            setIsRunning(false);
            setCountdown(2);
            
            // 清除倒计时（如果存在）
            if (countdownRef.current) {
              clearInterval(countdownRef.current);
            }

            // 开始倒计时
            countdownRef.current = setInterval(() => {
              setCountdown((prev) => {
                if (prev === null || prev <= 1) {
                  if (countdownRef.current) {
                    clearInterval(countdownRef.current);
                    countdownRef.current = null;
                  }
                  setCountdown(null);
                  startAnimation();
                  return null;
                }
                return prev - 1;
              });
            }, 1000);
          } else {
            setIsRunning(false);
          }
          if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
          }
          return 100;
        }
        return newProgress;
      });
    }, 50);
  };

  const resetAnimation = () => {
    setIsRunning(false);
    setProgress(0);
    setZinoxidationState('idle');
    setCuoixidationState('idle');
    setShowElectrons(false);
    setElectronPositions([]);
    setReactionStage('before');
    setCountdown(null);
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    if (countdownRef.current) {
      clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
  };

  const replayAnimation = () => {
    resetAnimation();
    setTimeout(() => {
      startAnimation();
    }, 100);
  };

  // 组件卸载时清除定时器
  useEffect(() => {
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      if (countdownRef.current) {
        clearInterval(countdownRef.current);
      }
    };
  }, []);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Atom className="w-5 h-5" />
            电子模型演示
          </CardTitle>
          <CardDescription>可视化展示电子转移过程</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* 动画展示区 */}
            <div className="aspect-video bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-900 dark:to-slate-950 rounded-lg p-6 relative overflow-hidden border-2 border-slate-700 shadow-2xl">
              {/* 反应方程式 */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-slate-800/90 backdrop-blur px-4 py-2 rounded-lg border border-slate-600 z-10">
                <p className="font-mono text-sm text-white">Zn + CuSO₄ → ZnSO₄ + Cu</p>
              </div>

              {/* 进度条 */}
              {isRunning && (
                <div className="absolute top-16 left-1/2 -translate-x-1/2 w-3/4">
                  <Progress value={progress} className="bg-slate-700" />
                </div>
              )}

              {/* 电子转移动画 */}
              <div className="absolute inset-0 flex items-center justify-center mt-8">
                {/* Zn原子 */}
                <div className="relative" style={{ left: '15%' }}>
                  <div
                    className={`w-24 h-24 rounded-full flex items-center justify-center text-3xl font-bold transition-all duration-500 shadow-2xl ${
                      zinoxidationState === 'oxidized'
                        ? 'bg-gradient-to-br from-blue-400 to-blue-600 text-white ring-4 ring-blue-300'
                        : zinoxidationState === 'oxidizing'
                        ? 'bg-gradient-to-br from-gray-400 to-gray-500 text-white animate-pulse ring-4 ring-yellow-400'
                        : 'bg-gradient-to-br from-gray-400 to-gray-500 text-white shadow-lg'
                    }`}
                  >
                    Zn
                  </div>
                  {/* 电荷标识 */}
                  {zinoxidationState === 'oxidized' && (
                    <div className="absolute -top-1 -right-1 w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-sm font-bold animate-bounce">
                      2+
                    </div>
                  )}
                  {zinoxidationState === 'oxidizing' && (
                    <Badge className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-yellow-500 text-black font-bold animate-pulse">
                      失去e⁻
                    </Badge>
                  )}
                  {/* 原子核 */}
                  {zinoxidationState === 'oxidized' && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-8 h-8 bg-white rounded-full opacity-30"></div>
                    </div>
                  )}
                </div>

                {/* 反应箭头 */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <ArrowRight className={`w-16 h-16 text-slate-500 transition-all ${isRunning ? 'animate-pulse' : ''}`} />
                </div>

                {/* 电子 */}
                {showElectrons && electronPositions.map((electron) => (
                  <div
                    key={electron.id}
                    className="absolute w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold bg-gradient-to-br from-yellow-400 to-yellow-600 border-2 border-yellow-300 z-20 shadow-lg"
                    style={{
                      left: `${electron.x}%`,
                      top: `${electron.y}%`,
                      animation: 'ping 1s ease-in-out infinite',
                    }}
                  >
                    e⁻
                  </div>
                ))}

                {/* CuSO₄溶液/生成物 */}
                <div className="relative" style={{ right: '15%' }}>
                  {reactionStage === 'before' || reactionStage === 'during' ? (
                    <div className="relative">
                      {/* 溶液容器 */}
                      <div className={`w-32 h-32 rounded-lg flex flex-col items-center justify-center text-sm font-bold transition-all duration-500 border-2 ${
                        cuoixidationState === 'reduced'
                          ? 'bg-gradient-to-br from-orange-300 to-orange-500 text-orange-900 border-orange-400'
                          : cuoixidationState === 'reducing'
                          ? 'bg-gradient-to-br from-blue-200 to-blue-400 text-blue-900 border-blue-400 animate-pulse'
                          : 'bg-gradient-to-br from-blue-200 to-blue-400 text-blue-900 border-blue-400'
                      }`}>
                        <div className="text-lg">CuSO₄</div>
                        <div className="text-xs mt-1">溶液</div>
                      </div>
                      {cuoixidationState === 'reducing' && (
                        <Badge className="absolute -top-2 -right-2 bg-green-500 text-white font-bold animate-pulse">
                          得到e⁻
                        </Badge>
                      )}
                      {/* 水波纹效果 */}
                      <div className="absolute bottom-0 left-0 right-0 h-4 bg-blue-300/50 rounded-b-lg overflow-hidden">
                        <div className="w-full h-full animate-[wave_2s_ease-in-out_infinite]"></div>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-col gap-3">
                      {/* Cu原子 */}
                      <div className="relative">
                        <div className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold bg-gradient-to-br from-orange-400 to-orange-600 text-white shadow-xl animate-bounce">
                          Cu
                        </div>
                        <Badge className="absolute -top-1 -right-1 bg-red-500 text-white text-xs">
                          0
                        </Badge>
                      </div>
                      {/* ZnSO₄溶液 */}
                      <div className="w-28 h-20 rounded-lg flex items-center justify-center text-xs font-bold bg-gradient-to-br from-cyan-200 to-cyan-400 text-cyan-900 border-2 border-cyan-400">
                        <div>ZnSO₄</div>
                        <div className="ml-2 text-[10px]">溶液</div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 反应完成标志 */}
              {progress >= 100 && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-30">
                  <div className="text-white text-center p-6">
                    <CheckCircle2 className="w-20 h-20 mx-auto mb-4 text-green-400 animate-pulse" />
                    <div className="text-3xl font-bold mb-2">反应完成</div>
                    <div className="text-base mb-4 text-slate-300">
                      Zn失去2个电子 → Cu²⁺得到2个电子
                    </div>
                    {countdown !== null && (
                      <div className="mb-4 flex items-center justify-center gap-2 text-yellow-400">
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        <span className="text-lg font-semibold">{countdown} 秒后自动重新开始</span>
                      </div>
                    )}
                    <div className="flex justify-center gap-4 text-sm">
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-blue-500 rounded-full"></div>
                        <span>Zn → Zn²⁺</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 bg-orange-500 rounded-full"></div>
                        <span>Cu²⁺ → Cu</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* 反应前后对比 */}
              {reactionStage === 'after' && progress < 100 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-4">
                  <Badge className="bg-blue-500 text-white">反应物</Badge>
                  <ArrowRight className="w-4 h-4 text-white" />
                  <Badge className="bg-orange-500 text-white">生成物</Badge>
                </div>
              )}
            </div>

            {/* 控制按钮 */}
            <div className="space-y-3">
              <div className="flex gap-3">
                {!isRunning && progress < 100 && (
                  <Button onClick={startAnimation} className="flex-1 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700">
                    <Play className="w-4 h-4 mr-2" />
                    开始演示
                  </Button>
                )}
                {isRunning && (
                  <Button onClick={resetAnimation} variant="outline" className="flex-1 border-slate-600 hover:bg-slate-800">
                    <RotateCcw className="w-4 h-4 mr-2" />
                    停止/重置
                  </Button>
                )}
                {!isRunning && progress >= 100 && (
                  <Button onClick={replayAnimation} className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700">
                    <RefreshCw className="w-4 h-4 mr-2" />
                    重新播放
                  </Button>
                )}
              </div>

              {/* 自动循环开关 */}
              {!isRunning && (
                <div className="flex items-center justify-between p-3 bg-slate-800/50 dark:bg-slate-900/50 rounded-lg border border-slate-700">
                  <div className="flex items-center gap-2">
                    <RefreshCw className={`w-4 h-4 ${autoLoop ? 'text-green-500' : 'text-slate-500'}`} />
                    <span className="text-sm">自动循环播放</span>
                  </div>
                  <Button
                    variant={autoLoop ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setAutoLoop(!autoLoop)}
                    className={autoLoop ? 'bg-green-600 hover:bg-green-700' : 'border-slate-600 hover:bg-slate-800'}
                  >
                    {autoLoop ? '已开启' : '已关闭'}
                  </Button>
                </div>
              )}

              {/* 自动循环提示 */}
              {autoLoop && !isRunning && progress < 100 && (
                <Alert className="bg-green-50 dark:bg-green-950 border-green-500">
                  <RefreshCw className="w-4 h-4 text-green-600 dark:text-green-400" />
                  <AlertDescription className="mt-2 text-sm">
                    演示将自动循环播放，每次完成后会自动重新开始
                  </AlertDescription>
                </Alert>
              )}
            </div>

            {/* 反应说明 */}
            <div className="grid gap-4 md:grid-cols-2">
              <Card className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-950 dark:to-orange-950 border-red-200 dark:border-red-800">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Badge className="bg-red-500">还原剂</Badge>
                    Zn（锌）
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-red-600 dark:text-red-400 font-bold">氧化前：</span>
                      <span>Zn (0价)</span>
                      <span className="text-gray-400">→</span>
                      <div className="w-6 h-6 bg-gray-400 rounded-full flex items-center justify-center text-white text-xs font-bold">Zn</div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-red-600 dark:text-red-400 font-bold">氧化后：</span>
                      <span>Zn²⁺ (+2价)</span>
                      <span className="text-gray-400">→</span>
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">Zn</div>
                      <span className="text-xs bg-red-500 text-white px-1 rounded">2+</span>
                    </div>
                    <div className="pt-2 border-t border-red-200 dark:border-red-800">
                      <p className="text-red-700 dark:text-red-300">
                        <strong>失去2个电子</strong>，化合价从0升高到+2，<strong>被氧化</strong>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-cyan-50 dark:from-green-950 dark:to-cyan-950 border-green-200 dark:border-green-800">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base flex items-center gap-2">
                    <Badge className="bg-green-500">氧化剂</Badge>
                    CuSO₄（硫酸铜）
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <span className="text-green-600 dark:text-green-400 font-bold">还原前：</span>
                      <span>Cu²⁺ (+2价)</span>
                      <span className="text-gray-400">→</span>
                      <div className="w-6 h-6 bg-blue-400 rounded-full flex items-center justify-center text-white text-xs font-bold">Cu</div>
                      <span className="text-xs bg-blue-500 text-white px-1 rounded">2+</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-green-600 dark:text-green-400 font-bold">还原后：</span>
                      <span>Cu (0价)</span>
                      <span className="text-gray-400">→</span>
                      <div className="w-6 h-6 bg-orange-500 rounded-full flex items-center justify-center text-white text-xs font-bold">Cu</div>
                    </div>
                    <div className="pt-2 border-t border-green-200 dark:border-green-800">
                      <p className="text-green-700 dark:text-green-300">
                        <strong>得到2个电子</strong>，化合价从+2降低到0，<strong>被还原</strong>
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* 反应方程式详解 */}
            <Alert className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-950 dark:to-pink-950 border-purple-200 dark:border-purple-800">
              <Sparkles className="w-4 h-4 text-purple-600 dark:text-purple-400" />
              <AlertDescription className="mt-2">
                <div className="font-semibold text-purple-700 dark:text-purple-300 mb-2">反应方程式详解：</div>
                <div className="text-sm space-y-2">
                  <div className="font-mono bg-white dark:bg-slate-800 p-3 rounded-lg">
                    <div>Zn (0价) + Cu²⁺ (+2价) + SO₄²⁻ → Zn²⁺ (+2价) + SO₄²⁻ + Cu (0价)</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                    <div className="bg-white dark:bg-slate-800 p-2 rounded">
                      <div className="font-bold text-red-600 mb-1">氧化反应</div>
                      <div className="font-mono">Zn - 2e⁻ → Zn²⁺</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-2 rounded">
                      <div className="font-bold text-green-600 mb-1">还原反应</div>
                      <div className="font-mono">Cu²⁺ + 2e⁻ → Cu</div>
                    </div>
                    <div className="bg-white dark:bg-slate-800 p-2 rounded">
                      <div className="font-bold text-purple-600 mb-1">总反应</div>
                      <div className="font-mono">Zn + Cu²⁺ → Zn²⁺ + Cu</div>
                    </div>
                  </div>
                </div>
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ====== PK游戏组件 ======
function PKGame() {
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [allQuestions] = useState([
    {
      id: 1,
      question: '判断下列反应是否为氧化还原反应：2Na + Cl₂ = 2NaCl',
      isRedox: true,
      explanation: '钠元素的化合价从0升到+1，氯元素的化合价从0降到-1，有化合价变化，是氧化还原反应。',
      difficulty: 'easy' as const,
    },
    {
      id: 2,
      question: '判断下列反应是否为氧化还原反应：HCl + NaOH = NaCl + H₂O',
      isRedox: false,
      explanation: '所有元素的化合价都没有变化，不是氧化还原反应（中和反应）。',
      difficulty: 'easy' as const,
    },
    {
      id: 3,
      question: '判断下列反应是否为氧化还原反应：2H₂ + O₂ = 2H₂O',
      isRedox: true,
      explanation: '氢元素的化合价从0升到+1，氧元素的化合价从0降到-2，有化合价变化，是氧化还原反应。',
      difficulty: 'easy' as const,
    },
    {
      id: 4,
      question: '判断下列反应是否为氧化还原反应：CaCO₃ = CaO + CO₂',
      isRedox: false,
      explanation: '所有元素的化合价都没有变化，不是氧化还原反应（分解反应）。',
      difficulty: 'easy' as const,
    },
    {
      id: 5,
      question: '判断下列反应是否为氧化还原反应：Fe₂O₃ + 3CO = 2Fe + 3CO₂',
      isRedox: true,
      explanation: '铁元素的化合价从+3降到0，碳元素的化合价从+2升到+4，有化合价变化，是氧化还原反应。',
      difficulty: 'easy' as const,
    },
    {
      id: 6,
      question: '判断下列反应是否为氧化还原反应：NaOH + H₂SO₄ = Na₂SO₄ + 2H₂O',
      isRedox: false,
      explanation: '所有元素的化合价都没有变化，不是氧化还原反应（中和反应）。',
      difficulty: 'easy' as const,
    },
    {
      id: 7,
      question: '判断下列反应是否为氧化还原反应：Zn + 2HCl = ZnCl₂ + H₂↑',
      isRedox: true,
      explanation: '锌元素的化合价从0升到+2，氢元素的化合价从+1降到0，有化合价变化，是氧化还原反应。',
      difficulty: 'easy' as const,
    },
    {
      id: 8,
      question: '判断下列反应是否为氧化还原反应：CuSO₄ + 2NaOH = Cu(OH)₂↓ + Na₂SO₄',
      isRedox: false,
      explanation: '所有元素的化合价都没有变化，不是氧化还原反应（复分解反应）。',
      difficulty: 'medium' as const,
    },
    {
      id: 9,
      question: '判断下列反应是否为氧化还原反应：4Fe + 3O₂ = 2Fe₂O₃',
      isRedox: true,
      explanation: '铁元素的化合价从0升到+3，氧元素的化合价从0降到-2，有化合价变化，是氧化还原反应。',
      difficulty: 'medium' as const,
    },
    {
      id: 10,
      question: '判断下列反应是否为氧化还原反应：KNO₃ + NaCl = KCl + NaNO₃',
      isRedox: false,
      explanation: '所有元素的化合价都没有变化，不是氧化还原反应（复分解反应）。',
      difficulty: 'medium' as const,
    },
    {
      id: 11,
      question: '判断下列反应是否为氧化还原反应：CH₄ + 2O₂ = CO₂ + 2H₂O',
      isRedox: true,
      explanation: '碳元素的化合价从-4升到+4，氢元素的化合价从+1升到+1，氧元素的化合价从0降到-2，有化合价变化，是氧化还原反应。',
      difficulty: 'medium' as const,
    },
    {
      id: 12,
      question: '判断下列反应是否为氧化还原反应：NH₄Cl + NaOH = NaCl + NH₃↑ + H₂O',
      isRedox: false,
      explanation: '所有元素的化合价都没有变化，不是氧化还原反应（复分解反应）。',
      difficulty: 'medium' as const,
    },
    {
      id: 13,
      question: '判断下列反应是否为氧化还原反应：2KMnO₄ = K₂MnO₄ + MnO₂ + O₂↑',
      isRedox: true,
      explanation: '锰元素的化合价从+7降到+6和+4，氧元素的化合价从-2升到0，有化合价变化，是氧化还原反应。',
      difficulty: 'medium' as const,
    },
    {
      id: 14,
      question: '判断下列反应是否为氧化还原反应：Na₂CO₃ + 2HCl = 2NaCl + H₂O + CO₂↑',
      isRedox: false,
      explanation: '所有元素的化合价都没有变化，不是氧化还原反应（复分解反应）。',
      difficulty: 'medium' as const,
    },
    {
      id: 15,
      question: '判断下列反应是否为氧化还原反应：2KClO₃ = 2KCl + 3O₂↑',
      isRedox: true,
      explanation: '氯元素的化合价从+5降到-1，氧元素的化合价从-2升到0，有化合价变化，是氧化还原反应。',
      difficulty: 'hard' as const,
    },
    {
      id: 16,
      question: '判断下列反应是否为氧化还原反应：BaCl₂ + Na₂SO₄ = BaSO₄↓ + 2NaCl',
      isRedox: false,
      explanation: '所有元素的化合价都没有变化，不是氧化还原反应（复分解反应）。',
      difficulty: 'hard' as const,
    },
    {
      id: 17,
      question: '判断下列反应是否为氧化还原反应：2H₂O₂ = 2H₂O + O₂↑',
      isRedox: true,
      explanation: '氧元素的化合价从-1部分降到-2（水），部分升到0（氧气），有化合价变化，是氧化还原反应（歧化反应）。',
      difficulty: 'hard' as const,
    },
    {
      id: 18,
      question: '判断下列反应是否为氧化还原反应：NH₃ + HCl = NH₄Cl',
      isRedox: false,
      explanation: '所有元素的化合价都没有变化，不是氧化还原反应（化合反应）。',
      difficulty: 'hard' as const,
    },
    {
      id: 19,
      question: '判断下列反应是否为氧化还原反应：2Mg + CO₂ = 2MgO + C',
      isRedox: true,
      explanation: '镁元素的化合价从0升到+2，碳元素的化合价从+4降到0，氧元素的化合价从-2升到-2，有化合价变化，是氧化还原反应。',
      difficulty: 'hard' as const,
    },
    {
      id: 20,
      question: '判断下列反应是否为氧化还原反应：Ca(OH)₂ + CO₂ = CaCO₃↓ + H₂O',
      isRedox: false,
      explanation: '所有元素的化合价都没有变化，不是氧化还原反应（复分解反应）。',
      difficulty: 'hard' as const,
    },
  ]);

  const [questions, setQuestions] = useState<Array<typeof allQuestions[0]>>(() => {
    return allQuestions.filter(q => q.difficulty === 'medium');
  });
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [userAnswer, setUserAnswer] = useState<boolean | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // 根据难度筛选题目
  const handleDifficultyChange = (newDifficulty: 'easy' | 'medium' | 'hard') => {
    setDifficulty(newDifficulty);
    const filteredQuestions = allQuestions.filter(q => q.difficulty === newDifficulty);
    setQuestions(filteredQuestions);
    setCurrentQuestion(0);
    setScore(0);
    setAnswered(false);
    setUserAnswer(null);
    setShowExplanation(false);
  };

  const handleAnswer = (answer: boolean) => {
    setAnswered(true);
    setUserAnswer(answer);
    setShowExplanation(true);
    if (answer === questions[currentQuestion].isRedox) {
      setScore(score + 10);
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setAnswered(false);
      setUserAnswer(null);
      setShowExplanation(false);
    }
  };

  const refreshQuestions = () => {
    const shuffled = [...questions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setCurrentQuestion(0);
    setScore(0);
    setAnswered(false);
    setUserAnswer(null);
    setShowExplanation(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5" />
              氧化还原反应判断PK游戏
            </CardTitle>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <Button
                  onClick={() => handleDifficultyChange('easy')}
                  variant={difficulty === 'easy' ? 'default' : 'outline'}
                  size="sm"
                >
                  简单
                </Button>
                <Button
                  onClick={() => handleDifficultyChange('medium')}
                  variant={difficulty === 'medium' ? 'default' : 'outline'}
                  size="sm"
                >
                  中等
                </Button>
                <Button
                  onClick={() => handleDifficultyChange('hard')}
                  variant={difficulty === 'hard' ? 'default' : 'outline'}
                  size="sm"
                >
                  困难
                </Button>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-1">
                得分: {score}
              </Badge>
              <Button onClick={refreshQuestions} variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-1" />
                刷新题目
              </Button>
            </div>
          </div>
          <CardDescription>
            进度: {currentQuestion + 1}/{questions.length}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            <Progress value={((currentQuestion + 1) / questions.length) * 100} />

            <div className="p-6 bg-muted rounded-lg">
              <h3 className="text-lg font-semibold mb-4">{questions[currentQuestion].question}</h3>

              {!answered && (
                <div className="grid gap-3 md:grid-cols-2">
                  <Button
                    onClick={() => handleAnswer(true)}
                    className="h-20 text-lg"
                    variant="default"
                  >
                    <CheckCircle2 className="w-5 h-5 mr-2" />
                    是氧化还原反应
                  </Button>
                  <Button
                    onClick={() => handleAnswer(false)}
                    className="h-20 text-lg"
                    variant="outline"
                  >
                    <XCircle className="w-5 h-5 mr-2" />
                    不是氧化还原反应
                  </Button>
                </div>
              )}

              {showExplanation && (
                <div className="mt-4 p-4 bg-background rounded-lg border-2">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">
                      {userAnswer === questions[currentQuestion].isRedox ? '✅' : '❌'}
                    </span>
                    <div>
                      <p className="font-semibold mb-2">
                        {userAnswer === questions[currentQuestion].isRedox ? '正确！' : '错误！'}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {questions[currentQuestion].explanation}
                      </p>
                    </div>
                  </div>
                  {currentQuestion < questions.length - 1 && (
                    <Button onClick={nextQuestion} className="mt-4">
                      下一题 →
                    </Button>
                  )}
                  {currentQuestion === questions.length - 1 && (
                    <div className="mt-4 space-y-2">
                      <p className="font-semibold text-center">游戏结束！最终得分：{score}分</p>
                      <Button
                        onClick={() => {
                          setCurrentQuestion(0);
                          setScore(0);
                          setAnswered(false);
                          setUserAnswer(null);
                          setShowExplanation(false);
                        }}
                        className="w-full"
                      >
                        重新开始
                      </Button>
                      <Button onClick={refreshQuestions} className="w-full" variant="outline">
                        <RefreshCw className="w-4 h-4 mr-2" />
                        刷新新题目
                      </Button>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-4 bg-primary/10 rounded-lg text-center">
              <p className="font-bold text-lg">判断方法口诀</p>
              <p className="text-sm text-muted-foreground mt-1">
                化合价有变化 → 氧化还原反应
              </p>
              <p className="text-sm text-muted-foreground">
                化合价无变化 → 非氧化还原反应
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ====== 消消乐游戏组件 ======
function Match3Game() {
  interface Card {
    id: number;
    equation: string;
    isRedox: boolean;
    isSelected: boolean;
    isMatched: boolean;
  }

  // 难度配置
  const difficultyConfig = {
    easy: { timeLimit: 90, cardPairs: 4, name: '简单', description: '90秒，4对卡片' },
    medium: { timeLimit: 60, cardPairs: 6, name: '中等', description: '60秒，6对卡片' },
    hard: { timeLimit: 45, cardPairs: 8, name: '困难', description: '45秒，8对卡片' },
  };

  // 题目库：氧化还原反应和非氧化还原反应
  const allQuestions: Array<{ equation: string; isRedox: boolean }> = [
    { equation: '2H₂ + O₂ → 2H₂O', isRedox: true },
    { equation: 'Fe + CuSO₄ → FeSO₄ + Cu', isRedox: true },
    { equation: 'NaOH + HCl → NaCl + H₂O', isRedox: false },
    { equation: 'CuO + H₂ → Cu + H₂O', isRedox: true },
    { equation: 'Na₂CO₃ + CaCl₂ → 2NaCl + CaCO₃', isRedox: false },
    { equation: '2Na + Cl₂ → 2NaCl', isRedox: true },
    { equation: 'Mg + 2HCl → MgCl₂ + H₂', isRedox: true },
    { equation: 'H₂SO₄ + 2KOH → K₂SO₄ + 2H₂O', isRedox: false },
    { equation: 'C + O₂ → CO₂', isRedox: true },
    { equation: 'AgNO₃ + NaCl → AgCl + NaNO₃', isRedox: false },
    { equation: 'Zn + CuSO₄ → ZnSO₄ + Cu', isRedox: true },
    { equation: '2KMnO₄ → K₂MnO₄ + MnO₂ + O₂', isRedox: true },
    { equation: 'CaCO₃ → CaO + CO₂', isRedox: false },
    { equation: '2H₂O₂ → 2H₂O + O₂', isRedox: true },
    { equation: 'HCl + NaOH → NaCl + H₂O', isRedox: false },
    { equation: 'CO₂ + C → 2CO', isRedox: true },
    { equation: 'KCl + AgNO₃ → AgCl + KNO₃', isRedox: false },
    { equation: 'S + O₂ → SO₂', isRedox: true },
    { equation: 'BaCl₂ + Na₂SO₄ → BaSO₄ + 2NaCl', isRedox: false },
    { equation: '4Fe + 3O₂ → 2Fe₂O₃', isRedox: true },
  ];

  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('medium');
  const [cards, setCards] = useState<Card[]>([]);
  const [selectedCards, setSelectedCards] = useState<number[]>([]);
  const [score, setScore] = useState(0);
  const [matchesFound, setMatchesFound] = useState(0);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameActive, setGameActive] = useState(false);
  const [showMessage, setShowMessage] = useState(false);
  const [message, setMessage] = useState('');
  const [messageType, setMessageType] = useState<'success' | 'error'>('success');

  // 初始化游戏
  const startGame = () => {
    const config = difficultyConfig[difficulty];
    
    // 根据难度选择题目数量
    const pairsCount = config.cardPairs;
    const redoxQuestions = allQuestions.filter(q => q.isRedox).sort(() => Math.random() - 0.5).slice(0, pairsCount);
    const nonRedoxQuestions = allQuestions.filter(q => !q.isRedox).sort(() => Math.random() - 0.5).slice(0, pairsCount);
    const selectedQuestions = [...redoxQuestions, ...nonRedoxQuestions];

    // 创建卡片
    const newCards: Card[] = selectedQuestions.map((q, index) => ({
      id: index,
      equation: q.equation,
      isRedox: q.isRedox,
      isSelected: false,
      isMatched: false,
    }));

    // 随机打乱卡片顺序
    const shuffledCards = newCards.sort(() => Math.random() - 0.5);

    setCards(shuffledCards);
    setSelectedCards([]);
    setScore(0);
    setMatchesFound(0);
    setTimeLeft(config.timeLimit);
    setGameActive(true);
    setShowMessage(false);
  };

  // 处理卡片选择
  const handleCardClick = (cardId: number) => {
    if (!gameActive) return;

    const card = cards.find(c => c.id === cardId);
    if (!card || card.isMatched || card.isSelected) return;
    if (selectedCards.length >= 2) return;

    const newSelectedCards = [...selectedCards, cardId];
    setSelectedCards(newSelectedCards);

    const updatedCards = cards.map(c =>
      c.id === cardId ? { ...c, isSelected: true } : c
    );
    setCards(updatedCards);

    // 如果选择了两张卡片，检查是否匹配
    if (newSelectedCards.length === 2) {
      const [firstId, secondId] = newSelectedCards;
      const firstCard = cards.find(c => c.id === firstId);
      const secondCard = cards.find(c => c.id === secondId);

      if (firstCard && secondCard) {
        // 判断：同是氧化还原 或 同是非氧化还原，都能消
        const isMatch = firstCard.isRedox === secondCard.isRedox;

        setTimeout(() => {
          if (isMatch) {
            // 匹配成功
            const matchedCards = cards.map(c =>
              c.id === firstId || c.id === secondId
                ? { ...c, isMatched: true, isSelected: false }
                : c
            );
            setCards(matchedCards);
            setScore(score + 10);
            setMatchesFound(matchesFound + 1);
            setMessage('✅ 匹配成功！');
            setMessageType('success');
          } else {
            // 匹配失败
            const unmatchedCards = cards.map(c =>
              c.id === firstId || c.id === secondId
                ? { ...c, isSelected: false }
                : c
            );
            setCards(unmatchedCards);
            setMessage('❌ 不匹配，请重新选择！');
            setMessageType('error');
            setScore(Math.max(0, score - 5));
          }

          setShowMessage(true);
          setSelectedCards([]);
          setTimeout(() => setShowMessage(false), 1500);
        }, 500);
      }
    }
  };

  // 计时器
  useEffect(() => {
    if (!gameActive || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setGameActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameActive, timeLeft]);

  // 检查游戏是否结束
  useEffect(() => {
    const config = difficultyConfig[difficulty];
    if (matchesFound === config.cardPairs) {
      setGameActive(false);
      setMessage(`🎉 恭喜完成！得分：${score}`);
      setMessageType('success');
      setShowMessage(true);
    }
  }, [matchesFound, score, difficulty]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            消消乐游戏
          </CardTitle>
          <CardDescription>判断反应类型，相同类型的配对消除</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* 难度选择 */}
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div>
                <h3 className="font-semibold mb-2">选择难度</h3>
                <p className="text-sm text-muted-foreground">选择适合你的挑战等级</p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant={difficulty === 'easy' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setDifficulty('easy');
                    setGameActive(false);
                  }}
                  disabled={gameActive}
                  className="flex flex-col items-center min-w-[100px]"
                >
                  <CheckCircle2 className="w-5 h-5 mb-1" />
                  <div className="text-xs">简单</div>
                  <div className="text-xs text-muted-foreground">90秒</div>
                </Button>
                <Button
                  variant={difficulty === 'medium' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setDifficulty('medium');
                    setGameActive(false);
                  }}
                  disabled={gameActive}
                  className="flex flex-col items-center min-w-[100px]"
                >
                  <Zap className="w-5 h-5 mb-1" />
                  <div className="text-xs">中等</div>
                  <div className="text-xs text-muted-foreground">60秒</div>
                </Button>
                <Button
                  variant={difficulty === 'hard' ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => {
                    setDifficulty('hard');
                    setGameActive(false);
                  }}
                  disabled={gameActive}
                  className="flex flex-col items-center min-w-[100px]"
                >
                  <Trophy className="w-5 h-5 mb-1" />
                  <div className="text-xs">困难</div>
                  <div className="text-xs text-muted-foreground">45秒</div>
                </Button>
              </div>
            </div>

            {/* 游戏控制面板 */}
            <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
              <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold">得分：{score}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Target className="w-5 h-5 text-blue-500" />
                  <span className="font-semibold">匹配：{matchesFound}/{difficultyConfig[difficulty].cardPairs}</span>
                </div>
                <div className="flex items-center gap-2">
                  <RefreshCw className="w-5 h-5 text-green-500" />
                  <span className="font-semibold">时间：{timeLeft}秒</span>
                </div>
              </div>
              {!gameActive && (
                <Button onClick={startGame} className="font-semibold">
                  <Play className="w-4 h-4 mr-2" />
                  {timeLeft === difficultyConfig[difficulty].timeLimit ? '开始游戏' : '重新开始'}
                </Button>
              )}
            </div>

            {/* 消息提示 */}
            {showMessage && (
              <Alert className={messageType === 'success' ? 'border-green-500 bg-green-50 dark:bg-green-950' : 'border-red-500 bg-red-50 dark:bg-red-950'}>
                <AlertDescription className="text-center text-lg">
                  {message}
                </AlertDescription>
              </Alert>
            )}

            {/* 游戏结束提示 */}
            {!gameActive && timeLeft === 0 && matchesFound < difficultyConfig[difficulty].cardPairs && (
              <Alert className="border-orange-500 bg-orange-50 dark:bg-orange-950">
                <AlertCircle className="w-4 h-4" />
                <AlertDescription className="mt-2">
                  ⏰ 时间到！匹配了 {matchesFound} 对，得分：{score}
                </AlertDescription>
              </Alert>
            )}

            {/* 游戏卡片区域 */}
            <div className={`grid gap-4 max-w-6xl mx-auto ${
              difficulty === 'easy' ? 'grid-cols-2' : 
              difficulty === 'medium' ? 'grid-cols-3' : 'grid-cols-4'
            } md:grid-cols-4`}>
              {cards.map((card) => (
                <Card
                  key={card.id}
                  className={`
                    cursor-pointer transition-all duration-300
                    ${card.isMatched ? 'opacity-50 grayscale' : ''}
                    ${card.isSelected ? 'ring-4 ring-primary scale-105' : ''}
                    ${!card.isMatched && !card.isSelected ? 'hover:scale-105 hover:shadow-lg' : ''}
                  `}
                  onClick={() => handleCardClick(card.id)}
                >
                  <CardContent className="p-6 flex items-center justify-center min-h-[100px]">
                    <div className="text-center">
                      <div className="text-base md:text-lg font-semibold mb-2">{card.equation}</div>
                      {card.isMatched && <CheckCircle2 className="w-6 h-6 mx-auto text-green-500" />}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* 游戏规则 */}
            <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border border-blue-200 dark:border-blue-800">
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                游戏规则
              </h3>
              <ul className="space-y-1 text-sm text-blue-900 dark:text-blue-100">
                <li>• 点击两张卡片进行配对</li>
                <li>• <strong>同是氧化还原反应</strong> 或 <strong>同是非氧化还原反应</strong>，可以消除</li>
                <li>• 消除成功得10分，匹配失败扣5分</li>
                <li>• 在60秒内尽可能消除所有卡片</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ====== 闯关游戏组件 ======
function BreakthroughGame() {
  const allEquations = [
    // 简单级别
    { round: 1, equation: 'C + O₂ = CO₂', answer: '1,1,1', difficulty: '简单' },
    { round: 2, equation: 'H₂ + O₂ = H₂O', answer: '2,1,2', difficulty: '简单' },
    { round: 3, equation: 'Fe + CuSO₄ = FeSO₄ + Cu', answer: '1,1,1,1', difficulty: '简单' },
    { round: 4, equation: 'CuO + H₂ = Cu + H₂O', answer: '1,1,1,1', difficulty: '简单' },
    { round: 5, equation: 'P + O₂ = P₂O₅', answer: '4,5,2', difficulty: '简单' },
    { round: 6, equation: 'Fe + O₂ = Fe₃O₄', answer: '3,2,1', difficulty: '简单' },
    { round: 7, equation: 'Na + Cl₂ = NaCl', answer: '2,1,2', difficulty: '简单' },
    { round: 8, equation: 'Mg + O₂ = MgO', answer: '2,1,2', difficulty: '简单' },
    
    // 中等级别
    { round: 9, equation: 'CH₄ + O₂ = CO₂ + H₂O', answer: '1,2,1,2', difficulty: '中等' },
    { round: 10, equation: 'Fe₂O₃ + CO = Fe + CO₂', answer: '1,3,2,3', difficulty: '中等' },
    { round: 11, equation: 'CuO + C = Cu + CO₂', answer: '2,1,2,1', difficulty: '中等' },
    { round: 12, equation: 'KMnO₄ = K₂MnO₄ + MnO₂ + O₂', answer: '2,1,1,1', difficulty: '中等' },
    { round: 13, equation: 'KClO₃ = KCl + O₂', answer: '2,2,3', difficulty: '中等' },
    { round: 14, equation: 'H₂O₂ = H₂O + O₂', answer: '2,2,1', difficulty: '中等' },
    { round: 15, equation: 'Al + O₂ = Al₂O₃', answer: '4,3,2', difficulty: '中等' },
    { round: 16, equation: 'Cu + HNO₃ = Cu(NO₃)₂ + NO + H₂O', answer: '3,8,3,2,4', difficulty: '中等' },
    { round: 17, equation: 'Cl₂ + NaOH = NaCl + NaClO + H₂O', answer: '1,2,1,1,1', difficulty: '中等' },
    { round: 18, equation: 'NH₃ + O₂ = NO + H₂O', answer: '4,5,4,6', difficulty: '中等' },
    { round: 19, equation: 'Zn + HCl = ZnCl₂ + H₂', answer: '1,2,1,1', difficulty: '中等' },
    { round: 20, equation: 'MnO₂ + HCl = MnCl₂ + Cl₂ + H₂O', answer: '1,4,1,1,2', difficulty: '中等' },
    
    // 困难级别
    { round: 21, equation: 'KMnO₄ + HCl = KCl + MnCl₂ + Cl₂ + H₂O', answer: '2,16,2,2,5,8', difficulty: '困难' },
    { round: 22, equation: 'K₂Cr₂O₇ + FeCl₂ + HCl = KCl + CrCl₃ + FeCl₃ + H₂O', answer: '1,6,14,2,2,6,7', difficulty: '困难' },
    { round: 23, equation: 'Al + Fe₂O₃ = Al₂O₃ + Fe', answer: '2,1,1,2', difficulty: '困难' },
    { round: 24, equation: 'Fe + HNO₃ = Fe(NO₃)₃ + NO + H₂O', answer: '1,4,1,1,2', difficulty: '困难' },
    { round: 25, equation: 'Cu + HNO₃ = Cu(NO₃)₂ + NO₂ + H₂O', answer: '1,4,1,2,2', difficulty: '困难' },
    { round: 26, equation: 'S + HNO₃ = H₂SO₄ + NO₂ + H₂O', answer: '1,6,1,6,2', difficulty: '困难' },
    { round: 27, equation: 'Cu + H₂SO₄ = CuSO₄ + SO₂ + H₂O', answer: '2,2,2,1,2', difficulty: '困难' },
    { round: 28, equation: 'P + HNO₃ = H₃PO₄ + NO₂ + H₂O', answer: '1,5,1,5,1', difficulty: '困难' },
    { round: 29, equation: 'Mg + HNO₃ = Mg(NO₃)₂ + N₂O + H₂O', answer: '4,10,4,1,5', difficulty: '困难' },
    { round: 30, equation: 'C + HNO₃ = CO₂ + NO₂ + H₂O', answer: '1,4,1,4,2', difficulty: '困难' },
  ];

  const [equations, setEquations] = useState(allEquations.slice(0, 10));
  const [currentRound, setCurrentRound] = useState(1);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState<{[key: string]: number}>({});
  const [showResult, setShowResult] = useState(false);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');

  const currentEquation = equations.find(eq => eq.round === currentRound);

  const handleAnswer = (userAnswer: string) => {
    const correctAnswer = currentEquation?.answer || '';
    // 将中文逗号替换为英文逗号，并去除所有空格进行比较
    const normalizedUserAnswer = userAnswer.replace(/，/g, ',').replace(/\s+/g, '');
    const normalizedCorrectAnswer = correctAnswer.replace(/\s+/g, '');
    const isCorrect = normalizedUserAnswer === normalizedCorrectAnswer;
    setAnswers({ ...answers, [currentRound]: isCorrect ? 1 : 0 });
    if (isCorrect) {
      setScore(score + 20);
    }
    setShowResult(true);
  };

  const nextRound = () => {
    if (currentRound < equations.length) {
      setCurrentRound(currentRound + 1);
      setShowResult(false);
    }
  };

  const resetGame = () => {
    setCurrentRound(1);
    setScore(0);
    setAnswers({});
    setShowResult(false);
  };

  const refreshEquations = () => {
    const difficultyMap: Record<string, string> = {
      easy: '简单',
      medium: '中等',
      hard: '困难'
    };
    const filtered = allEquations.filter(eq => eq.difficulty === difficultyMap[difficulty]);
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    setEquations(shuffled.slice(0, 10));
    resetGame();
  };

  const handleDifficultyChange = (newDifficulty: 'easy' | 'medium' | 'hard') => {
    setDifficulty(newDifficulty);
    // 难度改变后立即刷新题目
    const difficultyMap: Record<string, string> = {
      easy: '简单',
      medium: '中等',
      hard: '困难'
    };
    const filtered = allEquations.filter(eq => eq.difficulty === difficultyMap[newDifficulty]);
    const shuffled = [...filtered].sort(() => Math.random() - 0.5);
    setEquations(shuffled.slice(0, 10));
    resetGame();
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case '简单': return 'bg-green-500';
      case '中等': return 'bg-yellow-500';
      case '困难': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Target className="w-5 h-5" />
              化学方程式配平闯关
            </CardTitle>
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <Button
                  onClick={() => handleDifficultyChange('easy')}
                  variant={difficulty === 'easy' ? 'default' : 'outline'}
                  size="sm"
                >
                  简单
                </Button>
                <Button
                  onClick={() => handleDifficultyChange('medium')}
                  variant={difficulty === 'medium' ? 'default' : 'outline'}
                  size="sm"
                >
                  中等
                </Button>
                <Button
                  onClick={() => handleDifficultyChange('hard')}
                  variant={difficulty === 'hard' ? 'default' : 'outline'}
                  size="sm"
                >
                  困难
                </Button>
              </div>
              <Badge variant="secondary" className="text-lg px-4 py-1">
                得分: {score}
              </Badge>
              <Button onClick={refreshEquations} variant="outline" size="sm">
                <RefreshCw className="w-4 h-4 mr-1" />
                刷新题目
              </Button>
            </div>
          </div>
          <CardDescription>
            当前关卡: {currentRound}/{equations.length}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* 关卡进度 */}
            <div className="flex gap-2">
              {equations.map((eq) => (
                <Badge
                  key={eq.round}
                  variant={eq.round < currentRound ? 'default' : eq.round === currentRound ? 'default' : 'outline'}
                  className={`flex-1 justify-center py-2 ${
                    eq.round < currentRound ? 'bg-green-500' :
                    eq.round === currentRound ? 'bg-primary' : ''
                  }`}
                >
                  第{eq.round}关
                </Badge>
              ))}
            </div>

            {currentEquation && (
              <div className="p-6 bg-muted rounded-lg space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold">{currentEquation.equation}</h3>
                  <Badge className={getDifficultyColor(currentEquation.difficulty)}>
                    {currentEquation.difficulty}
                  </Badge>
                </div>

                {!showResult ? (
                  <div className="space-y-3">
                    <Label htmlFor="answer">请输入配平系数（用逗号分隔）：</Label>
                    <Input
                      id="answer"
                      placeholder="例如: 1,1,1,1"
                      type="text"
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          handleAnswer((e.target as HTMLInputElement).value);
                        }
                      }}
                    />
                    <Button
                      onClick={() => {
                        const input = document.getElementById('answer') as HTMLInputElement;
                        handleAnswer(input.value);
                      }}
                      className="w-full"
                    >
                      提交答案
                    </Button>
                  </div>
                ) : (
                  <Alert className={answers[currentRound] ? 'border-green-500 bg-green-50 dark:bg-green-950' : 'border-red-500 bg-red-50 dark:bg-red-950'}>
                    <AlertDescription className="mt-2">
                      <div className="flex items-start gap-3">
                        <span className="text-2xl">{answers[currentRound] ? '✅' : '❌'}</span>
                        <div>
                          <p className="font-semibold">
                            {answers[currentRound] ? '回答正确！' : '回答错误！'}
                          </p>
                          <p className="text-sm mt-1">
                            正确答案是: <span className="font-mono font-bold">{currentEquation.answer}</span>
                          </p>
                        </div>
                      </div>
                      {currentRound < equations.length ? (
                        <Button onClick={nextRound} className="mt-4">
                          下一关 <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      ) : (
                        <div className="mt-4 space-y-2">
                          <p className="font-semibold text-center">🎉 恭喜通关！总得分: {score}分</p>
                          <Button onClick={resetGame} className="w-full">
                            重新挑战
                          </Button>
                          <Button onClick={refreshEquations} variant="outline" className="w-full">
                            <RefreshCw className="w-4 h-4 mr-2" />
                            刷新题目
                          </Button>
                        </div>
                      )}
                    </AlertDescription>
                  </Alert>
                )}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ====== 虚拟实验室组件 ======
function VirtualLab() {
  const [selectedExperiment, setSelectedExperiment] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const [experimentProgress, setExperimentProgress] = useState(0);
  const [animationFrame, setAnimationFrame] = useState(0);
  const [showVideo, setShowVideo] = useState(false);
  const [experimentMode, setExperimentMode] = useState<'video' | 'interactive'>('video'); // 实验模式：观看视频/自主实验
  const [placedMaterials, setPlacedMaterials] = useState<string[]>([]); // 已放置的材料
  const [stepMessage, setStepMessage] = useState<string>(''); // 步骤提示信息
  const [wrongOrderCount, setWrongOrderCount] = useState(0); // 错误次数

  const experiments = [
    {
      id: 'magnesium',
      name: '镁条燃烧',
      icon: '✨',
      color: 'from-gray-400 to-gray-600',
      description: '镁条在空气中剧烈燃烧，发出耀眼的白光',
      equation: '2Mg + O₂ = 2MgO',
      notice: '注意：燃烧时不要直视强光',
      type: '剧烈燃烧',
      videoId: 'BV1nm4y1p7Z3',
    },
    {
      id: 'iron_copper',
      name: '铁置换铜',
      icon: '🔗',
      color: 'from-amber-400 to-red-600',
      description: '铁钉放入硫酸铜溶液中，表面析出红色物质',
      equation: 'Fe + CuSO₄ = FeSO₄ + Cu',
      notice: '注意：铁钉表面会覆盖红色固体',
      type: '置换反应',
      videoId: 'BV1uA411p7M2',
    },
    {
      id: 'zinc_hydrogen',
      name: '锌与稀盐酸',
      icon: '💧',
      color: 'from-blue-400 to-cyan-600',
      description: '锌粒放入稀盐酸中，产生大量气泡',
      equation: 'Zn + 2HCl = ZnCl₂ + H₂↑',
      notice: '注意：产生的气体是氢气，易燃',
      type: '置换反应',
      videoId: 'BV1GW4y1j7M5',
    },
  ];

  const currentExperiment = experiments.find((e) => e.id === selectedExperiment);

  // 实验材料和步骤定义
  const experimentMaterials: Record<string, { id: string; name: string; icon: string }[]> = {
    magnesium: [
      { id: 'magnesium_ribbon', name: '镁条', icon: '✨' },
      { id: 'sandpaper', name: '磨砂纸', icon: '📝' },
      { id: 'stand', name: '铁架台', icon: '🔧' },
      { id: 'alcohol_lamp', name: '酒精灯', icon: '🔥' },
    ],
    iron_copper: [
      { id: 'iron_nail', name: '铁钉', icon: '🔩' },
      { id: 'sandpaper', name: '磨砂纸', icon: '📝' },
      { id: 'stand', name: '铁架台', icon: '🔧' },
      { id: 'test_tube', name: '试管', icon: '🧪' },
      { id: 'copper_sulfate', name: '硫酸铜溶液', icon: '💙' },
    ],
    zinc_hydrogen: [
      { id: 'zinc_piece', name: '锌片', icon: '🔹' },
      { id: 'sandpaper', name: '磨砂纸', icon: '📝' },
      { id: 'stand', name: '铁架台', icon: '🔧' },
      { id: 'test_tube', name: '试管', icon: '🧪' },
      { id: 'hydrochloric_acid', name: '稀盐酸溶液', icon: '🧴' },
    ],
  };

  const experimentSteps: Record<string, { material: string; message: string }[]> = {
    magnesium: [
      { material: 'stand', message: '首先，拖动铁架台到实验区搭建实验装置' },
      { material: 'magnesium_ribbon', message: '拖动镁条到铁架台上，用磨砂纸打磨表面' },
      { material: 'sandpaper', message: '使用磨砂纸打磨镁条表面，去除氧化层' },
      { material: 'alcohol_lamp', message: '最后，点燃酒精灯，加热镁条，观察燃烧现象' },
    ],
    iron_copper: [
      { material: 'stand', message: '首先，拖动铁架台到实验区搭建实验装置' },
      { material: 'test_tube', message: '拖动试管到铁架台上' },
      { material: 'copper_sulfate', message: '向试管中加入硫酸铜溶液' },
      { material: 'iron_nail', message: '拖动铁钉到试管中' },
      { material: 'sandpaper', message: '用磨砂纸打磨铁钉表面，加速反应' },
    ],
    zinc_hydrogen: [
      { material: 'stand', message: '首先，拖动铁架台到实验区搭建实验装置' },
      { material: 'test_tube', message: '拖动试管到铁架台上' },
      { material: 'hydrochloric_acid', message: '向试管中加入稀盐酸溶液' },
      { material: 'zinc_piece', message: '拖动锌片到试管中' },
      { material: 'sandpaper', message: '用磨砂纸打磨锌片表面，加速反应' },
    ],
  };

  // 获取当前实验的材料和步骤
  const currentMaterials = selectedExperiment ? experimentMaterials[selectedExperiment] || [] : [];
  const currentSteps = selectedExperiment ? experimentSteps[selectedExperiment] || [] : [];

  // 动画/视频渲染函数
  const renderAnimation = () => {
    if (!currentExperiment) return null;

    // 视频模式（所有实验都支持）
    if (showVideo && currentExperiment.videoId) {
      return (
        <div className="relative w-full h-full bg-black flex items-center justify-center">
          <iframe
            className="w-full h-full"
            src={`https://player.bilibili.com/player.html?bvid=${currentExperiment.videoId}&page=1&high_quality=1&danmaku=0`}
            allowFullScreen
            allow="autoplay; fullscreen"
            title={`${currentExperiment.name}实验`}
          />
        </div>
      );
    }

    // 动画模式
    switch (currentExperiment.id) {
      case 'magnesium':
        return renderMagnesiumAnimation();
      case 'iron_copper':
        return renderIronCopperAnimation();
      case 'zinc_hydrogen':
        return renderZincHydrogenAnimation();
      default:
        return null;
    }
  };

  // 镁条燃烧动画
  const renderMagnesiumAnimation = () => {
    const particles = [];
    for (let i = 0; i < 20; i++) {
      const delay = Math.random() * 2;
      const left = 20 + Math.random() * 60;
      const size = 5 + Math.random() * 10;
      particles.push(
        <div
          key={i}
          className="absolute rounded-full"
          style={{
            left: `${left}%`,
            bottom: `${10 + Math.random() * 20}%`,
            width: `${size}px`,
            height: `${size}px`,
            backgroundColor: `rgba(255, 255, 255, ${0.3 + Math.random() * 0.5})`,
            animation: `floatUp ${1 + Math.random()}s ease-out ${delay}s infinite`,
          }}
        />
      );
    }

    return (
      <div className="relative w-full h-full">
        {/* 镁条 */}
        <div
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-32 bg-gradient-to-b from-gray-300 to-gray-500 rounded-full"
          style={{ opacity: isRunning && experimentProgress < 100 ? 1 - experimentProgress / 100 : 1 }}
        />

        {/* 火焰效果 */}
        {isRunning && experimentProgress < 100 && (
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-48">
            <div className="absolute inset-0 bg-white opacity-50 rounded-full blur-xl animate-pulse" />
            <div className="absolute inset-4 bg-yellow-100 opacity-40 rounded-full blur-lg animate-pulse" style={{ animationDelay: '0.2s' }} />
            <div className="absolute inset-8 bg-orange-100 opacity-30 rounded-full blur-md animate-pulse" style={{ animationDelay: '0.4s' }} />
            {particles}
          </div>
        )}

        {/* 反应完成标志 */}
        {experimentProgress >= 100 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/50">
            <div className="text-white text-center">
              <div className="text-4xl mb-2">✨</div>
              <div className="text-lg font-semibold">反应完成</div>
              <div className="text-sm mt-1">生成白色固体 MgO</div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // 铁置换铜动画
  const renderIronCopperAnimation = () => {
    const precipitateParticles = [];

    for (let i = 0; i < 15; i++) {
      const delay = Math.random() * 3;
      const left = 30 + Math.random() * 40;
      const top = 40 + Math.random() * 20;
      precipitateParticles.push(
        <div
          key={i}
          className="absolute w-3 h-3 bg-red-500 rounded-full opacity-80"
          style={{
            left: `${left}%`,
            top: `${top}%`,
            opacity: experimentProgress > 20 ? Math.min(1, (experimentProgress - 20) / 80) : 0,
            animation: `copperPrecipitate 2s ease-in-out ${delay}s infinite`,
          }}
        />
      );
    }

    return (
      <div className="relative w-full h-full">
        {/* 溶液颜色变化 */}
        <div
          className="absolute inset-0 transition-colors duration-1000"
          style={{
            backgroundColor: experimentProgress > 30
              ? `rgba(100, 200, 255, ${0.3 + (experimentProgress - 30) / 100})`
              : 'rgba(0, 100, 200, 0.3)',
          }}
        />

        {/* 铁钉 */}
        <div
          className="absolute left-1/2 top-1/3 -translate-x-1/2 w-4 h-24 bg-gradient-to-b from-gray-600 to-gray-800 rounded-lg shadow-lg"
          style={{ opacity: isRunning ? 1 : 0.5 }}
        />

        {/* 铜沉淀 */}
        {isRunning && precipitateParticles}

        {/* 反应完成标志 */}
        {experimentProgress >= 100 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="text-white text-center">
              <div className="text-4xl mb-2">🔗</div>
              <div className="text-lg font-semibold">置换反应完成</div>
              <div className="text-sm mt-1">铁表面析出红色固体 Cu</div>
            </div>
          </div>
        )}
      </div>
    );
  };

  // 锌与稀盐酸动画
  const renderZincHydrogenAnimation = () => {
    const bubbles = [];

    for (let i = 0; i < 25; i++) {
      const delay = Math.random() * 2;
      const left = 10 + Math.random() * 80;
      const size = 8 + Math.random() * 12;
      bubbles.push(
        <div
          key={i}
          className="absolute rounded-full border-2 border-cyan-300 bg-cyan-100"
          style={{
            left: `${left}%`,
            bottom: `${10 + Math.random() * 20}%`,
            width: `${size}px`,
            height: `${size}px`,
            opacity: isRunning ? 0.6 + Math.random() * 0.4 : 0,
            animation: `bubbleUp ${1.5 + Math.random()}s ease-out ${delay}s infinite`,
          }}
        />
      );
    }

    return (
      <div className="relative w-full h-full">
        {/* 酸溶液 */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-cyan-50 to-cyan-100"
          style={{ opacity: isRunning ? 1 : 0.3 }}
        />

        {/* 锌粒 */}
        <div
          className="absolute left-1/2 bottom-1/4 -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-gray-400 to-gray-600 rounded-lg shadow-lg"
          style={{
            opacity: isRunning ? 1 - experimentProgress / 100 * 0.7 : 1,
            transform: isRunning ? `scale(${1 - experimentProgress / 100 * 0.5})` : 'scale(1)',
          }}
        />

        {/* 气泡 */}
        {isRunning && bubbles}

        {/* 反应完成标志 */}
        {experimentProgress >= 100 && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="text-white text-center">
              <div className="text-4xl mb-2">💧</div>
              <div className="text-lg font-semibold">反应完成</div>
              <div className="text-sm mt-1">产生氢气，锌粒逐渐溶解</div>
            </div>
          </div>
        )}
      </div>
    );
  };

  const startExperiment = () => {
    setIsRunning(true);
    setAnimationFrame(0);

    const interval = setInterval(() => {
      setAnimationFrame((prev) => prev + 1);
      setExperimentProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 0.5;
      });
    }, 30);

    setTimeout(() => {
      clearInterval(interval);
    }, 60000);
  };

  const resetExperiment = () => {
    setIsRunning(false);
    setExperimentProgress(0);
    setAnimationFrame(0);
  };

  // 自主实验模式：处理材料放置（允许自由拖拽，检查顺序）
  const handleMaterialDrop = (materialId: string) => {
    if (!selectedExperiment) return;

    // 检查材料是否已经放置
    if (placedMaterials.includes(materialId)) {
      setStepMessage('⚠️ 这个材料已经放置过了！');
      return;
    }

    // 获取当前应该放置的材料（按正确顺序）
    const correctMaterial = currentSteps[placedMaterials.length]?.material;
    
    // 检查顺序是否正确
    if (materialId === correctMaterial) {
      // 顺序正确
      setPlacedMaterials([...placedMaterials, materialId]);
      setStepMessage(`✅ ${currentSteps[placedMaterials.length].message}`);
      setWrongOrderCount(0);
      
      // 检查是否所有材料都已放置
      if (placedMaterials.length + 1 >= currentSteps.length) {
        setStepMessage('✅ 所有材料放置完毕！开始观察实验现象...');
        setTimeout(() => {
          setIsRunning(true);
          setExperimentProgress(0);
          const interval = setInterval(() => {
            setExperimentProgress((prev) => {
              if (prev >= 100) {
                clearInterval(interval);
                return 100;
              }
              return prev + 0.8;
            });
          }, 30);
        }, 2000);
      }
    } else {
      // 顺序错误
      setWrongOrderCount(prev => prev + 1);
      const correctMaterialId = correctMaterial;
      const currentMaterial = currentMaterials.find(m => m.id === materialId);
      const correctMat = currentMaterials.find(m => m.id === correctMaterialId);
      
      setStepMessage(
        `❌ 顺序错误！当前应该放置的是：${correctMat?.name}，而不是${currentMaterial?.name}。\n` +
        `正确顺序：${currentSteps.map((step, index) => {
          const mat = currentMaterials.find(m => m.id === step.material);
          return `${index + 1}.${mat?.name}`;
        }).join(' → ')}`
      );
    }
  };

  // 重置自主实验
  const resetInteractiveExperiment = () => {
    setPlacedMaterials([]);
    setStepMessage('');
    setWrongOrderCount(0);
    setIsRunning(false);
    setExperimentProgress(0);
  };

  // 切换实验模式
  const handleModeSwitch = (mode: 'video' | 'interactive') => {
    setExperimentMode(mode);
    resetInteractiveExperiment();
    setShowVideo(false);
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <FlaskConical className="w-5 h-5" />
            虚拟小实验室
          </CardTitle>
          <CardDescription>安全地进行氧化还原反应实验</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4 md:grid-cols-3 mb-6">
            {experiments.map((exp) => (
              <Card
                key={exp.id}
                className={`cursor-pointer transition-all ${
                  selectedExperiment === exp.id
                    ? 'ring-2 ring-primary'
                    : 'hover:shadow-lg hover:scale-105'
                }`}
                onClick={() => {
                  setSelectedExperiment(exp.id);
                  setExperimentProgress(0);
                  setIsRunning(false);
                  setAnimationFrame(0);
                  setShowVideo(false); // 切换实验时重置视频模式
                }}
              >
                <CardHeader className="pb-3">
                  <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${exp.color} flex items-center justify-center text-3xl mx-auto`}>
                    {exp.icon}
                  </div>
                  {exp.videoId && (
                    <Badge className="absolute top-2 right-2 bg-purple-500 text-xs">
                      📺 视频演示
                    </Badge>
                  )}
                </CardHeader>
                <CardContent>
                  <h3 className="font-semibold text-center mb-2">{exp.name}</h3>
                  <p className="text-xs text-muted-foreground text-center">
                    {exp.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>

          {currentExperiment && (
            <div className="space-y-4">
              {/* 控制按钮 */}
              <div className="flex gap-3">
                {/* 实验模式切换 */}
                <div className="flex gap-2">
                  <Button
                    onClick={() => handleModeSwitch('video')}
                    variant={experimentMode === 'video' ? 'default' : 'outline'}
                    size="sm"
                  >
                    📺 观看视频
                  </Button>
                  <Button
                    onClick={() => handleModeSwitch('interactive')}
                    variant={experimentMode === 'interactive' ? 'default' : 'outline'}
                    size="sm"
                  >
                    🧪 自主实验
                  </Button>
                </div>
              </div>

              {/* 视频演示模式 */}
              {experimentMode === 'video' && currentExperiment.videoId && (
                <div className="aspect-video bg-black rounded-lg overflow-hidden">
                  <iframe
                    className="w-full h-full"
                    src={`https://player.bilibili.com/player.html?bvid=${currentExperiment.videoId}&page=1&high_quality=1&danmaku=0`}
                    allowFullScreen
                    allow="autoplay; fullscreen"
                    title={`${currentExperiment.name}实验`}
                  />
                </div>
              )}

              {/* 自主实验模式界面 */}
              {experimentMode === 'interactive' && selectedExperiment && (
                <div className="space-y-4">
                  {/* 提示信息 */}
                  <div className={`p-4 rounded-lg border ${
                    stepMessage.includes('❌') 
                      ? 'bg-red-50 dark:bg-red-950 border-red-200 dark:border-red-800'
                      : stepMessage.includes('✅') 
                      ? 'bg-green-50 dark:bg-green-950 border-green-200 dark:border-green-800'
                      : 'bg-blue-50 dark:bg-blue-950 border-blue-200 dark:border-blue-800'
                  }`}>
                    <p className="font-semibold mb-2">
                      📋 已放置材料：{placedMaterials.length}/{currentMaterials.length}
                    </p>
                    <p className="text-sm whitespace-pre-line">
                      {stepMessage || '从左侧拖拽材料到实验区，按照正确顺序进行实验'}
                    </p>
                  </div>

                  {/* 实验区域布局 */}
                  <div className="grid grid-cols-3 gap-4">
                    {/* 左侧材料区 */}
                    <div className="space-y-2">
                      <h4 className="font-semibold text-sm">实验材料（自由拖拽）</h4>
                      {currentMaterials.map((material) => {
                        const isPlaced = placedMaterials.includes(material.id);
                        return (
                          <div
                            key={material.id}
                            draggable={!isPlaced}
                            onDragStart={(e) => e.dataTransfer.setData('materialId', material.id)}
                            onClick={() => !isPlaced && handleMaterialDrop(material.id)}
                            className={`p-3 rounded-lg border-2 cursor-pointer transition-all ${
                              isPlaced
                                ? 'bg-gray-100 dark:bg-gray-800 border-gray-300 dark:border-gray-700 opacity-50'
                                : 'bg-white dark:bg-gray-900 border-gray-300 dark:border-gray-700 hover:border-primary hover:shadow-md'
                            }`}
                          >
                            <div className="text-2xl mb-1">{material.icon}</div>
                            <div className="text-xs font-medium text-center">{material.name}</div>
                            {!isPlaced && (
                              <Badge className="mt-1 w-full text-xs" variant="outline">
                                点击或拖拽
                              </Badge>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* 右侧实验区 */}
                    <div className="col-span-2">
                      <h4 className="font-semibold text-sm mb-2">实验操作区</h4>
                      <div
                        className="min-h-64 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-lg border-2 border-dashed border-gray-400 dark:border-gray-600 p-4 relative"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          const materialId = e.dataTransfer.getData('materialId');
                          if (materialId) handleMaterialDrop(materialId);
                        }}
                      >
                        {/* 已放置的材料显示 */}
                        <div className="grid grid-cols-3 gap-2 mb-4">
                          {placedMaterials.map((materialId) => {
                            const material = currentMaterials.find(m => m.id === materialId);
                            return material ? (
                              <div
                                key={materialId}
                                className="p-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-700 text-center"
                              >
                                <div className="text-2xl">{material.icon}</div>
                                <div className="text-xs">{material.name}</div>
                              </div>
                            ) : null;
                          })}
                        </div>

                        {/* 反应动画显示 */}
                        {isRunning && (
                          <div className="relative w-full h-40">
                            {renderAnimation()}
                          </div>
                        )}

                        {placedMaterials.length === 0 && (
                          <div className="absolute inset-0 flex items-center justify-center text-gray-500 dark:text-gray-400">
                            <p className="text-sm">从左侧拖拽材料到此处</p>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* 重置按钮 */}
                  <Button
                    onClick={resetInteractiveExperiment}
                    variant="outline"
                    className="w-full"
                  >
                    <RotateCcw className="w-4 h-4 mr-2" />
                    重置实验
                  </Button>
                </div>
              )}

              {/* 实验信息 */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">{currentExperiment.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3 text-sm">
                    <div>
                      <span className="font-semibold">反应方程式：</span>
                      <span className="font-mono">{currentExperiment.equation}</span>
                    </div>
                    <div>
                      <span className="font-semibold">实验现象：</span>
                      <span>{currentExperiment.description}</span>
                    </div>
                    <div>
                      <span className="font-semibold">类型：</span>
                      <span>{currentExperiment.type}</span>
                    </div>
                    {currentExperiment.notice && (
                      <div className="text-orange-600 dark:text-orange-400">
                        <span className="font-semibold">⚠️ 注意：</span>
                        <span>{currentExperiment.notice}</span>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* 实验结果提示 */}
              {experimentProgress >= 100 && (
                <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border border-green-200 dark:border-green-800">
                  <p className="font-semibold text-green-800 dark:text-green-200">
                    ✓ 实验完成！{currentExperiment.name}反应已完成。
                  </p>
                  <p className="text-sm text-green-700 dark:text-green-300 mt-1">
                    观察到：{currentExperiment.description}
                  </p>
                </div>
              )}
            </div>
          )}

          {!selectedExperiment && (
            <div className="text-center py-12 text-muted-foreground">
              <FlaskConical className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <p className="text-lg">请选择一个实验开始</p>
              <p className="text-sm mt-2">点击上方的实验卡片选择想要进行的实验</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

// ====== 主页面 ======
export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* 头部 */}
      <header className="border-b bg-background/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Atom className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                化点通
              </h1>
              <p className="text-sm text-muted-foreground">氧化还原反应专题课中教学平台</p>
            </div>
          </div>
        </div>
      </header>

      {/* 主体内容 */}
      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="scenario" className="w-full">
          <TabsList className="grid w-full grid-cols-7 mb-8">
            <TabsTrigger value="scenario" className="flex items-center gap-2">
              <BookOpen className="w-4 h-4" />
              情景导入
            </TabsTrigger>
            <TabsTrigger value="lesson" className="flex items-center gap-2">
              <Atom className="w-4 h-4" />
              课中讲解
            </TabsTrigger>
            <TabsTrigger value="model" className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              电子模型
            </TabsTrigger>
            <TabsTrigger value="pkgame" className="flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              PK游戏
            </TabsTrigger>
            <TabsTrigger value="match3" className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              消消乐
            </TabsTrigger>
            <TabsTrigger value="breakthrough" className="flex items-center gap-2">
              <Target className="w-4 h-4" />
              闯关游戏
            </TabsTrigger>
            <TabsTrigger value="virtuallab" className="flex items-center gap-2">
              <FlaskConical className="w-4 h-4" />
              虚拟实验室
            </TabsTrigger>
          </TabsList>

          <TabsContent value="scenario">
            <ScenarioImport />
          </TabsContent>

          <TabsContent value="lesson">
            <LessonExplanation />
          </TabsContent>

          <TabsContent value="model">
            <ElectronModel />
          </TabsContent>

          <TabsContent value="pkgame">
            <PKGame />
          </TabsContent>

          <TabsContent value="match3">
            <Match3Game />
          </TabsContent>

          <TabsContent value="breakthrough">
            <BreakthroughGame />
          </TabsContent>

          <TabsContent value="virtuallab">
            <VirtualLab />
          </TabsContent>
        </Tabs>
      </main>

      {/* 动画CSS */}
      <style jsx global>{`
        @keyframes floatUp {
          0% {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
          100% {
            transform: translateY(-50px) scale(0.5);
            opacity: 0;
          }
        }

        @keyframes copperPrecipitate {
          0%, 100% {
            transform: scale(1) translateY(0);
          }
          50% {
            transform: scale(1.1) translateY(-2px);
          }
        }

        @keyframes bubbleUp {
          0% {
            transform: translateY(0) scale(1);
            opacity: 0.8;
          }
          100% {
            transform: translateY(-100px) scale(0.3);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
