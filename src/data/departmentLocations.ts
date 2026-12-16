export type DepartmentLocation = {
  address: string;
  lat?: number;
  lng?: number;
  mapUrl: string;
};

export const mainGateLocation = {
  label: 'Bangalore University Main Gate',
  lat: 12.936269,
  lng: 77.512685,
  mapUrl: 'https://maps.app.goo.gl/YP2iCDfqsvp1DzFU7',
};

export const departmentLocations: Record<string, DepartmentLocation> = {
  'dept-cs': {
    address: 'Department of Computer Science & Applications, Psychology Building, Jnanabharathi Campus, Bangalore University, Bengaluru - 560056',
    lat: 12.9465593, lng: 77.5039104,
    mapUrl: 'https://maps.app.goo.gl/h1334NkLup5Mo72N8',
  },
  'dept-psychology': {
    address: 'Department of Psychology, Jnanabharathi Campus, Bangalore University, Bengaluru - 560056',
    lat: 12.9465086, lng: 77.5037555,
    mapUrl: 'https://maps.app.goo.gl/yWw7GAMrEGzM1LpW9',
  },
  'dept-zoology': {
    address: 'Department of Zoology, Jnanabharathi Campus, Bangalore University, Bengaluru - 560056',
    lat: 12.9466102, lng: 77.5084832,
    mapUrl: 'https://maps.app.goo.gl/TpqsFoizyJZXHKMR7',
  },
  'dept-forensic-science': {
    address: 'Department of Forensic Science, Jnanabharathi Campus, Bangalore University, Bengaluru - 560056',
    lat: 12.9469986, lng: 77.5086852,
    mapUrl: 'https://maps.app.goo.gl/cyKgW3Hnc4kT8i4p8',
  },
  'dept-environmental-science': {
    address: 'Department of Environmental Science, Jnanabharathi Campus, Bangalore University, Bengaluru - 560056',
    lat: 12.9464419, lng: 77.510656,
    mapUrl: 'https://maps.app.goo.gl/zBKkbnGrnDk5gXWT7',
  },
  'dept-electronic-science': {
    address: 'Department of Electronic Science, Jnanabharathi Campus, Bangalore University, Bengaluru - 560056',
    lat: 12.9461312, lng: 77.5100584,
    mapUrl: 'https://maps.app.goo.gl/5twjfPjrrxFEER4Q6',
  },
  'dept-geology': {
    address: 'Department of Geology, Jnanabharathi Campus, Bangalore University, Bengaluru - 560056',
    lat: 12.9456469, lng: 77.5090433,
    mapUrl: 'https://maps.app.goo.gl/asdaUtTXZGSBKbPt5',
  },
  'dept-microbiology-biotechnology-food-technology': {
    address: 'Department of Microbiology, Biotechnology and Food Technology, Jnanabharathi Campus, Bangalore University, Bengaluru - 560056',
    lat: 12.9495849, lng: 77.5088141,
    mapUrl: 'https://maps.app.goo.gl/boX9CG9ADw3YTj85A',
  },
  'dept-apparel-technology-management': {
    address: 'WGX4+XCW, Department of Apparel Technology and Management, Bangalore University 1 Pariksha Bhavan, Gandhi Marg, Gnanabharathi, Gnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/dEAndkfZQH5TTaMF8?g_st=aw',
  },
  'dept-commerce': {
    address: 'Department Of Commerce, Gnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/FM5EJurzXMmYiJkEA?g_st=aw',
  },
  'dept-electronic-media': {
    address: 'WGX5+W28, Department Of Electronic Media, Gnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/yUMspXfuVJnnD8JW9?g_st=aw',
  },
  'dept-physics': {
    address: 'Department of Physics, Jnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/nKh8R4iCNBLWouS48?g_st=aw',
  },
  'dept-statistics': {
    address: 'Department Of Statistics and Department of Social Work, Bangalore University, Bangalore University 1 MSW Department Of Statistics, BANGALORE UNIVERSITY-2, Gnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/X2pvA3Sw3xsp1552A?g_st=aw',
  },
  'dept-social-work': {
    address: 'Department Of Statistics and Department of Social Work, Bangalore University, Bangalore University 1 MSW Department Of Statistics, BANGALORE UNIVERSITY-2, Gnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/X2pvA3Sw3xsp1552A?g_st=aw',
  },
  'dept-chemistry': {
    address: 'WGW4+C4J, Chemistry and Bio-Chemistry Department, Jnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/q8GBUxkCZoirZSd68?g_st=aw',
  },
  'dept-biochem': {
    address: 'WGW4+C4J, Chemistry and Bio-Chemistry Department, Jnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/q8GBUxkCZoirZSd68?g_st=aw',
  },
  'dept-library-information-science': {
    address: 'WGV4+V67, Department of Library and Information Science, Loop Rd, Gnanabharathi, Gnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/i4PgNRMfTDRH2tVFA?g_st=aw',
  },
  'dept-kannada': {
    address: 'WGV3+V73, Department Of Kannada Study Centre, Jnanabharathi Layout, BDA Mariyappana Palya Layout, Gnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/vc9ATDgb5JrtdLMPA?g_st=aw',
  },
  'dept-telugu': {
    address: 'WGW2+MQJ, Department of Studies in Telugu, BDA Mariyappana Palya Layout, Gnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/kxFvVtY3TcPD3HnR7?g_st=aw',
  },
  'dept-performing-arts': {
    address: 'WGX2+285, Department Of Performing Arts, Bangalore University 2, Bangalore University Rd, BDA Mariyappana Palya Layout, Gnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/DxkkMvAe2nqidMQU6?g_st=aw',
  },
  'dept-political-science': {
    address: 'WGV2+RWH, Department of Political Science, Jnanabharathi Layout, BDA Mariyappana Palya Layout, Gnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/LRxi7xvxQchDcxXv7?g_st=aw',
  },
  'dept-botany': {
    address: 'Department of Botany, Jnana Bharathi, Bengaluru, Karnataka 560056',
    mapUrl: 'https://maps.app.goo.gl/4JigBCzs5xaz9wKU8?g_st=aw',
  },

};
