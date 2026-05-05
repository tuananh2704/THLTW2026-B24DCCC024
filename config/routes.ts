export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
	path: '/san-pham',
	name: 'Quản lý sản phẩm',
	icon: 'AppstoreOutlined',
	component: './SanPham',
	},

	{
	path: '/san-pham-2',
	name: 'Quản lý sản phẩm 2',
	icon: 'ShopOutlined',
	component: './SanPham2',
	},

		{
	path: '/don-hang',
	name: 'Quản lý đơn hàng',
	icon: 'ShoppingCartOutlined',
	component: './DonHang',
	},
		{
	path: '/thong-ke',
	name: 'Thống kê',
	icon: 'BarChartOutlined',
	component: './ThongKe',
	},

	{
  path: '/tro-choi-doan-so',
  name: 'Trò chơi đoán số',
  icon: 'SmileOutlined',
  component: './TroChoiDoanSo',
},

	{
  path: '/quan-ly-hoc-tap',
  name: 'Quản lý học tập',
  icon: 'BookOutlined',
  component: './QuanLyHocTap',
},
	{
	path: '/oan-tu-ti',
	name: 'Oẳn tù tì',
	icon: 'SmileOutlined',
	component: './OanTuTi',
	},

{
  path: '/ngan-hang-cau-hoi',
  name: 'Ngân hàng câu hỏi',
  icon: 'DatabaseOutlined',
  routes: [
    {
      path: '/ngan-hang-cau-hoi/khoi-kien-thuc',
      name: 'Khối kiến thức',
      component: './KhoiKienThuc',
    },
    {
      path: '/ngan-hang-cau-hoi/mon-hoc',
      name: 'Môn học',
      component: './MonHoc',
    },
    {
      path: '/ngan-hang-cau-hoi/cau-hoi',
      name: 'Câu hỏi',
      component: './CauHoi',
    },
    {
      path: '/ngan-hang-cau-hoi/de-thi',
      name: 'Đề thi',
      component: './DeThi',
    },
  ],
},
{
  path: '/dat-lich',
  name: 'Đặt lịch dịch vụ', // hiển thị tiếng Việt OK
  icon: 'CalendarOutlined',
  component: './DatLich', // 👈 sửa lại
},

{
  path: '/van-bang',
  name: 'TH04 - Quản lí văn bằng',
  icon: 'solution',
  component: './TH04_VanBang',
},
{
  path: '/th05',
  name: 'TH05',
  component: './TH05',
},
{
  path: '/th06',
  name: 'TH06',
  icon: 'EnvironmentOutlined',
  component: './TH06',
},
{
  path: '/ktgk',
  name: 'KTGK - Quản lý khóa học',
  component: './KTGK',
},
{
  path: '/th07',
  name: 'TH07 - Blog',
  icon: 'ReadOutlined',
  component: './TH07', // 🔥 THÊM DÒNG NÀY
  routes: [
    {
      path: '/th07',
      name: 'Trang chủ',
      component: './TH07',
    },
    {
      path: '/th07/about',
      name: 'Giới thiệu',
      component: './TH07/About',
    },
    {
      path: '/th07/manage-post',
      name: 'Quản lý bài viết',
      component: './TH07/ManagePost',
    },
    {
      path: '/th07/manage-tag',
      name: 'Quản lý thẻ',
      component: './TH07/ManageTag',
    },
    {
      path: '/th07/:id',
      component: './TH07/Detail',
      hideInMenu: true,
    },
  ],
},
{
  path: '/th08',
  name: 'TH08 - Fitness',
  icon: 'FireOutlined',
  routes: [
    {
      path: '/th08',
      redirect: '/th08/dashboard',
    },

    {
      path: '/th08/dashboard',
      name: 'Dashboard',
      component: './TH08/Dashboard',
    },

    {
      path: '/th08/workout',
      name: 'Workout Log',
      component: './TH08/WorkoutLog',
    },

    {
      path: '/th08/health',
      name: 'Health Log',
      component: './TH08/HealthLog',
    },

    {
      path: '/th08/goals',
      name: 'Goals',
      component: './TH08/Goals',
    },

    {
      path: '/th08/exercise',
      name: 'Exercise Library',
      component: './TH08/ExerciseLibrary',
    },
  ],
},
{
  path: '/th09',
  name: 'TH09 - Kanban',
  icon: 'ProjectOutlined',
  component: './TH09',
},

	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},

	

];
