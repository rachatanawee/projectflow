import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Brain, Database, Zap, Code, TrendingUp, Shield } from 'lucide-react'

export function PGMLContent() {
  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold mb-2">PostgreSQL Machine Learning (PG ML)</h2>
        <p className="text-muted-foreground">
          ใช้ Machine Learning โดยตรงในฐานข้อมูล PostgreSQL
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="border-l-4 border-l-blue-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Brain className="h-5 w-5 text-blue-500" />
              <CardTitle>PG ML คืออะไร?</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <p className="text-sm text-muted-foreground">
              PostgreSQL Machine Learning (PG ML) เป็น extension ที่ช่วยให้สามารถใช้ machine learning algorithms 
              ได้โดยตรงในฐานข้อมูล PostgreSQL
            </p>
            <div className="space-y-2 text-sm">
              <div className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5" />
                <span>ทำงานได้โดยตรงในฐานข้อมูล</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5" />
                <span>รองรับ algorithms หลากหลาย</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5" />
                <span>ใช้ SQL commands ในการ train และ predict</span>
              </div>
              <div className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-500 mt-1.5" />
                <span>ประหยัดเวลาและทรัพยากร</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-green-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Code className="h-5 w-5 text-green-500" />
              <CardTitle>การใช้งาน</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <div className="text-sm font-semibold mb-2">1. การติดตั้ง</div>
              <code className="text-xs bg-muted p-2 rounded block">
                CREATE EXTENSION pgml;
              </code>
            </div>
            <div>
              <div className="text-sm font-semibold mb-2">2. การฝึกโมเดล</div>
              <code className="text-xs bg-muted p-2 rounded block overflow-x-auto">
                SELECT * FROM pgml.train('model_name', 'table_name', 'target_column');
              </code>
            </div>
            <div>
              <div className="text-sm font-semibold mb-2">3. การทำนาย</div>
              <code className="text-xs bg-muted p-2 rounded block overflow-x-auto">
                SELECT pgml.predict('model_name', ARRAY[features]);
              </code>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5 text-purple-500" />
              <CardTitle>Algorithms ที่รองรับ</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {['Linear Regression', 'Logistic Regression', 'Random Forest', 'XGBoost', 'SVM', 'Neural Networks', 'K-Means', 'PCA'].map(algo => (
                <div key={algo} className="flex items-center gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-purple-500" />
                  <span>{algo}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-orange-500 md:col-span-2">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Database className="h-5 w-5 text-orange-500" />
              <CardTitle>ที่มาของการทำนาย</CardTitle>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              ค่าการทำนาย win_probability_percent มาจากโมเดล Machine Learning ที่ถูกฝึกด้วย PostgreSQL ML (PGML)
            </p>

            <div>
              <div className="text-sm font-semibold mb-2">SQL สำหรับการฝึกโมเดล:</div>
              <code className="text-xs bg-muted p-3 rounded block whitespace-pre overflow-x-auto">
{`SELECT pgml.train(
    'crm_prediction_score_v1',
    task => 'regression',
    relation_name => 'crm_training_data_v7_no_banti',
    y_column_name => 'is_won',
    algorithm => 'xgboost'
);`}
              </code>
            </div>

            <div>
              <div className="text-sm font-semibold mb-3">ฟีเจอร์ที่ใช้ในการทำนาย (9 ตัว):</div>
              
              <div className="mb-3">
                <div className="text-xs font-semibold text-orange-600 mb-2">กลุ่มที่ 1: ปัจจัยเชิงตัวเลข (3)</div>
                <div className="space-y-1.5 text-sm">
                  {[
                    'So Plan Amount (มูลค่า)',
                    'Sales Cycle Length Days (จำนวนวัน)',
                    'Activities Total (จำนวนกิจกรรม)'
                  ].map(feature => (
                    <div key={feature} className="flex items-start gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-orange-500 mt-1.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-orange-600 mb-2">
                  กลุ่มที่ 2: ปัจจัยเชิงบริบท (6)
                  <span className="text-muted-foreground font-normal ml-1">
                    - แปลง Text เป็นรหัสตัวเลข
                  </span>
                </div>
                <div className="space-y-1.5 text-sm">
                  {[
                    'Solution Name (โซลูชันที่ขาย)',
                    'Owner (เซลส์ผู้รับผิดชอบ)',
                    'Biz Domain Name (ประเภทธุรกิจ)',
                    'Prospect Category (ประเภทลูกค้า)',
                    'Industry Name L1 (อุตสาหกรรม)',
                    'Customer Level (ระดับลูกค้า)'
                  ].map(feature => (
                    <div key={feature} className="flex items-start gap-2">
                      <div className="h-1.5 w-1.5 rounded-full bg-orange-500 mt-1.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="text-sm font-semibold mb-2">การคำนวณเปอร์เซ็นต์:</div>
              <code className="text-xs bg-muted p-2 rounded block overflow-x-auto">
                win_probability_percent = GREATEST(0, LEAST(100, ROUND(model_prediction * 100, 2)))
              </code>
              <p className="text-xs text-muted-foreground mt-1">
                ค่าจะถูกจำกัดให้อยู่ระหว่าง 0-100% เสมอ
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-cyan-500">
          <CardHeader>
            <div className="flex items-center gap-2">
              <Zap className="h-5 w-5 text-cyan-500" />
              <CardTitle>ประโยชน์</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-2 text-sm">
              {[
                'ไม่ต้องย้ายข้อมูลออกจากฐานข้อมูล',
                'ประมวลผลได้รวดเร็ว',
                'ใช้ SQL ที่คุ้นเคย',
                'ทำงานร่วมกับ PostgreSQL features',
                'เหมาะสำหรับ real-time predictions',
                'ลดความซับซ้อนของ infrastructure'
              ].map(benefit => (
                <div key={benefit} className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-cyan-500 mt-1.5" />
                  <span>{benefit}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
