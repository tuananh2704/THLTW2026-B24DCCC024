import { Card, Tabs } from 'antd';
import { useState, useEffect } from 'react';
import Destination from './Destination';
import Plan from './Plan';
import Budget from './Budget';
import Admin from './Admin';

const { TabPane } = Tabs;

const TH06Page = () => {

  // 🔥 STATE CHUNG
  const [destinations, setDestinations] = useState<any[]>(() => {
    const stored = localStorage.getItem('destinations');
    return stored ? JSON.parse(stored) : [];
  });

  const [plans, setPlans] = useState<any[]>(() => {
    const stored = localStorage.getItem('plans');
    return stored ? JSON.parse(stored) : [];
  });

  // ❌ KHÔNG CẦN budgets nữa (bạn đang không dùng)
  // const [budgets, setBudgets] = useState<any[]>([]);

  // 🔥 SAVE LOCAL
  useEffect(() => {
    localStorage.setItem('destinations', JSON.stringify(destinations));
  }, [destinations]);

  useEffect(() => {
    localStorage.setItem('plans', JSON.stringify(plans));
  }, [plans]);

  return (
    <Card>
      <Tabs defaultActiveKey="1">

        {/* TRANG CHỦ */}
        <TabPane tab="Trang chủ" key="1">
          <Destination destinations={destinations} />
        </TabPane>

        {/* PLAN */}
        <TabPane tab="Lịch trình" key="2">
          <Plan
            destinations={destinations}
            plans={plans}
            setPlans={setPlans}
          />
        </TabPane>

        {/* 🔥 FIX QUAN TRỌNG Ở ĐÂY */}
        <TabPane tab="Ngân sách" key="3">
          <Budget destinations={destinations} />
        </TabPane>

        {/* ADMIN */}
        <TabPane tab="Admin" key="4">
          <Admin
            destinations={destinations}
            setDestinations={setDestinations}
          />
        </TabPane>

      </Tabs>
    </Card>
  );
};

export default TH06Page;