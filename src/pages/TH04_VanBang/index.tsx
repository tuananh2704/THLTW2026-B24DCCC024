import { Card, Tabs } from 'antd';
import TraCuu from './TraCuu';
import SoVanBang from './SoVanBang';
import QuyetDinh from './QuyetDinh';
import CauHinh from './CauHinh';
import VanBang from './VanBang';

const { TabPane } = Tabs;

const VanBangPage = () => {
  return (
    <Card>
      <Tabs defaultActiveKey="1">

        <TabPane tab="Tra cứu văn bằng" key="1">
          <TraCuu />
        </TabPane>

        <TabPane tab="Quản lý sổ văn bằng" key="2">
          <SoVanBang />
        </TabPane>

        <TabPane tab="Quyết định tốt nghiệp" key="3">
          <QuyetDinh />
        </TabPane>

        <TabPane tab="Cấu hình biểu mẫu" key="4">
          <CauHinh />
        </TabPane>

        <TabPane tab="Thông tin văn bằng" key="5">
          <VanBang />
        </TabPane>

      </Tabs>
    </Card>
  );
};

export default VanBangPage;