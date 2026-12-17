
const products = [

  {
    id: 1,
    name: "Chocolate Cake",
    category: "Cakes",
    price: 550,
    image: "https://assets.winni.in/product/primary/2026/6/109836.jpeg?dpr=1&w=500",
    description: "Delicious chocolate cake with creamy frosting"
  },
  {
    id: 2,
    name: "Panda Cake",
    category: "Cakes",
    price: 650,
    image: "https://static-assets-prod.fnp.com/images/pr/l/v20261114085133/cute-panda-chocolate-cake_1.jpg",
    description: "Cute panda design with creamy frosting"
  },
  {
    id: 3,
    name: "Barbie Cake",
    category: "Cakes",
    price: 700,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTQbpHL13Fb7ipr9czbpl6lmndpYDby-tbtVnJRfTb3qiKOLr43yZKEXXw&s=10",
    description: "Pretty pink cake with Barbie decorations"
  },
  {
    id: 4,
    name: "Butterfly Cake",
    category: "Cakes",
    price: 450,
    image: "https://liliyum.com/cdn/shop/files/pinkbutterflyCake_800x.jpg?v=1711002935",
    description: "Colorful butterfly decorations with soft cream"
  },
  {
    id: 5,
    name: "Butterscotch Cake",
    category: "Cakes",
    price: 600,
    image: "https://assets.winni.in/product/primary/2026/6/109850.jpeg?dpr=1&w=1000",
    description: "Soft cake with butterscotch cream and nuts"
  },
  {
    id: 6,
    name: "Pineapple Cake",
    category: "Cakes",
    price: 500,
    image: "https://assets.winni.in/product/primary/2026/6/110307.jpeg?dpr=1&w=1000",
    description: "Fresh pineapple cake with whipped cream"
  },
  {
    id: 7,
    name: "Strawberry Cake",
    category: "Cakes",
    price: 580,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgun_9_dpA9GR-mhvz_XVEW6Eold9yPL8NzTLdGt2BRPD3566Oh5Vfy44G&s=10",
    description: "Sweet strawberry cake with fresh cream"
  },
  {
    id: 8,
    name: "Oreo Cake",
    category: "Cakes",
    price: 750,
    image: "https://bkmedia.bakingo.com/oreo-chocolate-cake0021chex-CCC.jpg",
    description: "Chocolate cake topped with Oreo biscuits"
  },

  
  {
    id: 9,
    name: "Chocolate Chip Cookies",
    category: "Cookies",
    price: 120,
    image: "https://www.allrecipes.com/thmb/rD6bEi6C1IYIx4nPMVafrTva2JM=/0x512/filters:no_upscale():max_bytes(150000):strip_icc()/9827-chocolate-chocolate-chip-cookies-i--DDMFS-092-4x3-c8227481fd804270a50256498cf8f05f.jpg",
    description: "Crunchy cookies with chocolate chips"
  },
  {
    id: 10,
    name: "Butter Cookies",
    category: "Cookies",
    price: 100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSlz14FgBskVk6g-4Px7vqR4dV3woj8qxcev4b8ZrGt0iZuDYLdKekNkKM&s=10",
    description: "Crispy and delicious butter cookies"
  },
  {
    id: 11,
    name: "Oatmeal Cookies",
    category: "Cookies",
    price: 150,
    image: "https://ellegourmet.ca/wp-content/uploads/2025/11/Best-Oatmeal-Cookies.png",
    description: "Healthy and tasty oatmeal cookies"
  },
  {
    id: 12,
    name: "Almond Cookies",
    category: "Cookies",
    price: 180,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQqtP8CvBUJsQcyLNouSrEnTcvt1GEBRQrh2sdLGgG9FQ&s=10",
    description: "Cookies topped with roasted almonds"
  },
  
  {
    id: 13,
    name: "Double Chocolate Cookies",
    category: "Cookies",
    price: 160,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQQKIrd7V0bNViw4tyfhddR7T3DkGqP-yHq1e01FXuIQzY-Jra343v9yu0&s=10" ,
    description: "Rich chocolate cookies with chocolate chunks"
  },
  {
    id: 14,
    name: "Peanut Butter Cookies",
    category: "Cookies",
    price: 140,
    image: "https://crayonsandcravings.com/wp-content/uploads/2022/04/Old-fashioned-peanut-butter-cookies.jpg",
    description: "Soft cookies with creamy peanut butter"
  },
  {
    id: 15,
    name: "Coconut Cookies",
    category: "Cookies",
    price: 130,
    image:"https://theclevermeal.com/wp-content/uploads/2023/12/coconut-cookies_2.jpg" ,
    description: "Crunchy coconut flavored cookies"
  },
  {
    id: 16,
    name: "Cashew Cookies",
    category: "Cookies",
    price: 190,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQWBIo88J4gjJx-4xlzFSrC_VgCTr8xjNocnNUbzAXNT_D66dvaqQIG_yA&s=10",
    description: "Buttery cookies with roasted cashews"
  },

  
  {
    id: 17,
    name: "White Bread",
    category: "Breads",
    price: 45,
    image: "https://tastesbetterfromscratch.com/wp-content/uploads/2020/03/Bread-Recipe-5-2.jpg",
    description: "Fresh and soft white bread"
  },
  {
    id: 18,
    name: "Brown Bread",
    category: "Breads",
    price: 55,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRbMMo7pbhFfUL2DLGJFA_5wXjXcq8Pagc2nIsS5DDNUsc_VSlG2WN3l4ma&s=10",
    description: "Fresh whole wheat brown bread"
  },
  {
    id: 19,
    name: "Garlic Bread",
    category: "Breads",
    price: 90,
    image: "https://www.simplyrecipes.com/thmb/5JwdiUjcSPTxyuhmdqv8pM8kWs0=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/Garlic-Bread-METHOD-2-3-1c5f5cfa8bf6408c84c0596eea83f8e8.jpg",
    description: "Bread with garlic butter seasoning"
  },
  {
    id: 20,
    name: "Multigrain Bread",
    category: "Breads",
    price: 75,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtmplrm4ld3n9nrg6XnxcnJgsbSioItrKD7rmggORDpxlW5b7cTOBNFRVz&s=10",
    description: "Nutritious bread made with multiple grains"
  },
  {
    id: 21,
    name: "French Baguette",
    category: "Breads",
    price: 110,
    image: "https://tzgmgztvdcwfbqivozai.supabase.co/storage/v1/object/public/blog-images/525214ae-c771-45d9-b264-c86ddfbeaea1/5ee9a414-c420-4bbb-8bf8-f43680be451e.jpeg",
    description: "Classic crispy French bread"
  },
  {
    id: 22,
    name: "Milk Bread",
    category: "Breads",
    price: 65,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR19f8_ew_VHGISZJFalrokmf4u_CDIpcSmoksAPyvfrjyfPdJHzbXzkwI&s=10",
    description: "Soft and fluffy milk bread"
  },
  {
    id: 23,
    name: "Brioche Bread",
    category: "Breads",
    price: 130,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPi9NezLc80XITGG9dOcdLhV4S-4PW7Y0gAAldKY2rAFCxM2__19m5pJHY&s=10" ,
    description: "Rich buttery and soft brioche bread"
  },
  {
    id: 24,
    name: "Pav Bread",
    category: "Breads",
    price: 40,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQP-v32NzmtuJiLXQUz_ZzPok-LKxAHulijolSedH3GRtpeZqU-X-mVTYKA&s=10" ,
    description: "Fresh and soft bakery pav buns"
  },

  
  {
    id: 25,
    name: "Chocolate Pastry",
    category: "Pastries",
    price: 90,
    image: "https://bkmedia.bakingo.com/tasty-chocolate-truffle-past0162choc-BBBB_0.jpg",
    description: "Rich chocolate pastry with cream"
  },
  {
    id: 26,
    name: "Pineapple Pastry",
    category: "Pastries",
    price: 80,
    image:"https://bkmedia.bakingo.com/squ-sweet-n-fresh-pineapple-pastry-past2505pine-CC.jpg" ,
    description: "Fresh pineapple pastry with whipped cream"
  },
  {
    id: 27,
    name: "Strawberry Pastry",
    category: "Pastries",
    price: 100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-RTowVnd_wnd3AVdhLtxGzdoBZX-qJ_r2J-91KFfXSn7tkiuxDkeHOx4&s=10",
    description: "Sweet strawberry pastry"
  },
  {
    id: 28,
    name: "Red Velvet Pastry",
    category: "Pastries",
    price: 110,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9HHNHeBwViFr49o9tPmMvFLM2CsGDuSktNfJmpM_xTSz3miLG6LzMz_I&s=10",
    description: "Soft red velvet pastry with cream"
  },
   {
    id: 29,
    name: "Butterscotch Pastry",
    category: "Pastries",
    price: 95,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDW-wUcF6abvvmxSIJ0-Szx05EZkiwu16QUxBfVtV714NRWbebiTAIlLM&s=10",
    description: "Creamy butterscotch pastry"
  },
  {
    id: 30,
    name: "Black Forest Pastry",
    category: "Pastries",
    price: 100,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLnEAyK91W2kPStPqkuo_ly82J5l4h03-QAv5gVgZ5HXBGv_RuiuAhaQt2&s=10",
    description: "Chocolate pastry with cherries"
  },
  {
    id: 31,
    name: "Mango Pastry",
    category: "Pastries",
    price: 105,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3o00JYzIf3eGuOa-3d7iSUCObjaubZIT6fLIJqcpIrefHddkcfM95Mvw&s=10",
    description: "Fresh mango flavored pastry"
  },
  {
    id: 32,
    name: "Oreo Pastry",
    category: "Pastries",
    price: 120,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRusqT7zV5M5m81OaQ97-FN_3sCXO90Mp6NnoUw-OO3dXuLTCayMIaI2k8&s=10",
    description: "Chocolate pastry topped with Oreo"
  }

];

export default products;
