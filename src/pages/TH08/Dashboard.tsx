import { Card, Row, Col, Statistic, Timeline } from "antd";
import { LineChart, Line, XAxis, YAxis, Tooltip, BarChart, Bar } from "recharts";

const workouts = [
  { key:1, date:"2026-04-01", type:"Cardio" },
  { key:2, date:"2026-04-02", type:"Yoga" },
];

const data = [
  { week:"W1", workouts:3, weight:70 },
  { week:"W2", workouts:5, weight:69 },
];

export default function Dashboard(){
  return(
    <>
      <Row gutter={16}>
        <Col span={6}><Card><Statistic title="Workouts" value={12}/></Card></Col>
        <Col span={6}><Card><Statistic title="Calories" value={3200}/></Card></Col>
        <Col span={6}><Card><Statistic title="Streak" value={6}/></Card></Col>
        <Col span={6}><Card><Statistic title="Goal %" value={70}/></Card></Col>
      </Row>

      <Row gutter={16} style={{marginTop:20}}>
        <Col span={12}>
          <Card title="Workouts per week">
            <BarChart width={400} height={250} data={data}>
              <XAxis dataKey="week"/>
              <YAxis/>
              <Tooltip/>
              <Bar dataKey="workouts"/>
            </BarChart>
          </Card>
        </Col>

        <Col span={12}>
          <Card title="Weight">
            <LineChart width={400} height={250} data={data}>
              <XAxis dataKey="week"/>
              <YAxis/>
              <Tooltip/>
              <Line dataKey="weight"/>
            </LineChart>
          </Card>
        </Col>
      </Row>

      <Card title="Recent Workouts" style={{marginTop:20}}>
        <Timeline>
          {workouts.map(w=>(
            <Timeline.Item key={w.key}>
              {w.date} - {w.type}
            </Timeline.Item>
          ))}
        </Timeline>
      </Card>
    </>
  )
}