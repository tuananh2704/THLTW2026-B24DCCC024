import { Card, Tabs } from 'antd';
import { useState, useEffect } from 'react';
import Club from './Club';
import Application from './Application';
import Member from './Member';
import Dashboard from './Dashboard';

const { TabPane } = Tabs;

const TH05Page = () => {

  const [clubs, setClubs] = useState<any[]>(() => {
    const stored = localStorage.getItem('clubs');
    return stored ? JSON.parse(stored) : [];
  });

  const [members, setMembers] = useState<any[]>(() => {
    const stored = localStorage.getItem('members');
    return stored ? JSON.parse(stored) : [];
  });

  const [applications, setApplications] = useState<any[]>(() => {
    const stored = localStorage.getItem('applications');
    return stored ? JSON.parse(stored) : [];
  });

  useEffect(() => {
    localStorage.setItem('clubs', JSON.stringify(clubs));
  }, [clubs]);

  useEffect(() => {
    localStorage.setItem('members', JSON.stringify(members));
  }, [members]);

  useEffect(() => {
    localStorage.setItem('applications', JSON.stringify(applications));
  }, [applications]);

  return (
    <Card>
      <Tabs defaultActiveKey="1">

        <TabPane tab="Câu lạc bộ" key="1">
          <Club
            clubs={clubs}
            setClubs={setClubs}
            members={members}
            setMembers={setMembers}
          />
        </TabPane>

        <TabPane tab="Đơn đăng ký" key="2">
          <Application
            clubs={clubs}
            applications={applications}
            setApplications={setApplications}
            setMembers={setMembers} // 
          />
        </TabPane>

        <TabPane tab="Thành viên" key="3">
          <Member
            members={members}
            setMembers={setMembers}
            clubs={clubs}
          />
        </TabPane>

        <TabPane tab="Thống kê" key="4">
          <Dashboard
            clubs={clubs}
            applications={applications}
          />
        </TabPane>

      </Tabs>
    </Card>
  );
};

export default TH05Page;