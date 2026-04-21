import { Card, Avatar, Typography, Space } from "antd";

const { Title, Paragraph, Link } = Typography;

const About = () => {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <Card
        style={{
          width: 500,
          textAlign: "center",
          borderRadius: 12
        }}
      >
        {}
        <Avatar
          size={120}
          src="https://via.placeholder.com/150"
          style={{ marginBottom: 16 }}
        />

        
        <Title level={3}>Tumin</Title>

        
        <Paragraph>
           Học viện Công nghệ Bưu chính Viễn thông (PTIT).
                        B24DCCC024 
        </Paragraph>

        {}
        <Title level={5}>Kỹ năng</Title>
        <Space wrap>
          <span>React</span>
          <span>NodeJS</span>
          <span>TypeScript</span>
          <span>Ant Design</span>
        </Space>

        {}
        <div style={{ marginTop: 20 }}>
          <Link href="https://facebook.com" target="_blank">
            Facebook
          </Link>
        </div>
      </Card>
    </div>
  );
};

export default About;