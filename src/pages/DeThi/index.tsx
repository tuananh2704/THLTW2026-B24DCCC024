import React, { useState, useEffect } from 'react';
import {
  Card,
  Form,
  Select,
  InputNumber,
  Button,
  List,
  Space,
  Tag,
  Row,
  Col,
  Typography,
  message,
  Empty,
} from 'antd';

const { Text } = Typography;

interface CauHoi {
  id: string;
  maCauHoi: string;
  monHocId: string;
  khoiId: string;
  mucDo: string;
  noiDung: string;
}

interface DeThi {
  id: string;
  monHocId: string;
  khoiId: string;
  cauHoi: CauHoi[];
}

const DeThi: React.FC = () => {

  const [form] = Form.useForm();

  const [cauHoi, setCauHoi] = useState<CauHoi[]>([]);
  const [monHoc, setMonHoc] = useState<any[]>([]);
  const [khoi, setKhoi] = useState<any[]>([]);
  const [deThi, setDeThi] = useState<DeThi[]>([]);

  useEffect(() => {

    const dsKhoi = JSON.parse(localStorage.getItem('khoiKienThuc') || '[]');
    const dsMon = JSON.parse(localStorage.getItem('danhSachMonHoc') || '[]');
    const dsCauHoi = JSON.parse(localStorage.getItem('nganHangCauHoi') || '[]');
    const dsDeThi = JSON.parse(localStorage.getItem('nganHangDeThi') || '[]');

    setKhoi(dsKhoi);
    setMonHoc(dsMon);
    setCauHoi(dsCauHoi);
    setDeThi(dsDeThi);

  }, []);

  const taoId = () => Date.now().toString();

  const random = (arr: CauHoi[], n: number) => {
    const clone = [...arr];
    clone.sort(() => Math.random() - 0.5);
    return clone.slice(0, n);
  };

  const taoDeThi = (values: any) => {

    const { monHocId, khoiId, de = 0, trungBinh = 0, kho = 0, ratKho = 0 } = values;

    const lay = (mucDo: string) =>
      cauHoi.filter(
        (c) =>
          c.monHocId === monHocId &&
          c.khoiId === khoiId &&
          c.mucDo === mucDo
      );

    const soDe = lay("Dễ").length;
    const soTB = lay("Trung bình").length;
    const soKho = lay("Khó").length;
    const soRatKho = lay("Rất khó").length;

    if (de > soDe)
      return message.error(`Chỉ có ${soDe} câu mức Dễ`);

    if (trungBinh > soTB)
      return message.error(`Chỉ có ${soTB} câu mức Trung bình`);

    if (kho > soKho)
      return message.error(`Chỉ có ${soKho} câu mức Khó`);

    if (ratKho > soRatKho)
      return message.error(`Chỉ có ${soRatKho} câu mức Rất khó`);

    const ds = [
      ...random(lay("Dễ"), de),
      ...random(lay("Trung bình"), trungBinh),
      ...random(lay("Khó"), kho),
      ...random(lay("Rất khó"), ratKho),
    ];

    const deMoi: DeThi = {
      id: taoId(),
      monHocId,
      khoiId,
      cauHoi: ds,
    };

    const newList = [...deThi, deMoi];

    setDeThi(newList);
    localStorage.setItem("nganHangDeThi", JSON.stringify(newList));

    message.success("Tạo đề thi thành công");

    form.resetFields();
  };

  const xoaDeThi = (id: string) => {

    const newList = deThi.filter((item) => item.id !== id);

    setDeThi(newList);
    localStorage.setItem("nganHangDeThi", JSON.stringify(newList));

  };

  const layTenMon = (id: string) =>
    monHoc.find((m) => m.id === id)?.ten || "Không rõ";

  const layTenKhoi = (id: string) =>
    khoi.find((k) => k.id === id)?.ten || "Không rõ";

  return (

    <Card title="Quản lý đề thi">

      <Form form={form} layout="vertical" onFinish={taoDeThi}>

        <Form.Item
          name="monHocId"
          label="Môn học"
          rules={[{ required: true, message: "Chọn môn học" }]}
        >
          <Select
            placeholder="Chọn môn học"
            options={monHoc.map((m) => ({
              label: `${m.ma} - ${m.ten}`,
              value: m.id,
            }))}
          />
        </Form.Item>

        <Form.Item
          name="khoiId"
          label="Khối kiến thức"
          rules={[{ required: true, message: "Chọn khối kiến thức" }]}
        >
          <Select
            placeholder="Chọn khối kiến thức"
            options={khoi.map((k) => ({
              label: k.ten,
              value: k.id,
            }))}
          />
        </Form.Item>

        <Row gutter={12}>

          <Col span={6}>
            <Form.Item name="de" label="Câu dễ" initialValue={0}>
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name="trungBinh" label="Trung bình" initialValue={0}>
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name="kho" label="Khó" initialValue={0}>
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>
          </Col>

          <Col span={6}>
            <Form.Item name="ratKho" label="Rất khó" initialValue={0}>
              <InputNumber min={0} style={{ width: "100%" }} />
            </Form.Item>
          </Col>

        </Row>

        <Button type="primary" htmlType="submit">
          Tạo đề thi
        </Button>

      </Form>

      <List
        style={{ marginTop: 20 }}
        dataSource={deThi}
        locale={{ emptyText: <Empty description="Chưa có đề thi" /> }}
        renderItem={(item) => (
          <List.Item
            actions={[
              <Button danger onClick={() => xoaDeThi(item.id)}>
                Xóa
              </Button>,
            ]}
          >

            <Space direction="vertical" style={{ width: "100%" }}>

              <Space>
                <Text strong>{layTenMon(item.monHocId)}</Text>
                <Tag>{layTenKhoi(item.khoiId)}</Tag>
              </Space>

              <List
                dataSource={item.cauHoi}
                renderItem={(c) => (
                  <List.Item>
                    <Space direction="vertical">
                      <Text strong>{c.maCauHoi}</Text>
                      <Text>{c.noiDung}</Text>
                      <Tag color="purple">{c.mucDo}</Tag>
                    </Space>
                  </List.Item>
                )}
              />

            </Space>

          </List.Item>
        )}
      />

    </Card>
  );
};

export default DeThi;