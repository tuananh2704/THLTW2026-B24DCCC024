import { Card, Row, Col } from 'antd';

const Dashboard = ({ clubs = [], applications = [] }: any) => {

  
  const totalCLB = clubs.length;

  const totalPending = applications.filter((x: any) => x.status === 'Pending').length;
  const totalApproved = applications.filter((x: any) => x.status === 'Approved').length;
  const totalRejected = applications.filter((x: any) => x.status === 'Rejected').length;

  
  const chartData = clubs.map((club: any) => ({
    name: club.name,
    pending: applications.filter(
      (x: any) => x.club === club.name && x.status === 'Pending'
    ).length,
    approved: applications.filter(
      (x: any) => x.club === club.name && x.status === 'Approved'
    ).length,
    rejected: applications.filter(
      (x: any) => x.club === club.name && x.status === 'Rejected'
    ).length,
  }));

 
  const max = Math.max(
    ...chartData.map((x: any) =>
      Math.max(x.pending, x.approved, x.rejected)
    ),
    1
  );

  return (
    <div style={{ maxWidth: 1100, margin: '0 auto' }}>

      {}
      <Row gutter={16}>
        <Col span={6}>
          <Card title="Số CLB">{totalCLB}</Card>
        </Col>

        <Col span={6}>
          <Card title="Pending">{totalPending}</Card>
        </Col>

        <Col span={6}>
          <Card title="Approved">{totalApproved}</Card>
        </Col>

        <Col span={6}>
          <Card title="Rejected">{totalRejected}</Card>
        </Col>
      </Row>

      {}
      <Card title="Đơn đăng ký theo CLB" style={{ marginTop: 20 }}>

        <div
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            height: 300,
            borderBottom: '1px solid #eee',
            paddingBottom: 10,
          }}
        >

          {chartData.map((item: any) => (
            <div
              key={item.name}
              style={{
                flex: 1,
                textAlign: 'center',
              }}
            >

              {}
              <div style={{ display: 'flex', justifyContent: 'center', gap: 8 }}>

                {}
                <div
                  style={{
                    width: 25,
                    height: (item.pending / max) * 200 || 5,
                    background: '#faad14',
                    borderRadius: 4,
                  }}
                />

                {}
                <div
                  style={{
                    width: 25,
                    height: (item.approved / max) * 200 || 5,
                    background: '#52c41a',
                    borderRadius: 4,
                  }}
                />

                {}
                <div
                  style={{
                    width: 25,
                    height: (item.rejected / max) * 200 || 5,
                    background: '#ff4d4f',
                    borderRadius: 4,
                  }}
                />

              </div>

              {/* LABEL */}
              <div style={{ marginTop: 10, fontWeight: 500 }}>
                {item.name}
              </div>

            </div>
          ))}

        </div>

        {/* LEGEND */}
        <div style={{ marginTop: 20 }}>
          <span style={{ marginRight: 20 }}>
            <span style={{ background: '#faad14', padding: '5px 10px' }} /> Pending
          </span>

          <span style={{ marginRight: 20 }}>
            <span style={{ background: '#52c41a', padding: '5px 10px' }} /> Approved
          </span>

          <span>
            <span style={{ background: '#ff4d4f', padding: '5px 10px' }} /> Rejected
          </span>
        </div>

      </Card>

    </div>
  );
};

export default Dashboard;