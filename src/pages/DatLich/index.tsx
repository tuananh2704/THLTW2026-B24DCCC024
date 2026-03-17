import React, { useState, useEffect } from 'react';
import {
  Form,
  Input,
  Select,
  DatePicker,
  TimePicker,
  Button,
  Table,
  message,
  Space,
  Card,
  Row,
  Col,
  Tag,
  Rate,
} from 'antd';

const { Option } = Select;

export default function DatLich() {
  const [form] = Form.useForm();

  // ================= STATE =================
  const [nhanViens, setNhanViens] = useState<any[]>([]);
  const [dichVus, setDichVus] = useState<any[]>([]);
  const [lichHens, setLichHens] = useState<any[]>([]);
  const [ratingMap, setRatingMap] = useState<any>({});


  useEffect(() => {
    setNhanViens(JSON.parse(localStorage.getItem('nv') || '[]'));
    setDichVus(JSON.parse(localStorage.getItem('dv') || '[]'));
    setLichHens(JSON.parse(localStorage.getItem('lich') || '[]'));
  }, []);

  useEffect(() => {
    localStorage.setItem('nv', JSON.stringify(nhanViens));
  }, [nhanViens]);

  useEffect(() => {
    localStorage.setItem('dv', JSON.stringify(dichVus));
  }, [dichVus]);

  useEffect(() => {
    localStorage.setItem('lich', JSON.stringify(lichHens));
  }, [lichHens]);

  const [tenNV, setTenNV] = useState('');
  const [soKhach, setSoKhach] = useState('');
  const [lichLamViec, setLichLamViec] = useState('');

  const [tenDV, setTenDV] = useState('');
  const [gia, setGia] = useState('');
  const [thoiGian, setThoiGian] = useState('');

  const themNhanVien = () => {
    if (!tenNV || !soKhach || !lichLamViec) return;

    setNhanViens([
      ...nhanViens,
      { id: Date.now(), ten: tenNV, soKhachToiDa: +soKhach, lichLamViec },
    ]);

    setTenNV('');
    setSoKhach('');
    setLichLamViec('');
  };

  const xoaNhanVien = (id: number) =>
    setNhanViens(nhanViens.filter(n => n.id !== id));

  
  const themDichVu = () => {
    if (!tenDV || !gia || !thoiGian) return;

    setDichVus([
      ...dichVus,
      { id: Date.now(), ten: tenDV, gia: +gia, thoiGian },
    ]);

    setTenDV('');
    setGia('');
    setThoiGian('');
  };

  const xoaDichVu = (id: number) =>
    setDichVus(dichVus.filter(d => d.id !== id));

  
  const onFinish = (v: any) => {
    const ngay = v.ngay.format('YYYY-MM-DD');
    const gio = v.gio.format('HH:mm');

    const nv = nhanViens.find(n => n.id === v.nhanVienId);

    
    if (nv) {
      const [s, e] = nv.lichLamViec.split('-').map(Number);
      const g = +gio.split(':')[0];
      if (g < s || g >= e) return message.error('Ngoài giờ!');
    }

    
    if (lichHens.some(l =>
      l.nhanVienId === v.nhanVienId && l.ngay === ngay && l.gio === gio
    )) return message.error('Trùng lịch!');

   
    const so = lichHens.filter(l =>
      l.nhanVienId === v.nhanVienId && l.ngay === ngay
    ).length;

    if (nv && so >= nv.soKhachToiDa) return message.error('Full khách!');

    setLichHens([
      ...lichHens,
      {
        id: Date.now(),
        tenKhach: v.tenKhach,
        nhanVienId: v.nhanVienId,
        dichVuId: v.dichVuId,
        ngay,
        gio,
        trangThai: 'Chờ',
        saoDichVu: 0,
        saoNhanVien: 0,
      },
    ]);

    form.resetFields();
  };

 
  const updateTrangThai = (id: number, t: string) =>
    setLichHens(lichHens.map(l =>
      l.id === id ? { ...l, trangThai: t } : l
    ));

  const xoaLich = (id: number) =>
    setLichHens(lichHens.filter(l => l.id !== id));

  const guiDanhGia = (id: number) => {
    const data = ratingMap[id];

    setLichHens(
      lichHens.map(l =>
        l.id === id
          ? {
              ...l,
              saoDichVu: data?.dv || 0,
              saoNhanVien: data?.nv || 0,
            }
          : l
      )
    );
  };

  
  const getTenNV = (id: number) =>
    nhanViens.find(n => n.id === id)?.ten;

  const getTenDV = (id: number) =>
    dichVus.find(d => d.id === id)?.ten;

  const tinhDoanhThu = () => {
    let tong = 0;
    lichHens.forEach(l => {
      if (l.trangThai === 'Hoàn thành') {
        const dv = dichVus.find(d => d.id === l.dichVuId);
        if (dv) tong += dv.gia;
      }
    });
    return tong;
  };

  const color = (t: string) =>
    t === 'Hoàn thành' ? 'green' :
    t === 'Chờ' ? 'orange' :
    t === 'Xác nhận' ? 'blue' : 'red';

 
  return (
    <div style={{ padding: 24, background: '#f5f5f5' }}>
      <h2>Hệ thống đặt lịch</h2>

      {}
      <Row gutter={16} style={{ marginBottom: 20 }}>
        <Col span={6}><Card>Tổng lịch<h2>{lichHens.length}</h2></Card></Col>
        <Col span={6}><Card>Hoàn thành<h2>{lichHens.filter(l=>l.trangThai==='Hoàn thành').length}</h2></Card></Col>
        <Col span={6}><Card>Chờ<h2>{lichHens.filter(l=>l.trangThai==='Chờ').length}</h2></Card></Col>
        <Col span={6}><Card>Doanh thu<h2>{tinhDoanhThu()} VND</h2></Card></Col>
      </Row>

      {}
      <Card title="Nhân viên" style={{ marginBottom: 20 }}>
        <Space>
          <Input placeholder="Tên" value={tenNV} onChange={e=>setTenNV(e.target.value)} />
          <Input placeholder="Số khách" value={soKhach} onChange={e=>setSoKhach(e.target.value)} />
          <Input placeholder="9-17" value={lichLamViec} onChange={e=>setLichLamViec(e.target.value)} />
          <Button onClick={themNhanVien}>Thêm</Button>
        </Space>

        <Table dataSource={nhanViens} rowKey="id" style={{marginTop:10}}
          columns={[
            {title:'Tên',dataIndex:'ten'},
            {title:'Số khách',dataIndex:'soKhachToiDa'},
            {title:'Lịch',dataIndex:'lichLamViec'},
            {title:'',render:r=><Button danger onClick={()=>xoaNhanVien(r.id)}>Xóa</Button>}
          ]}
        />
      </Card>

      {}
      <Card title="Dịch vụ" style={{ marginBottom: 20 }}>
        <Space>
          <Input placeholder="Tên DV" value={tenDV} onChange={e=>setTenDV(e.target.value)} />
          <Input placeholder="Giá" value={gia} onChange={e=>setGia(e.target.value)} />
          <Input placeholder="Thời gian" value={thoiGian} onChange={e=>setThoiGian(e.target.value)} />
          <Button onClick={themDichVu}>Thêm</Button>
        </Space>

        <Table dataSource={dichVus} rowKey="id" style={{marginTop:10}}
          columns={[
            {title:'Tên',dataIndex:'ten'},
            {title:'Giá',dataIndex:'gia'},
            {title:'Thời gian',dataIndex:'thoiGian'},
            {title:'',render:r=><Button danger onClick={()=>xoaDichVu(r.id)}>Xóa</Button>}
          ]}
        />
      </Card>

      {}
      <Card title="Đặt lịch & Danh sách">
        <Form form={form} layout="inline" onFinish={onFinish}>
          <Form.Item name="tenKhach" rules={[{ required: true }]}>
            <Input placeholder="Khách" />
          </Form.Item>

          <Form.Item name="nhanVienId" rules={[{ required: true }]}>
            <Select style={{width:120}}>
              {nhanViens.map(n=><Option key={n.id} value={n.id}>{n.ten}</Option>)}
            </Select>
          </Form.Item>

          <Form.Item name="dichVuId" rules={[{ required: true }]}>
            <Select style={{width:120}}>
              {dichVus.map(d=><Option key={d.id} value={d.id}>{d.ten}</Option>)}
            </Select>
          </Form.Item>

          <Form.Item name="ngay" rules={[{ required: true }]}>
            <DatePicker />
          </Form.Item>

          <Form.Item name="gio" rules={[{ required: true }]}>
            <TimePicker format="HH:mm"/>
          </Form.Item>

          <Button type="primary" htmlType="submit">Đặt</Button>
        </Form>

        <Table
          style={{marginTop:20}}
          dataSource={lichHens}
          rowKey="id"
          columns={[
            {title:'Khách',dataIndex:'tenKhach'},
            {title:'NV',render:r=>getTenNV(r.nhanVienId)},
            {title:'DV',render:r=>getTenDV(r.dichVuId)},
            {title:'Ngày',dataIndex:'ngay'},
            {title:'Giờ',dataIndex:'gio'},

            {
              title:'Trạng thái',
              render:r=><Tag color={color(r.trangThai)}>{r.trangThai}</Tag>
            },

            {
              title:'Đổi',
              render:r=>(
                <Select value={r.trangThai} onChange={v=>updateTrangThai(r.id,v)}>
                  <Option value="Chờ">Chờ</Option>
                  <Option value="Xác nhận">Xác nhận</Option>
                  <Option value="Hoàn thành">Hoàn thành</Option>
                  <Option value="Hủy">Hủy</Option>
                </Select>
              )
            },

            {
              title:'Đánh giá',
              render:r=>r.trangThai==='Hoàn thành' && (
                <Space direction="vertical">
                  DV:
                  <Rate
                    value={ratingMap[r.id]?.dv}
                    onChange={v=>setRatingMap({
                      ...ratingMap,
                      [r.id]: {...ratingMap[r.id], dv:v}
                    })}
                  />
                  NV:
                  <Rate
                    value={ratingMap[r.id]?.nv}
                    onChange={v=>setRatingMap({
                      ...ratingMap,
                      [r.id]: {...ratingMap[r.id], nv:v}
                    })}
                  />
                  <Button size="small" onClick={()=>guiDanhGia(r.id)}>Gửi</Button>
                </Space>
              )
            },

            {
              title:'Kết quả',
              render:r=>r.saoDichVu ? (
                <>
                  DV: {r.saoDichVu}⭐ <br/>
                  NV: {r.saoNhanVien}⭐
                </>
              ) : ''
            },

            {
              title:'',
              render:r=><Button danger onClick={()=>xoaLich(r.id)}>Xóa</Button>
            }
          ]}
        />
      </Card>
    </div>
  );
}