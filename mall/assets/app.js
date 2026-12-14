/* =====================================================================
   청운나래 — 브랜드 쇼핑몰 (로컬 시안)
   상품 데이터 · 장바구니 · 주문서 공통 스크립트 (라이브러리 없음)
   상품 데이터는 아래 PRODUCTS 배열 한 곳에만 있습니다.
   가격은 스마트스토어(smartstore.naver.com/cwherb) 현재 판매가 기준 (2026-12-14 확인)
   ===================================================================== */
(function () {
  'use strict';

  var SHIPPING_FEE = 3000;
  var FREE_FROM = 35000;

  var PRODUCTS = [
  {
    "id": "baeksuk",
    "storeNo": 3829952823,
    "prodNo": 3823368346,
    "name": "16가지 백숙재료",
    "storeName": "프리미엄 닭백숙 재료 국산16가지 4+1 황기 영지버섯 삼계탕재료 백숙약재 청운나래",
    "cat": "백숙재료",
    "weight": "1팩",
    "price": 5900,
    "listPrice": 6500,
    "img": "assets/img/baeksuk.png",
    "gallery": [
      "assets/img/baeksuk.png",
      "assets/detail/crop-baeksuk.jpg",
      "assets/img/p3823368346-1.png"
    ],
    "badge": "베스트",
    "tagline": "닭 한 마리와 한 팩이면 완성되는 보양 한 상",
    "desc": "약재를 한 팩에 담아 씻어서 냄비에 넣기만 하면 됩니다. 닭·오리백숙, 삼계탕에 쓰기 좋습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/detail/crop-baeksuk.jpg",
      "assets/detail/page-05.jpg",
      "assets/detail/page-07.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p13470488411",
    "storeNo": 13470488411,
    "prodNo": 13411373078,
    "name": "쌍화차 고명 300g",
    "storeName": "쌍화차 고명 300g 매일 세척 후 오븐에 갓 구운 4종 국산 대추칩 포함",
    "cat": "고명·부재료",
    "weight": "300g",
    "price": 10900,
    "listPrice": 14700,
    "img": "assets/img/p13411373078-1.png",
    "gallery": [
      "assets/img/p13411373078-1.png"
    ],
    "badge": "",
    "tagline": "갓 구워 고소한 차 고명",
    "desc": "깨끗이 씻어 오븐에 구운 고명입니다. 쌍화차에 올리거나 간식으로 드시기 좋습니다.",
    "origin": "상품 상세 참고",
    "keep": "직사광선을 피해 서늘한 곳에 보관 (제품별 냉장·냉동 안내 확인)",
    "detail": [
      "assets/img/p13411373078-1.png"
    ],
    "soldOut": false,
    "storeCat": "쌍화차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p12757012837",
    "storeNo": 12757012837,
    "prodNo": 12699794554,
    "name": "쌍화차 재료 1100g 대용량",
    "storeName": "국산 쌍화차 재료 1100g 전통 한방차 대용량",
    "cat": "쌍화차재료",
    "weight": "1,100g",
    "price": 38900,
    "listPrice": 44000,
    "img": "assets/img/p12699794554-1.png",
    "gallery": [
      "assets/img/p12699794554-1.png"
    ],
    "badge": "",
    "tagline": "집에서 끓이는 진한 쌍화차 한 팩",
    "desc": "계피를 제외한 약재를 국내산으로 준비한 10가지 구성입니다. 한 팩을 물에 넣고 끓이면 됩니다.",
    "origin": "국산(계피·감초 제외)",
    "keep": "서늘한 곳에 보관하고, 개봉 후에는 밀봉해 냉장 보관",
    "detail": [
      "assets/img/p12699794554-1.png"
    ],
    "soldOut": false,
    "storeCat": "쌍화차",
    "options": [
      {
        "id": "ssanghwa80",
        "label": "80g",
        "price": 5900,
        "meta": "5,900원",
        "soldOut": false
      },
      {
        "id": "ssanghwa150",
        "label": "150g",
        "price": 9900,
        "meta": "9,900원",
        "soldOut": false
      },
      {
        "id": "p12757012837",
        "label": "1,100g",
        "price": 38900,
        "meta": "38,900원",
        "soldOut": false
      },
      {
        "id": "p7731941273",
        "label": "4팩",
        "price": 36900,
        "meta": "36,900원",
        "soldOut": false
      }
    ],
    "groupName": "쌍화차 재료 중량"
  },
  {
    "id": "p7731941273",
    "storeNo": 7731941273,
    "prodNo": 7694724160,
    "name": "쌍화차 재료 4팩 세트",
    "storeName": "국산 쌍화차 재료 세트 수제 쌍화 만들기 원물 대용량 4팩 청운나래",
    "cat": "쌍화차재료",
    "weight": "4팩",
    "price": 36900,
    "listPrice": 40000,
    "img": "assets/img/p7694724160-1.png",
    "gallery": [
      "assets/img/p7694724160-1.png"
    ],
    "badge": "",
    "tagline": "집에서 끓이는 진한 쌍화차 한 팩",
    "desc": "계피를 제외한 약재를 국내산으로 준비한 10가지 구성입니다. 한 팩을 물에 넣고 끓이면 됩니다.",
    "origin": "국산(계피 제외)",
    "keep": "서늘한 곳에 보관하고, 개봉 후에는 밀봉해 냉장 보관",
    "detail": [
      "assets/img/p7694724160-1.png"
    ],
    "soldOut": false,
    "storeCat": "쌍화차",
    "options": [
      {
        "id": "ssanghwa80",
        "label": "80g",
        "price": 5900,
        "meta": "5,900원",
        "soldOut": false
      },
      {
        "id": "ssanghwa150",
        "label": "150g",
        "price": 9900,
        "meta": "9,900원",
        "soldOut": false
      },
      {
        "id": "p12757012837",
        "label": "1,100g",
        "price": 38900,
        "meta": "38,900원",
        "soldOut": false
      },
      {
        "id": "p7731941273",
        "label": "4팩",
        "price": 36900,
        "meta": "36,900원",
        "soldOut": false
      }
    ],
    "groupName": "쌍화차 재료 중량"
  },
  {
    "id": "p6787330070",
    "storeNo": 6787330070,
    "prodNo": 6755022682,
    "name": "가시엄나무 백숙재료 12가지",
    "storeName": "가시엄나무 백숙재료 12가지 4+1 국산 약재 오리백숙 삼계탕용 대용량",
    "cat": "백숙재료",
    "weight": "1팩",
    "price": 7300,
    "listPrice": 8000,
    "img": "assets/img/p6755022682-1.png",
    "gallery": [
      "assets/img/p6755022682-1.png"
    ],
    "badge": "",
    "tagline": "닭 한 마리와 한 팩이면 완성되는 보양 한 상",
    "desc": "약재를 한 팩에 담아 씻어서 냄비에 넣기만 하면 됩니다. 닭·오리백숙, 삼계탕에 쓰기 좋습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p6755022682-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "ssanghwa150",
    "storeNo": 4067740921,
    "prodNo": 4060484757,
    "name": "수제 쌍화차 재료 150g",
    "storeName": "국산 수제 쌍화차 재료 세트 150g 직접 끓이는 원물 쌍화차약재 10가지 구성",
    "cat": "쌍화차재료",
    "weight": "150g",
    "price": 9900,
    "listPrice": 11000,
    "img": "assets/img/ssanghwa150.png",
    "gallery": [
      "assets/img/ssanghwa150.png",
      "assets/detail/crop-ssanghwa.jpg",
      "assets/img/p4060484757-1.png"
    ],
    "badge": "베스트",
    "tagline": "집에서 끓이는 진한 쌍화차 한 팩",
    "desc": "계피를 제외한 약재를 국내산으로 준비한 10가지 구성입니다. 한 팩을 물에 넣고 끓이면 됩니다.",
    "origin": "국산(계피 제외)",
    "keep": "서늘한 곳에 보관하고, 개봉 후에는 밀봉해 냉장 보관",
    "detail": [
      "assets/detail/ss-01.jpg",
      "assets/detail/crop-ssanghwa.jpg",
      "assets/detail/ss-02.jpg",
      "assets/detail/ss-03.jpg"
    ],
    "soldOut": false,
    "storeCat": "쌍화차",
    "options": [
      {
        "id": "ssanghwa80",
        "label": "80g",
        "price": 5900,
        "meta": "5,900원",
        "soldOut": false
      },
      {
        "id": "ssanghwa150",
        "label": "150g",
        "price": 9900,
        "meta": "9,900원",
        "soldOut": false
      },
      {
        "id": "p12757012837",
        "label": "1,100g",
        "price": 38900,
        "meta": "38,900원",
        "soldOut": false
      },
      {
        "id": "p7731941273",
        "label": "4팩",
        "price": 36900,
        "meta": "36,900원",
        "soldOut": false
      }
    ],
    "groupName": "쌍화차 재료 중량"
  },
  {
    "id": "p13374130674",
    "storeNo": 13374130674,
    "prodNo": 13315307930,
    "name": "볶은 쥐눈이콩차 200g",
    "storeName": "국산 볶은 쥐눈이콩차 200g 세척 구운 약콩차 햇콩 서목태 청운나래",
    "cat": "곡물차",
    "weight": "200g",
    "price": 6500,
    "listPrice": 7000,
    "img": "assets/img/p13315307930-1.png",
    "gallery": [
      "assets/img/p13315307930-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p13315307930-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p6589010847",
    "storeNo": 6589010847,
    "prodNo": 6557590966,
    "name": "볶은 돼지감자차 500g×2",
    "storeName": "국산 직접재배 볶은 돼지감자차 500g, 2개",
    "cat": "곡물차",
    "weight": "500g × 2",
    "price": 18900,
    "listPrice": 19500,
    "img": "assets/img/p6557590966-1.png",
    "gallery": [
      "assets/img/p6557590966-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산 직접 재배",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p6557590966-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [
      {
        "id": "dwaejigamja",
        "label": "300g",
        "price": 6900,
        "meta": "6,900원",
        "soldOut": false
      },
      {
        "id": "p13639237534",
        "label": "300g × 2",
        "price": 11900,
        "meta": "11,900원",
        "soldOut": false
      },
      {
        "id": "p6589010847",
        "label": "500g × 2",
        "price": 18900,
        "meta": "18,900원",
        "soldOut": false
      }
    ],
    "groupName": "돼지감자차 중량"
  },
  {
    "id": "p6289608954",
    "storeNo": 6289608954,
    "prodNo": 6259757829,
    "name": "찰옥수수차 500g",
    "storeName": "국산 찰옥수수차 500g 압력으로 쪄서 볶은 구수한 물대용차",
    "cat": "곡물차",
    "weight": "500g",
    "price": 4900,
    "listPrice": 5900,
    "img": "assets/img/p6259757829-1.png",
    "gallery": [
      "assets/img/p6259757829-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p6259757829-1.png"
    ],
    "soldOut": false,
    "storeCat": "옥수수차",
    "options": [
      {
        "id": "p6289608954",
        "label": "500g",
        "price": 4900,
        "meta": "4,900원",
        "soldOut": false
      },
      {
        "id": "chalog",
        "label": "1kg",
        "price": 8900,
        "meta": "8,900원",
        "soldOut": false
      },
      {
        "id": "p13327814324",
        "label": "2kg",
        "price": 16800,
        "meta": "16,800원",
        "soldOut": false
      }
    ],
    "groupName": "찰옥수수차 중량"
  },
  {
    "id": "p13884550573",
    "storeNo": 13884550573,
    "prodNo": 13822791734,
    "name": "쌍화차 고명 100g",
    "storeName": "쌍화차고명 100g 세척후 갓구운 견과류 토핑 쌍화차 재료 율무차고명 국산대추칩포함",
    "cat": "고명·부재료",
    "weight": "100g",
    "price": 4900,
    "listPrice": 5500,
    "img": "assets/img/p13822791734-1.png",
    "gallery": [
      "assets/img/p13822791734-1.png"
    ],
    "badge": "",
    "tagline": "갓 구워 고소한 차 고명",
    "desc": "깨끗이 씻어 오븐에 구운 고명입니다. 쌍화차에 올리거나 간식으로 드시기 좋습니다.",
    "origin": "상품 상세 참고",
    "keep": "직사광선을 피해 서늘한 곳에 보관 (제품별 냉장·냉동 안내 확인)",
    "detail": [
      "assets/img/p13822791734-1.png"
    ],
    "soldOut": false,
    "storeCat": "쌍화차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p13753916875",
    "storeNo": 13753916875,
    "prodNo": 13693164951,
    "name": "볶은 둥굴레차 1kg (중복 등록)",
    "storeName": "대를 이어온 정직함 국산 볶은 둥굴레차 1kg, 1개",
    "cat": "곡물차",
    "weight": "1kg",
    "price": 25900,
    "listPrice": 28000,
    "img": "assets/img/p13693164951-1.png",
    "gallery": [
      "assets/img/p13693164951-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "경북 영주",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p13693164951-1.png"
    ],
    "soldOut": false,
    "storeCat": "둥글레차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p13328799398",
    "storeNo": 13328799398,
    "prodNo": 13270109533,
    "name": "볶은 보리차 1kg+1kg",
    "storeName": "구수한 국산 볶은 보리차 1kg+1kg 대용량 옛날보리차",
    "cat": "곡물차",
    "weight": "1kg × 2",
    "price": 15900,
    "listPrice": 16000,
    "img": "assets/img/p13270109533-1.jpg",
    "gallery": [
      "assets/img/p13270109533-1.jpg"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p13270109533-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "보리차",
    "options": [
      {
        "id": "p5371171936",
        "label": "500g",
        "price": 4300,
        "meta": "4,300원",
        "soldOut": false
      },
      {
        "id": "bori",
        "label": "1kg",
        "price": 7900,
        "meta": "7,900원",
        "soldOut": false
      },
      {
        "id": "p13328799398",
        "label": "1kg × 2",
        "price": 15900,
        "meta": "15,900원",
        "soldOut": false
      }
    ],
    "groupName": "보리차 중량"
  },
  {
    "id": "p13327814324",
    "storeNo": 13327814324,
    "prodNo": 13269127724,
    "name": "찰옥수수차 2kg",
    "storeName": "압력으로 쪄서 볶은 국산 찰옥수수차 2kg 대용량 물대용차",
    "cat": "곡물차",
    "weight": "2kg",
    "price": 16800,
    "listPrice": 20000,
    "img": "assets/img/p13269127724-1.jpg",
    "gallery": [
      "assets/img/p13269127724-1.jpg"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p13269127724-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "옥수수차",
    "options": [
      {
        "id": "p6289608954",
        "label": "500g",
        "price": 4900,
        "meta": "4,900원",
        "soldOut": false
      },
      {
        "id": "chalog",
        "label": "1kg",
        "price": 8900,
        "meta": "8,900원",
        "soldOut": false
      },
      {
        "id": "p13327814324",
        "label": "2kg",
        "price": 16800,
        "meta": "16,800원",
        "soldOut": false
      }
    ],
    "groupName": "찰옥수수차 중량"
  },
  {
    "id": "p6722178955",
    "storeNo": 6722178955,
    "prodNo": 6690162422,
    "name": "국산 황기 100g",
    "storeName": "국산 황기 100g 삼계탕 백숙재료",
    "cat": "백숙재료",
    "weight": "100g",
    "price": 4900,
    "listPrice": 4900,
    "img": "assets/img/p6690162422-1.png",
    "gallery": [
      "assets/img/p6690162422-1.png"
    ],
    "badge": "",
    "tagline": "닭 한 마리와 한 팩이면 완성되는 보양 한 상",
    "desc": "약재를 한 팩에 담아 씻어서 냄비에 넣기만 하면 됩니다. 닭·오리백숙, 삼계탕에 쓰기 좋습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p6690162422-1.png"
    ],
    "soldOut": false,
    "storeCat": "황기",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p5371171936",
    "storeNo": 5371171936,
    "prodNo": 5349448898,
    "name": "볶은 보리차 500g",
    "storeName": "진하게 우러나는 국산 보리차 500g 구수한 볶은보리차",
    "cat": "곡물차",
    "weight": "500g",
    "price": 4300,
    "listPrice": 5000,
    "img": "assets/img/p5349448898-1.png",
    "gallery": [
      "assets/img/p5349448898-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p5349448898-1.png"
    ],
    "soldOut": false,
    "storeCat": "보리차",
    "options": [
      {
        "id": "p5371171936",
        "label": "500g",
        "price": 4300,
        "meta": "4,300원",
        "soldOut": false
      },
      {
        "id": "bori",
        "label": "1kg",
        "price": 7900,
        "meta": "7,900원",
        "soldOut": false
      },
      {
        "id": "p13328799398",
        "label": "1kg × 2",
        "price": 15900,
        "meta": "15,900원",
        "soldOut": false
      }
    ],
    "groupName": "보리차 중량"
  },
  {
    "id": "p4122987256",
    "storeNo": 4122987256,
    "prodNo": 4115534214,
    "name": "건대추 300g",
    "storeName": "대추 대추효능 건대추 300g",
    "cat": "약재차",
    "weight": "300g",
    "price": 5900,
    "listPrice": 6000,
    "img": "assets/img/p4115534214-1.png",
    "gallery": [
      "assets/img/p4115534214-1.png"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국내산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p4115534214-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p3955701050",
    "storeNo": 3955701050,
    "prodNo": 3948712011,
    "name": "환절기 미니팩 10개입",
    "storeName": "작두콩차 도라지 맥문동 블렌딩 물대용차 미니팩 10개입",
    "cat": "곡물차",
    "weight": "10개입",
    "price": 23900,
    "listPrice": 25000,
    "img": "assets/img/p3948712011-1.png",
    "gallery": [
      "assets/img/p3948712011-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p3948712011-1.png"
    ],
    "soldOut": false,
    "storeCat": "작두콩차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p3001275539",
    "storeNo": 3001275539,
    "prodNo": 2996925425,
    "name": "건도라지 100g",
    "storeName": "건도라지 길경 특품100g 경북영주",
    "cat": "약재차",
    "weight": "100g",
    "price": 7900,
    "listPrice": 10000,
    "img": "assets/img/p2996925425-1.jpg",
    "gallery": [
      "assets/img/p2996925425-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p2996925425-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p13747983062",
    "storeNo": 13747983062,
    "prodNo": 13687297118,
    "name": "구운 호두 반태 150g",
    "storeName": "세척후 오븐에 구운 호두 반태 깐호두 150g",
    "cat": "고명·부재료",
    "weight": "150g",
    "price": 4900,
    "listPrice": 6000,
    "img": "assets/img/p13687297118-1.png",
    "gallery": [
      "assets/img/p13687297118-1.png"
    ],
    "badge": "",
    "tagline": "갓 구워 고소한 차 고명",
    "desc": "깨끗이 씻어 오븐에 구운 고명입니다. 쌍화차에 올리거나 간식으로 드시기 좋습니다.",
    "origin": "미국산",
    "keep": "직사광선을 피해 서늘한 곳에 보관 (제품별 냉장·냉동 안내 확인)",
    "detail": [
      "assets/img/p13687297118-1.png"
    ],
    "soldOut": false,
    "storeCat": "호두",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p13693186347",
    "storeNo": 13693186347,
    "prodNo": 13632928018,
    "name": "건강차 선물세트",
    "storeName": "청운나래 건강차 선물세트 국산 추석선물",
    "cat": "세트·선물",
    "weight": "1세트",
    "price": 15900,
    "listPrice": 20000,
    "img": "assets/img/p13632928018-1.png",
    "gallery": [
      "assets/img/p13632928018-1.png"
    ],
    "badge": "",
    "tagline": "한 번에 골라 담는 청운나래 구성",
    "desc": "청운나래의 차를 골라 담은 구성입니다. 선물용으로도 좋습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p13632928018-1.png"
    ],
    "soldOut": false,
    "storeCat": "보리차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p13639237534",
    "storeNo": 13639237534,
    "prodNo": 13579488652,
    "name": "볶은 돼지감자차 300g×2",
    "storeName": "국산 직접재배 볶은 돼지감자차 300g, 2개",
    "cat": "곡물차",
    "weight": "300g × 2",
    "price": 11900,
    "listPrice": 13000,
    "img": "assets/img/p13579488652-1.png",
    "gallery": [
      "assets/img/p13579488652-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산 직접 재배",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p13579488652-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [
      {
        "id": "dwaejigamja",
        "label": "300g",
        "price": 6900,
        "meta": "6,900원",
        "soldOut": false
      },
      {
        "id": "p13639237534",
        "label": "300g × 2",
        "price": 11900,
        "meta": "11,900원",
        "soldOut": false
      },
      {
        "id": "p6589010847",
        "label": "500g × 2",
        "price": 18900,
        "meta": "18,900원",
        "soldOut": false
      }
    ],
    "groupName": "돼지감자차 중량"
  },
  {
    "id": "p13387485879",
    "storeNo": 13387485879,
    "prodNo": 13328620214,
    "name": "쌍화차 고명 견과믹스 100g·200g",
    "storeName": "세척해 고소하게 구운 쌍화차 고명 견과믹스 100g 200g 청운나래",
    "cat": "고명·부재료",
    "weight": "100g / 200g",
    "price": 3900,
    "listPrice": 4900,
    "img": "assets/img/p13328620214-1.png",
    "gallery": [
      "assets/img/p13328620214-1.png"
    ],
    "badge": "",
    "tagline": "갓 구워 고소한 차 고명",
    "desc": "깨끗이 씻어 오븐에 구운 고명입니다. 쌍화차에 올리거나 간식으로 드시기 좋습니다.",
    "origin": "상품 상세 참고",
    "keep": "직사광선을 피해 서늘한 곳에 보관 (제품별 냉장·냉동 안내 확인)",
    "detail": [
      "assets/img/p13328620214-1.png"
    ],
    "soldOut": false,
    "storeCat": "쌍화차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p13374774758",
    "storeNo": 13374774758,
    "prodNo": 13315951354,
    "name": "볶은 해바라기씨 150g",
    "storeName": "볶은 해바라기씨 150g 세척후 갓구운 청운나래",
    "cat": "고명·부재료",
    "weight": "150g",
    "price": 2900,
    "listPrice": 3000,
    "img": "assets/img/p13315951354-1.png",
    "gallery": [
      "assets/img/p13315951354-1.png"
    ],
    "badge": "",
    "tagline": "갓 구워 고소한 차 고명",
    "desc": "깨끗이 씻어 오븐에 구운 고명입니다. 쌍화차에 올리거나 간식으로 드시기 좋습니다.",
    "origin": "불가리아산",
    "keep": "직사광선을 피해 서늘한 곳에 보관 (제품별 냉장·냉동 안내 확인)",
    "detail": [
      "assets/img/p13315951354-1.png"
    ],
    "soldOut": false,
    "storeCat": "해바라기씨",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p13353871560",
    "storeNo": 13353871560,
    "prodNo": 13295109379,
    "name": "볶은 여주차 200g",
    "storeName": "볶은 여주차 200g, 1개",
    "cat": "약재차",
    "weight": "200g",
    "price": 10900,
    "listPrice": 11000,
    "img": "assets/img/p13295109379-1.png",
    "gallery": [
      "assets/img/p13295109379-1.png"
    ],
    "badge": "",
    "tagline": "쌍화차 고명",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p13295109379-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [
      {
        "id": "p7070332920",
        "label": "100g",
        "price": 5900,
        "meta": "5,900원",
        "soldOut": false
      },
      {
        "id": "p13353871560",
        "label": "200g",
        "price": 10900,
        "meta": "10,900원",
        "soldOut": false
      },
      {
        "id": "p6966837603",
        "label": "1kg",
        "price": 49500,
        "meta": "49,500원",
        "soldOut": false
      }
    ],
    "groupName": "여주차 중량"
  },
  {
    "id": "p13328191253",
    "storeNo": 13328191253,
    "prodNo": 13269503193,
    "name": "볶은 둥굴레차 1kg",
    "storeName": "대를 이어온 정직함 국산 볶은 둥굴레차 1kg, 1개",
    "cat": "곡물차",
    "weight": "1kg",
    "price": 25900,
    "listPrice": 28000,
    "img": "assets/img/p13269503193-1.png",
    "gallery": [
      "assets/img/p13269503193-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "경북 영주",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p13269503193-1.png"
    ],
    "soldOut": false,
    "storeCat": "둥글레차",
    "options": [
      {
        "id": "dunggulle",
        "label": "300g",
        "price": 8800,
        "meta": "8,800원",
        "soldOut": false
      },
      {
        "id": "p13328191253",
        "label": "1kg",
        "price": 25900,
        "meta": "25,900원",
        "soldOut": false
      },
      {
        "id": "p7727960402",
        "label": "200g × 5",
        "price": 25900,
        "meta": "25,900원",
        "soldOut": false
      }
    ],
    "groupName": "둥굴레차 중량"
  },
  {
    "id": "dunggulle",
    "storeNo": 13328191252,
    "prodNo": 13269503190,
    "name": "볶은 둥굴레차 300g",
    "storeName": "대를 이어온 정직함 국산 볶은 둥굴레차 300g, 1개",
    "cat": "곡물차",
    "weight": "300g",
    "price": 8800,
    "listPrice": 9000,
    "img": "assets/img/dunggulle.jpg",
    "gallery": [
      "assets/img/dunggulle.jpg",
      "assets/detail/crop-dunggulle.jpg",
      "assets/img/p13269503190-1.png"
    ],
    "badge": "베스트",
    "tagline": "우리 집 물맛이 달라지는 구수함",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "경북 영주",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/detail/crop-dunggulle.jpg",
      "assets/detail/page-02.jpg",
      "assets/detail/page-07.jpg"
    ],
    "soldOut": false,
    "storeCat": "둥글레차",
    "options": [
      {
        "id": "dunggulle",
        "label": "300g",
        "price": 8800,
        "meta": "8,800원",
        "soldOut": false
      },
      {
        "id": "p13328191253",
        "label": "1kg",
        "price": 25900,
        "meta": "25,900원",
        "soldOut": false
      },
      {
        "id": "p7727960402",
        "label": "200g × 5",
        "price": 25900,
        "meta": "25,900원",
        "soldOut": false
      }
    ],
    "groupName": "둥굴레차 중량"
  },
  {
    "id": "p12755825540",
    "storeNo": 12755825540,
    "prodNo": 12698611888,
    "name": "볶은 작약차 150g",
    "storeName": "직접 볶아 구수한 국산 작약차 150g",
    "cat": "약재차",
    "weight": "150g",
    "price": 7500,
    "listPrice": 8000,
    "img": "assets/img/p12698611888-1.png",
    "gallery": [
      "assets/img/p12698611888-1.png"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p12698611888-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p12254363280",
    "storeNo": 12254363280,
    "prodNo": 12198505911,
    "name": "볶은 작두콩차 500g×2",
    "storeName": "국산 볶은 작두콩차 작두콩 물대용차 청운나래 500g, 2개",
    "cat": "곡물차",
    "weight": "500g × 2",
    "price": 42000,
    "listPrice": 45000,
    "img": "assets/img/p12198505911-1.png",
    "gallery": [
      "assets/img/p12198505911-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산(경북 봉화)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p12198505911-1.png"
    ],
    "soldOut": false,
    "storeCat": "작두콩차",
    "options": [
      {
        "id": "p5764728741",
        "label": "100g",
        "price": 4900,
        "meta": "4,900원",
        "soldOut": false
      },
      {
        "id": "jakdukong",
        "label": "200g",
        "price": 8900,
        "meta": "8,900원",
        "soldOut": false
      },
      {
        "id": "p12254363280",
        "label": "500g × 2",
        "price": 42000,
        "meta": "42,000원",
        "soldOut": false
      }
    ],
    "groupName": "작두콩차 중량"
  },
  {
    "id": "p11796682939",
    "storeNo": 11796682939,
    "prodNo": 11742056863,
    "name": "볶은 호박씨 150g",
    "storeName": "세척후 아침에 구운 볶은 호박씨 150g",
    "cat": "고명·부재료",
    "weight": "150g",
    "price": 3510,
    "listPrice": 4000,
    "img": "assets/img/p11742056863-1.png",
    "gallery": [
      "assets/img/p11742056863-1.png"
    ],
    "badge": "",
    "tagline": "갓 구워 고소한 차 고명",
    "desc": "깨끗이 씻어 오븐에 구운 고명입니다. 쌍화차에 올리거나 간식으로 드시기 좋습니다.",
    "origin": "불가리아산",
    "keep": "직사광선을 피해 서늘한 곳에 보관 (제품별 냉장·냉동 안내 확인)",
    "detail": [
      "assets/img/p11742056863-1.png"
    ],
    "soldOut": false,
    "storeCat": "호박씨",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p10941220162",
    "storeNo": 10941220162,
    "prodNo": 10889409878,
    "name": "볶은 홍화씨 300g",
    "storeName": "볶은 홍화씨 가시홍화씨 300g",
    "cat": "약재차",
    "weight": "300g",
    "price": 5900,
    "listPrice": 6000,
    "img": "assets/img/p10889409878-1.png",
    "gallery": [
      "assets/img/p10889409878-1.png"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "수입산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p10889409878-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "dwaejigamja",
    "storeNo": 9444377000,
    "prodNo": 9400035252,
    "name": "볶은 돼지감자차 300g",
    "storeName": "국산 직접재배 볶은 돼지감자차 300g, 1개",
    "cat": "곡물차",
    "weight": "300g",
    "price": 6900,
    "listPrice": 7000,
    "img": "assets/img/dwaejigamja.png",
    "gallery": [
      "assets/img/dwaejigamja.png",
      "assets/detail/crop-dwaejigamja.jpg",
      "assets/img/p9400035252-1.jpg"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산 직접 재배",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/detail/crop-dwaejigamja.jpg",
      "assets/detail/page-03.jpg",
      "assets/detail/page-07.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [
      {
        "id": "dwaejigamja",
        "label": "300g",
        "price": 6900,
        "meta": "6,900원",
        "soldOut": false
      },
      {
        "id": "p13639237534",
        "label": "300g × 2",
        "price": 11900,
        "meta": "11,900원",
        "soldOut": false
      },
      {
        "id": "p6589010847",
        "label": "500g × 2",
        "price": 18900,
        "meta": "18,900원",
        "soldOut": false
      }
    ],
    "groupName": "돼지감자차 중량"
  },
  {
    "id": "p7746189522",
    "storeNo": 7746189522,
    "prodNo": 7708924156,
    "name": "볶은 결명자차 300g",
    "storeName": "제대로 볶은 국산 결명차 300g",
    "cat": "곡물차",
    "weight": "300g",
    "price": 7000,
    "listPrice": 7000,
    "img": "assets/img/p7708924156-1.jpg",
    "gallery": [
      "assets/img/p7708924156-1.jpg"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산(경북 안동)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p7708924156-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "결명자차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p7727960402",
    "storeNo": 7727960402,
    "prodNo": 7690752463,
    "name": "볶은 둥굴레차 200g×5팩",
    "storeName": "대를 이어온 정직함 국산 볶은 둥굴레차 200g, 5개",
    "cat": "곡물차",
    "weight": "200g × 5",
    "price": 25900,
    "listPrice": 29000,
    "img": "assets/img/p7690752463-1.jpg",
    "gallery": [
      "assets/img/p7690752463-1.jpg"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "경북 영주",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p7690752463-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "둥글레차",
    "options": [
      {
        "id": "dunggulle",
        "label": "300g",
        "price": 8800,
        "meta": "8,800원",
        "soldOut": false
      },
      {
        "id": "p13328191253",
        "label": "1kg",
        "price": 25900,
        "meta": "25,900원",
        "soldOut": false
      },
      {
        "id": "p7727960402",
        "label": "200g × 5",
        "price": 25900,
        "meta": "25,900원",
        "soldOut": false
      }
    ],
    "groupName": "둥굴레차 중량"
  },
  {
    "id": "p7070332920",
    "storeNo": 7070332920,
    "prodNo": 7036752511,
    "name": "볶은 여주차 100g",
    "storeName": "볶은 여주차 100g, 1개",
    "cat": "약재차",
    "weight": "100g",
    "price": 5900,
    "listPrice": 6000,
    "img": "assets/img/p7036752511-1.jpg",
    "gallery": [
      "assets/img/p7036752511-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p7036752511-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [
      {
        "id": "p7070332920",
        "label": "100g",
        "price": 5900,
        "meta": "5,900원",
        "soldOut": false
      },
      {
        "id": "p13353871560",
        "label": "200g",
        "price": 10900,
        "meta": "10,900원",
        "soldOut": false
      },
      {
        "id": "p6966837603",
        "label": "1kg",
        "price": 49500,
        "meta": "49,500원",
        "soldOut": false
      }
    ],
    "groupName": "여주차 중량"
  },
  {
    "id": "p6966837603",
    "storeNo": 6966837603,
    "prodNo": 6933682614,
    "name": "볶은 여주차 1kg",
    "storeName": "볶은 여주차 1kg, 1개",
    "cat": "약재차",
    "weight": "1kg",
    "price": 49500,
    "listPrice": 55000,
    "img": "assets/img/p6933682614-1.jpg",
    "gallery": [
      "assets/img/p6933682614-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p6933682614-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [
      {
        "id": "p7070332920",
        "label": "100g",
        "price": 5900,
        "meta": "5,900원",
        "soldOut": false
      },
      {
        "id": "p13353871560",
        "label": "200g",
        "price": 10900,
        "meta": "10,900원",
        "soldOut": false
      },
      {
        "id": "p6966837603",
        "label": "1kg",
        "price": 49500,
        "meta": "49,500원",
        "soldOut": false
      }
    ],
    "groupName": "여주차 중량"
  },
  {
    "id": "p6571413008",
    "storeNo": 6571413008,
    "prodNo": 6540079860,
    "name": "환절기 미니팩 35g×5",
    "storeName": "청운나래 작두콩 6종 약재 블렌딩 환절기 미니팩 35g, 5개",
    "cat": "곡물차",
    "weight": "35g × 5",
    "price": 12900,
    "listPrice": 15000,
    "img": "assets/img/p6540079860-1.png",
    "gallery": [
      "assets/img/p6540079860-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p6540079860-1.png"
    ],
    "soldOut": false,
    "storeCat": "작두콩차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p6497325791",
    "storeNo": 6497325791,
    "prodNo": 6466332595,
    "name": "볶은 작두콩알차 100g",
    "storeName": "볶은 작두콩알 작두콩차100g",
    "cat": "곡물차",
    "weight": "100g",
    "price": 8500,
    "listPrice": 10000,
    "img": "assets/img/p6466332595-1.jpg",
    "gallery": [
      "assets/img/p6466332595-1.jpg"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산(경북 봉화)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p6466332595-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "작두콩차",
    "options": [
      {
        "id": "p6497325791",
        "label": "100g",
        "price": 8500,
        "meta": "8,500원",
        "soldOut": false
      },
      {
        "id": "p6245891321",
        "label": "200g",
        "price": 15500,
        "meta": "15,500원",
        "soldOut": false
      }
    ],
    "groupName": "작두콩알차 중량"
  },
  {
    "id": "p6245891321",
    "storeNo": 6245891321,
    "prodNo": 6216242517,
    "name": "볶은 작두콩알차 200g",
    "storeName": "볶은 작두콩알차 200g",
    "cat": "곡물차",
    "weight": "200g",
    "price": 15500,
    "listPrice": 16000,
    "img": "assets/img/p6216242517-1.png",
    "gallery": [
      "assets/img/p6216242517-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산(경북 봉화)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p6216242517-1.png"
    ],
    "soldOut": false,
    "storeCat": "작두콩차",
    "options": [
      {
        "id": "p6497325791",
        "label": "100g",
        "price": 8500,
        "meta": "8,500원",
        "soldOut": false
      },
      {
        "id": "p6245891321",
        "label": "200g",
        "price": 15500,
        "meta": "15,500원",
        "soldOut": false
      }
    ],
    "groupName": "작두콩알차 중량"
  },
  {
    "id": "p6147932528",
    "storeNo": 6147932528,
    "prodNo": 6118847258,
    "name": "작두콩 깍지차·콩알차 세트",
    "storeName": "국산 볶은 작두콩차 작두콩알 셋트",
    "cat": "곡물차",
    "weight": "2종 세트",
    "price": 23900,
    "listPrice": 25000,
    "img": "assets/img/p6118847258-1.png",
    "gallery": [
      "assets/img/p6118847258-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p6118847258-1.png"
    ],
    "soldOut": false,
    "storeCat": "작두콩차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p5764728741",
    "storeNo": 5764728741,
    "prodNo": 5738806863,
    "name": "볶은 작두콩차 100g",
    "storeName": "국산 볶은 작두콩차 작두콩 물대용차 청운나래 100g, 1개",
    "cat": "곡물차",
    "weight": "100g",
    "price": 4900,
    "listPrice": 5000,
    "img": "assets/img/p5738806863-1.png",
    "gallery": [
      "assets/img/p5738806863-1.png"
    ],
    "badge": "",
    "tagline": "매일 마시는 물처럼 구수하게 볶았습니다",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산(경북 봉화)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p5738806863-1.png"
    ],
    "soldOut": false,
    "storeCat": "작두콩차",
    "options": [
      {
        "id": "p5764728741",
        "label": "100g",
        "price": 4900,
        "meta": "4,900원",
        "soldOut": false
      },
      {
        "id": "jakdukong",
        "label": "200g",
        "price": 8900,
        "meta": "8,900원",
        "soldOut": false
      },
      {
        "id": "p12254363280",
        "label": "500g × 2",
        "price": 42000,
        "meta": "42,000원",
        "soldOut": false
      }
    ],
    "groupName": "작두콩차 중량"
  },
  {
    "id": "p5693267337",
    "storeNo": 5693267337,
    "prodNo": 5668039008,
    "name": "21가지 백숙재료 210g",
    "storeName": "국산 백숙재료 21가지 대용량 210g 4+1 삼계탕재료 오리백숙 약재",
    "cat": "백숙재료",
    "weight": "210g",
    "price": 10800,
    "listPrice": 14000,
    "img": "assets/img/p5668039008-1.jpg",
    "gallery": [
      "assets/img/p5668039008-1.jpg"
    ],
    "badge": "",
    "tagline": "닭 한 마리와 한 팩이면 완성되는 보양 한 상",
    "desc": "약재를 한 팩에 담아 씻어서 냄비에 넣기만 하면 됩니다. 닭·오리백숙, 삼계탕에 쓰기 좋습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p5668039008-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p5381742082",
    "storeNo": 5381742082,
    "prodNo": 5359909248,
    "name": "유근피 300g",
    "storeName": "국산 유근피 300g 느릅나무껍질차 유근피차 원물",
    "cat": "약재차",
    "weight": "300g",
    "price": 14900,
    "listPrice": null,
    "img": "assets/img/p5359909248-1.png",
    "gallery": [
      "assets/img/p5359909248-1.png"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p5359909248-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [
      {
        "id": "p5381742082",
        "label": "300g",
        "price": 14900,
        "meta": "14,900원",
        "soldOut": false
      },
      {
        "id": "p501606310",
        "label": "500g",
        "price": 22800,
        "meta": "22,800원",
        "soldOut": false
      }
    ],
    "groupName": "유근피 중량"
  },
  {
    "id": "p5267135640",
    "storeNo": 5267135640,
    "prodNo": 5246551105,
    "name": "헛개나무 300g",
    "storeName": "헛개나무 국내산 300g",
    "cat": "약재차",
    "weight": "300g",
    "price": 3300,
    "listPrice": 3500,
    "img": "assets/img/p5246551105-1.jpg",
    "gallery": [
      "assets/img/p5246551105-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국내산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p5246551105-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "ssanghwa80",
    "storeNo": 5175487881,
    "prodNo": 5155923019,
    "name": "수제 쌍화차 재료 80g",
    "storeName": "국산 수제 쌍화차 재료 세트 80g 직접 끓이는 원물 쌍화차약재 10가지 구성",
    "cat": "쌍화차재료",
    "weight": "80g",
    "price": 5900,
    "listPrice": 6000,
    "img": "assets/detail/crop-ssanghwa.jpg",
    "gallery": [
      "assets/detail/crop-ssanghwa.jpg",
      "assets/img/p5155923019-1.png"
    ],
    "badge": "",
    "tagline": "집에서 끓이는 진한 쌍화차 한 팩",
    "desc": "계피를 제외한 약재를 국내산으로 준비한 10가지 구성입니다. 한 팩을 물에 넣고 끓이면 됩니다.",
    "origin": "국산(계피 제외)",
    "keep": "서늘한 곳에 보관하고, 개봉 후에는 밀봉해 냉장 보관",
    "detail": [
      "assets/detail/crop-ssanghwa.jpg",
      "assets/detail/ss-02.jpg",
      "assets/detail/ss-03.jpg"
    ],
    "soldOut": false,
    "storeCat": "쌍화차",
    "options": [
      {
        "id": "ssanghwa80",
        "label": "80g",
        "price": 5900,
        "meta": "5,900원",
        "soldOut": false
      },
      {
        "id": "ssanghwa150",
        "label": "150g",
        "price": 9900,
        "meta": "9,900원",
        "soldOut": false
      },
      {
        "id": "p12757012837",
        "label": "1,100g",
        "price": 38900,
        "meta": "38,900원",
        "soldOut": false
      },
      {
        "id": "p7731941273",
        "label": "4팩",
        "price": 36900,
        "meta": "36,900원",
        "soldOut": false
      }
    ],
    "groupName": "쌍화차 재료 중량"
  },
  {
    "id": "p4811894939",
    "storeNo": 4811894939,
    "prodNo": 4798178312,
    "name": "작두콩차·맥문동·둥굴레 세트",
    "storeName": "매일 끓여 마시기 좋은 작두콩차 세트",
    "cat": "세트·선물",
    "weight": "3종 600g",
    "price": 48000,
    "listPrice": 49000,
    "img": "assets/img/p4798178312-1.jpg",
    "gallery": [
      "assets/img/p4798178312-1.jpg"
    ],
    "badge": "",
    "tagline": "한 번에 골라 담는 청운나래 구성",
    "desc": "청운나래의 차를 골라 담은 구성입니다. 선물용으로도 좋습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p4798178312-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "작두콩차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p4715782776",
    "storeNo": 4715782776,
    "prodNo": 4703629882,
    "name": "건칡 200g",
    "storeName": "건칡 국내산 칡뿌리 각갈근 깍뚝썰기 200g",
    "cat": "약재차",
    "weight": "200g",
    "price": 5000,
    "listPrice": null,
    "img": "assets/img/p4703629882-1.jpg",
    "gallery": [
      "assets/img/p4703629882-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(강원·봉화·영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p4703629882-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p4707682687",
    "storeNo": 4707682687,
    "prodNo": 4695669629,
    "name": "볶은 우엉차 200g×2",
    "storeName": "국내산 볶은 우엉차 200g + 200g",
    "cat": "약재차",
    "weight": "200g × 2",
    "price": 15700,
    "listPrice": 16000,
    "img": "assets/img/p4695669629-1.jpg",
    "gallery": [
      "assets/img/p4695669629-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주·안동)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p4695669629-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "bori",
    "storeNo": 4612732965,
    "prodNo": 4602238200,
    "name": "볶은 보리차 1kg",
    "storeName": "국산 볶은보리차 1kg 압력으로 쪄서 볶은 구수한 보리차 대용량 물대용차",
    "cat": "곡물차",
    "weight": "1kg",
    "price": 7900,
    "listPrice": 8500,
    "img": "assets/img/bori.png",
    "gallery": [
      "assets/img/bori.png",
      "assets/detail/crop-bori.jpg",
      "assets/img/p4602238200-1.png"
    ],
    "badge": "",
    "tagline": "오늘 아침 볶은 보리의 향기",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/detail/crop-bori.jpg",
      "assets/detail/page-03.jpg",
      "assets/detail/page-07.jpg"
    ],
    "soldOut": false,
    "storeCat": "보리차",
    "options": [
      {
        "id": "p5371171936",
        "label": "500g",
        "price": 4300,
        "meta": "4,300원",
        "soldOut": false
      },
      {
        "id": "bori",
        "label": "1kg",
        "price": 7900,
        "meta": "7,900원",
        "soldOut": false
      },
      {
        "id": "p13328799398",
        "label": "1kg × 2",
        "price": 15900,
        "meta": "15,900원",
        "soldOut": false
      }
    ],
    "groupName": "보리차 중량"
  },
  {
    "id": "p4565189646",
    "storeNo": 4565189646,
    "prodNo": 4555265804,
    "name": "천궁 200g",
    "storeName": "천궁 200g 국내산 쌍화차재료 사온차재료 백작약 숙지황",
    "cat": "약재차",
    "weight": "200g",
    "price": 7900,
    "listPrice": 9000,
    "img": "assets/img/p4555265804-1.jpg",
    "gallery": [
      "assets/img/p4555265804-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p4555265804-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p4564559565",
    "storeNo": 4564559565,
    "prodNo": 4554640298,
    "name": "백작약 300g",
    "storeName": "백작약 300g 국내산 쌍화차재료 사온차재료 천궁 숙지황",
    "cat": "약재차",
    "weight": "300g",
    "price": 6900,
    "listPrice": null,
    "img": "assets/img/p4554640298-1.jpg",
    "gallery": [
      "assets/img/p4554640298-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 의성)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p4554640298-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p4562357270",
    "storeNo": 4562357270,
    "prodNo": 4552465978,
    "name": "숙지황(9증9포) 150g",
    "storeName": "국산 구증 구포 숙지황 150g 숙지황건조 쌍화차 재료 먹는방법",
    "cat": "약재차",
    "weight": "150g",
    "price": 9900,
    "listPrice": 10000,
    "img": "assets/img/p4552465978-1.jpg",
    "gallery": [
      "assets/img/p4552465978-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p4552465978-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p4441789483",
    "storeNo": 4441789483,
    "prodNo": 4433061256,
    "name": "명품 삼계탕 재료 11종",
    "storeName": "명품 삼계탕 재료 4+1 국산 한약재11종 오리백숙 닭 백숙 재료 수육삶는 방법",
    "cat": "백숙재료",
    "weight": "1세트",
    "price": 29900,
    "listPrice": null,
    "img": "assets/img/p4433061256-1.jpg",
    "gallery": [
      "assets/img/p4433061256-1.jpg"
    ],
    "badge": "",
    "tagline": "닭 한 마리와 한 팩이면 완성되는 보양 한 상",
    "desc": "약재를 한 팩에 담아 씻어서 냄비에 넣기만 하면 됩니다. 닭·오리백숙, 삼계탕에 쓰기 좋습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p4433061256-1.jpg"
    ],
    "soldOut": true,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p4171642384",
    "storeNo": 4171642384,
    "prodNo": 4164043554,
    "name": "환절기 구성 800g",
    "storeName": "청운나래 국산 작두콩차 유근피 맥문동 둥굴레 환절기 구성 800g",
    "cat": "세트·선물",
    "weight": "800g",
    "price": 60900,
    "listPrice": 62000,
    "img": "assets/img/p4164043554-1.jpg",
    "gallery": [
      "assets/img/p4164043554-1.jpg"
    ],
    "badge": "",
    "tagline": "한 번에 골라 담는 청운나래 구성",
    "desc": "청운나래의 차를 골라 담은 구성입니다. 선물용으로도 좋습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p4164043554-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p3908329654",
    "storeNo": 3908329654,
    "prodNo": 3901497640,
    "name": "진오가피 150g",
    "storeName": "진오가피 오가피껍 국산 150g",
    "cat": "약재차",
    "weight": "150g",
    "price": 9000,
    "listPrice": null,
    "img": "assets/img/p3901497640-1.jpg",
    "gallery": [
      "assets/img/p3901497640-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p3901497640-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p3871432500",
    "storeNo": 3871432500,
    "prodNo": 3864722612,
    "name": "참나무 겨우살이 150g",
    "storeName": "참나무 겨우살이 150g 경북영주 자연산",
    "cat": "약재차",
    "weight": "150g",
    "price": 6500,
    "listPrice": null,
    "img": "assets/img/p3864722612-1.jpg",
    "gallery": [
      "assets/img/p3864722612-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p3864722612-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p3871196682",
    "storeNo": 3871196682,
    "prodNo": 3864487345,
    "name": "감초 100g",
    "storeName": "감초/최상품/국산100g",
    "cat": "약재차",
    "weight": "100g",
    "price": 7000,
    "listPrice": null,
    "img": "assets/img/p3864487345-1.jpg",
    "gallery": [
      "assets/img/p3864487345-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p3864487345-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p3791862432",
    "storeNo": 3791862432,
    "prodNo": 3785393085,
    "name": "오가목 300g",
    "storeName": "오가목 300g 오가피 가지 국산",
    "cat": "약재차",
    "weight": "300g",
    "price": 3900,
    "listPrice": 5000,
    "img": "assets/img/p3785393085-1.jpg",
    "gallery": [
      "assets/img/p3785393085-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p3785393085-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "maekmundong",
    "storeNo": 3776221294,
    "prodNo": 3769792700,
    "name": "볶은 맥문동차 200g",
    "storeName": "구수한 볶은 맥문동차 밀양산 200g",
    "cat": "약재차",
    "weight": "200g",
    "price": 33900,
    "listPrice": null,
    "img": "assets/detail/crop-maekmundong.jpg",
    "gallery": [
      "assets/detail/crop-maekmundong.jpg",
      "assets/detail/page-04.jpg",
      "assets/img/p3769792700-1.png"
    ],
    "badge": "",
    "tagline": "어디서도 쉽게 만나기 어려운 한 잔",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "경남 밀양",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/detail/crop-maekmundong.jpg",
      "assets/detail/page-04.jpg",
      "assets/detail/page-07.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p3139908973",
    "storeNo": 3139908973,
    "prodNo": 3135249218,
    "name": "건오미자 200g",
    "storeName": "건오미자 200g",
    "cat": "약재차",
    "weight": "200g",
    "price": 16800,
    "listPrice": 17000,
    "img": "assets/img/p3135249218-1.jpg",
    "gallery": [
      "assets/img/p3135249218-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "상품 상세 참고",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p3135249218-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "오미자(추정)",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p3082185516",
    "storeNo": 3082185516,
    "prodNo": 3077644957,
    "name": "환절기 세트 1kg",
    "storeName": "작두콩차 맥문동차 유근피 둥굴레 환절기셋트1kg 국산약재100%",
    "cat": "세트·선물",
    "weight": "1kg",
    "price": 63900,
    "listPrice": 65000,
    "img": "assets/img/p3077644957-1.jpg",
    "gallery": [
      "assets/img/p3077644957-1.jpg"
    ],
    "badge": "",
    "tagline": "한 번에 골라 담는 청운나래 구성",
    "desc": "청운나래의 차를 골라 담은 구성입니다. 선물용으로도 좋습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p3077644957-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "jakdukong",
    "storeNo": 3001017962,
    "prodNo": 2996669217,
    "name": "볶은 작두콩차 200g",
    "storeName": "국산 볶은 작두콩차 작두콩 물대용차 청운나래 200g, 1개",
    "cat": "곡물차",
    "weight": "200g",
    "price": 8900,
    "listPrice": 9000,
    "img": "assets/img/jakdukong.png",
    "gallery": [
      "assets/img/jakdukong.png",
      "assets/detail/crop-jakdukong.jpg",
      "assets/img/p2996669217-1.png"
    ],
    "badge": "",
    "tagline": "보리차처럼 부담 없이 마시는 물대용차",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산(경북 봉화)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/detail/crop-jakdukong.jpg",
      "assets/detail/page-04.jpg",
      "assets/detail/page-07.jpg"
    ],
    "soldOut": false,
    "storeCat": "작두콩차",
    "options": [
      {
        "id": "p5764728741",
        "label": "100g",
        "price": 4900,
        "meta": "4,900원",
        "soldOut": false
      },
      {
        "id": "jakdukong",
        "label": "200g",
        "price": 8900,
        "meta": "8,900원",
        "soldOut": false
      },
      {
        "id": "p12254363280",
        "label": "500g × 2",
        "price": 42000,
        "meta": "42,000원",
        "soldOut": false
      }
    ],
    "groupName": "작두콩차 중량"
  },
  {
    "id": "p2973479128",
    "storeNo": 2973479128,
    "prodNo": 2969204146,
    "name": "볶은 두충 300g",
    "storeName": "볶은두충 두충껍질 경북영주 300g",
    "cat": "약재차",
    "weight": "300g",
    "price": 5500,
    "listPrice": 6000,
    "img": "assets/img/p2969204146-1.png",
    "gallery": [
      "assets/img/p2969204146-1.png"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p2969204146-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p2973399528",
    "storeNo": 2973399528,
    "prodNo": 2969124904,
    "name": "쇠무릎(우슬) 300g",
    "storeName": "청운나래 국산 쇠무릎 건우슬 300g 경북영주 저온건조",
    "cat": "약재차",
    "weight": "300g",
    "price": 11900,
    "listPrice": 13000,
    "img": "assets/img/p2969124904-1.png",
    "gallery": [
      "assets/img/p2969124904-1.png"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p2969124904-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p2921280814",
    "storeNo": 2921280814,
    "prodNo": 2917165828,
    "name": "볶은 더덕차 100g·200g",
    "storeName": "볶은 더덕차 사삼차 3년근 국산 100g 200g",
    "cat": "약재차",
    "weight": "100g / 200g",
    "price": 7900,
    "listPrice": 8500,
    "img": "assets/img/p2917165828-1.png",
    "gallery": [
      "assets/img/p2917165828-1.png"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p2917165828-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p2790300612",
    "storeNo": 2790300612,
    "prodNo": 2786574814,
    "name": "백출(삽주뿌리) 300g",
    "storeName": "삽주뿌리 백출 100%국산 300g",
    "cat": "약재차",
    "weight": "300g",
    "price": 17400,
    "listPrice": null,
    "img": "assets/img/p2786574814-1.jpg",
    "gallery": [
      "assets/img/p2786574814-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p2786574814-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p2764330192",
    "storeNo": 2764330192,
    "prodNo": 2760693461,
    "name": "피황기 100g",
    "storeName": "피황기 100g 백숙재료 경북영주",
    "cat": "백숙재료",
    "weight": "100g",
    "price": 5800,
    "listPrice": 6000,
    "img": "assets/img/p2760693461-1.jpg",
    "gallery": [
      "assets/img/p2760693461-1.jpg"
    ],
    "badge": "",
    "tagline": "닭 한 마리와 한 팩이면 완성되는 보양 한 상",
    "desc": "약재를 한 팩에 담아 씻어서 냄비에 넣기만 하면 됩니다. 닭·오리백숙, 삼계탕에 쓰기 좋습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p2760693461-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "황기",
    "options": [],
    "groupName": ""
  },
  {
    "id": "chalog",
    "storeNo": 2705556495,
    "prodNo": 2702109724,
    "name": "찰옥수수차 1kg",
    "storeName": "국산 찰옥수수차 1kg 압력으로 쪄 볶은 구수한 옥수수차",
    "cat": "곡물차",
    "weight": "1kg",
    "price": 8900,
    "listPrice": 10000,
    "img": "assets/detail/crop-chalog.jpg",
    "gallery": [
      "assets/detail/crop-chalog.jpg",
      "assets/img/chalog.png",
      "assets/img/p2702109724-1.png"
    ],
    "badge": "",
    "tagline": "매일 마셔도 질리지 않는 구수함",
    "desc": "국산 원물을 여러 번 씻어 속까지 익히는 방식으로 볶았습니다. 물을 붓기만 해도 구수하게 우러납니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/detail/crop-chalog.jpg",
      "assets/detail/page-02.jpg",
      "assets/detail/page-07.jpg"
    ],
    "soldOut": false,
    "storeCat": "옥수수차",
    "options": [
      {
        "id": "p6289608954",
        "label": "500g",
        "price": 4900,
        "meta": "4,900원",
        "soldOut": false
      },
      {
        "id": "chalog",
        "label": "1kg",
        "price": 8900,
        "meta": "8,900원",
        "soldOut": false
      },
      {
        "id": "p13327814324",
        "label": "2kg",
        "price": 16800,
        "meta": "16,800원",
        "soldOut": false
      }
    ],
    "groupName": "찰옥수수차 중량"
  },
  {
    "id": "p637905755",
    "storeNo": 637905755,
    "prodNo": 637905755,
    "name": "볶은 상지차(뽕나무) 300g",
    "storeName": "갓볶아 구수한 상지차 뽕나무차 300g",
    "cat": "약재차",
    "weight": "300g",
    "price": 3500,
    "listPrice": 4000,
    "img": "assets/img/p637905755-1.png",
    "gallery": [
      "assets/img/p637905755-1.png"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p637905755-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타차",
    "options": [],
    "groupName": ""
  },
  {
    "id": "p501606310",
    "storeNo": 501606310,
    "prodNo": 501606310,
    "name": "유근피 500g",
    "storeName": "청운나래 국산 유근피 500g 느릅나무 뿌리껍질 원물",
    "cat": "약재차",
    "weight": "500g",
    "price": 22800,
    "listPrice": null,
    "img": "assets/img/p501606310-1.png",
    "gallery": [
      "assets/img/p501606310-1.png"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p501606310-1.png"
    ],
    "soldOut": false,
    "storeCat": "기타한방재료",
    "options": [
      {
        "id": "p5381742082",
        "label": "300g",
        "price": 14900,
        "meta": "14,900원",
        "soldOut": false
      },
      {
        "id": "p501606310",
        "label": "500g",
        "price": 22800,
        "meta": "22,800원",
        "soldOut": false
      }
    ],
    "groupName": "유근피 중량"
  },
  {
    "id": "p392922159",
    "storeNo": 392922159,
    "prodNo": 392922159,
    "name": "황기차(피황기) 200g",
    "storeName": "황기차 국산 피황기 200g 슬라이스 절편 황기차용 껍질째 세척",
    "cat": "약재차",
    "weight": "200g",
    "price": 9900,
    "listPrice": 11000,
    "img": "assets/img/p392922159-1.jpg",
    "gallery": [
      "assets/img/p392922159-1.jpg"
    ],
    "badge": "",
    "tagline": "국산 약재를 깨끗이 씻어 직접 볶았습니다",
    "desc": "대를 이어 약재를 다뤄온 경험으로 원물을 골라 직접 볶고 말렸습니다. 차로 끓여 드시기 좋게 준비했습니다.",
    "origin": "국산(경북 영주)",
    "keep": "직사광선을 피해 서늘하고 건조한 곳에 밀봉 보관",
    "detail": [
      "assets/img/p392922159-1.jpg"
    ],
    "soldOut": false,
    "storeCat": "황기",
    "options": [],
    "groupName": ""
  }
];

  var CATS = ["전체", "곡물차", "약재차", "쌍화차재료", "백숙재료", "고명·부재료", "세트·선물"];
  var FEATURED_IDS = ["dunggulle", "jakdukong", "bori", "chalog", "maekmundong", "p13353871560", "ssanghwa150", "ssanghwa80", "baeksuk", "p5693267337", "p13470488411", "p13693186347"];

  /* ---------------------------------------------------------------
     유틸
     --------------------------------------------------------------- */
  function won(n) { return Number(n).toLocaleString('ko-KR') + '원'; }
  function byId(id) {
    for (var i = 0; i < PRODUCTS.length; i++) if (PRODUCTS[i].id === id) return PRODUCTS[i];
    return null;
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function catCount(cat) {
    if (cat === '전체') return PRODUCTS.length;
    return PRODUCTS.filter(function (p) { return p.cat === cat; }).length;
  }

  /* ---------------------------------------------------------------
     장바구니 저장 (localStorage → 불가하면 메모리)
     --------------------------------------------------------------- */
  var KEY = 'cheongunnarae_cart_v1';
  var memoryCart = null;
  var storageOK = true;

  function readCart() {
    try {
      var raw = window.localStorage.getItem(KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      storageOK = false;
      return memoryCart || [];
    }
  }
  function writeCart(items) {
    memoryCart = items;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(items));
    } catch (e) {
      storageOK = false;
    }
    paintCartCount();
  }
  function addToCart(id, qty) {
    var items = readCart();
    var found = null;
    for (var i = 0; i < items.length; i++) if (items[i].id === id) found = items[i];
    if (found) found.qty += qty;
    else items.push({ id: id, qty: qty });
    writeCart(items);
  }
  function setQty(id, qty) {
    var items = readCart();
    for (var i = 0; i < items.length; i++) {
      if (items[i].id === id) items[i].qty = qty;
    }
    writeCart(items.filter(function (it) { return it.qty > 0; }));
  }
  function removeItem(id) {
    writeCart(readCart().filter(function (it) { return it.id !== id; }));
  }
  function cartCount() {
    return readCart().reduce(function (s, it) { return s + it.qty; }, 0);
  }

  function cartLines() {
    return readCart().map(function (it) {
      var p = byId(it.id);
      return p ? { product: p, qty: it.qty, line: p.price * it.qty } : null;
    }).filter(Boolean);
  }
  function totals() {
    var lines = cartLines();
    var sub = lines.reduce(function (s, l) { return s + l.line; }, 0);
    var qty = lines.reduce(function (s, l) { return s + l.qty; }, 0);
    var ship = (sub === 0 || sub >= FREE_FROM) ? 0 : SHIPPING_FEE;
    return { sub: sub, ship: ship, total: sub + ship, qty: qty };
  }

  /* ---------------------------------------------------------------
     공통 UI
     --------------------------------------------------------------- */
  function paintCartCount() {
    var n = cartCount();
    var els = document.querySelectorAll('[data-cart-count]');
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = n;
      els[i].style.display = n > 0 ? '' : 'none';
    }
  }

  function initNav() {
    var t = document.querySelector('.nav-toggle');
    var nav = document.querySelector('.nav');
    if (t && nav) {
      t.addEventListener('click', function () { nav.classList.toggle('open'); });
    }
  }

  function priceHTML(p) {
    var out = '';
    if (p.listPrice && p.listPrice > p.price) {
      out += '<span class="was">' + won(p.listPrice) + '</span>';
      out += '<span class="off">' + Math.round((1 - p.price / p.listPrice) * 100) + '%</span>';
    }
    out += '<span class="price">' + won(p.price) + '</span>';
    return out;
  }

  function cardHTML(p) {
    var optNote = (p.options && p.options.length > 1)
      ? '<span class="opt-note">중량 ' + p.options.length + '가지</span>' : '';
    return '' +
      '<a class="card' + (p.soldOut ? ' is-soldout' : '') + '" href="product.html?id=' + p.id + '">' +
      '  <div class="card-thumb">' +
      (p.badge ? '<span class="badge">' + esc(p.badge) + '</span>' : '') +
      (p.soldOut ? '<span class="badge badge-sold">품절</span>' : '') +
      '    <img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy">' +
      '  </div>' +
      '  <div class="card-body">' +
      '    <span class="cat">' + esc(p.cat) + '</span>' +
      '    <h3>' + esc(p.name) + '</h3>' +
      '    <p class="desc">' + esc(p.tagline) + '</p>' +
      '    <div class="price-row">' + priceHTML(p) + '<small>' + esc(p.weight) + '</small></div>' +
      '    ' + optNote +
      '  </div>' +
      '</a>';
  }

  /* ---------------------------------------------------------------
     index.html — 대표 상품 12종만
     --------------------------------------------------------------- */
  function initIndex() {
    var grid = document.getElementById('featured');
    if (!grid) return;
    var list = FEATURED_IDS.map(byId).filter(Boolean);
    grid.innerHTML = list.map(cardHTML).join('');
    var total = document.getElementById('total-count');
    if (total) total.textContent = PRODUCTS.length;
  }

  /* ---------------------------------------------------------------
     products.html — 전체 상품 + 카테고리 필터
     --------------------------------------------------------------- */
  function initProducts() {
    var grid = document.getElementById('all-products');
    var bar = document.getElementById('filters');
    if (!grid || !bar) return;

    var lead = document.getElementById('products-lead');
    if (lead) lead.textContent = '매일 마시는 물대용차부터 보양 재료까지, 청운나래가 정성껏 준비한 '
      + PRODUCTS.length + '가지입니다.';

    function paint(cat) {
      var list = cat === '전체' ? PRODUCTS : PRODUCTS.filter(function (p) { return p.cat === cat; });
      grid.innerHTML = list.map(cardHTML).join('');
      var btns = bar.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        btns[i].className = btns[i].getAttribute('data-cat') === cat ? 'on' : '';
      }
      var now = document.getElementById('filter-count');
      if (now) now.textContent = list.length;
    }
    bar.innerHTML = CATS.map(function (c) {
      return '<button type="button" data-cat="' + c + '">' + c + ' <em>' + catCount(c) + '</em></button>';
    }).join('');
    bar.addEventListener('click', function (e) {
      var b = e.target.closest ? e.target.closest('button') : null;
      if (b) paint(b.getAttribute('data-cat'));
    });
    paint('전체');
  }

  /* ---------------------------------------------------------------
     product.html — 상세 (중량 옵션 선택)
     --------------------------------------------------------------- */
  function initProduct() {
    var root = document.getElementById('product-detail');
    if (!root) return;
    var id = (new URLSearchParams(window.location.search)).get('id');
    var p = byId(id) || PRODUCTS[0];

    document.title = p.name + ' — 청운나래';
    var crumb = document.getElementById('crumb-name');
    if (crumb) crumb.textContent = p.name;

    var qty = 1;
    var current = p;

    var optBlock = '';
    if (p.options && p.options.length > 1) {
      optBlock = '' +
        '<div class="opt-row opt-row-block">' +
        '  <span class="opt-label">' + esc(p.groupName || '옵션') + ' <em>필수</em></span>' +
        '  <div class="opt-list" id="opt-list">' +
             p.options.map(function (o) {
               return '<label class="opt-item' + (o.soldOut ? ' is-soldout' : '') + '">' +
                 '<input type="radio" name="weight-opt" value="' + o.id + '"' +
                 (o.id === p.id ? ' checked' : '') + (o.soldOut ? ' disabled' : '') + '>' +
                 '<span class="ol">' + esc(o.label) + '</span>' +
                 '<span class="op">' + (o.soldOut ? '품절' : won(o.price)) + '</span>' +
                 '</label>';
             }).join('') +
        '  </div>' +
        '</div>';
    }

    root.innerHTML = '' +
      '<div class="pd">' +
      '  <div>' +
      '    <div class="pd-media"><img id="pd-main" src="' + p.gallery[0] + '" alt="' + esc(p.name) + '"></div>' +
      '    <div class="pd-thumbs" id="pd-thumbs">' +
             p.gallery.map(function (g, i) {
               return '<img src="' + g + '" alt="" data-src="' + g + '" class="' + (i === 0 ? 'on' : '') + '" loading="lazy">';
             }).join('') +
      '    </div>' +
      '  </div>' +
      '  <div class="pd-info">' +
      '    <span class="cat">' + esc(p.cat) + '</span>' +
      '    <h1 id="pd-name">' + esc(p.name) + '</h1>' +
      '    <p class="sub">' + esc(p.tagline) + '</p>' +
      '    <div class="pd-price" id="pd-price-box">' + priceHTML(p) + '<span class="unit" id="pd-unit">/ ' + esc(p.weight) + '</span></div>' +
           optBlock +
      '    <p class="pd-desc">' + esc(p.desc) + '</p>' +
      '    <div class="opt-row">' +
      '      <span class="opt-label">수량</span>' +
      '      <div class="qty">' +
      '        <button type="button" id="q-minus" aria-label="수량 줄이기">−</button>' +
      '        <input id="q-val" type="text" value="1" inputmode="numeric" aria-label="수량">' +
      '        <button type="button" id="q-plus" aria-label="수량 늘리기">+</button>' +
      '      </div>' +
      '    </div>' +
      '    <div class="pd-actions">' +
      '      <button class="btn btn-ghost" id="btn-cart" type="button">장바구니 담기</button>' +
      '      <button class="btn btn-primary" id="btn-buy" type="button">바로 주문하기</button>' +
      '    </div>' +
      (p.soldOut ? '<p class="soldout-note">지금은 품절된 상품입니다. 재입고 전까지 주문할 수 없습니다.</p>' : '') +
      '    <dl class="pd-meta">' +
      '      <div><span class="k">원산지</span><span>' + esc(p.origin) + '</span></div>' +
      '      <div><span class="k">중량</span><span id="pd-weight">' + esc(p.weight) + '</span></div>' +
      '      <div><span class="k">보관 방법</span><span>' + esc(p.keep) + '</span></div>' +
      '      <div><span class="k">배송비</span><span>3,000원 · 35,000원 이상 구매 시 무료</span></div>' +
      '    </dl>' +
      '    <p class="ship-note">평일 오전 주문 건은 당일 로스팅 후 순차 발송됩니다. 제품 사진은 실제와 색상이 다를 수 있습니다.</p>' +
      '  </div>' +
      '</div>' +
      '<div class="detail-block">' +
      '  <h2>상세 정보</h2>' +
      '  <div class="detail-imgs">' +
           p.detail.map(function (d) { return '<img src="' + d + '" alt="' + esc(p.name) + ' 상세 이미지" loading="lazy">'; }).join('') +
      '  </div>' +
      '</div>' +
      '<div class="detail-block">' +
      '  <h2>상품 정보</h2>' +
      '  <div class="facts">' +
      '    <div><span class="k">제품명</span><span id="fact-name">' + esc(p.name) + '</span></div>' +
      '    <div><span class="k">스토어 상품명</span><span>' + esc(p.storeName) + '</span></div>' +
      '    <div><span class="k">상품번호</span><span>' + p.storeNo + '</span></div>' +
      '    <div><span class="k">식품 유형</span><span>침출차 · 농산물 가공품</span></div>' +
      '    <div><span class="k">원산지</span><span id="fact-origin">' + esc(p.origin) + '</span></div>' +
      '    <div><span class="k">보관 방법</span><span>' + esc(p.keep) + '</span></div>' +
      '    <div><span class="k">제조 · 판매</span><span>청운농장 (대표 임종윤) · 사업자등록번호 476-46-00850</span></div>' +
      '    <div><span class="k">반품 · 교환</span><span>수령 후 7일 이내 문의 (개봉한 식품은 반품 제한)</span></div>' +
      '  </div>' +
      '</div>';

    var main = document.getElementById('pd-main');
    var thumbs = document.getElementById('pd-thumbs');
    if (thumbs) {
      thumbs.addEventListener('click', function (e) {
        var t = e.target;
        if (t.tagName !== 'IMG') return;
        main.src = t.getAttribute('data-src');
        var all = thumbs.querySelectorAll('img');
        for (var i = 0; i < all.length; i++) all[i].className = '';
        t.className = 'on';
      });
    }

    /* 중량 옵션 → 가격 변경 */
    var priceBox = document.getElementById('pd-price-box');
    var unitEl = document.getElementById('pd-unit');
    var weightEl = document.getElementById('pd-weight');
    var nameEl = document.getElementById('pd-name');
    var factName = document.getElementById('fact-name');
    var factOrigin = document.getElementById('fact-origin');
    var optList = document.getElementById('opt-list');

    function selectOption(optId) {
      var next = byId(optId);
      if (!next) return;
      current = next;
      priceBox.innerHTML = priceHTML(current) + '<span class="unit" id="pd-unit">/ ' + esc(current.weight) + '</span>';
      if (weightEl) weightEl.textContent = current.weight;
      if (unitEl) unitEl.textContent = '/ ' + current.weight;
      if (nameEl) nameEl.textContent = current.name;
      if (factName) factName.textContent = current.name;
      if (factOrigin) factOrigin.textContent = current.origin;
      var btns = document.querySelectorAll('#btn-cart, #btn-buy');
      for (var i = 0; i < btns.length; i++) btns[i].disabled = !!current.soldOut;
      document.title = current.name + ' — 청운나래';
      var crumbEl = document.getElementById('crumb-name');
      if (crumbEl) crumbEl.textContent = current.name;
    }
    if (optList) {
      optList.addEventListener('change', function (e) {
        if (e.target && e.target.name === 'weight-opt') selectOption(e.target.value);
      });
      selectOption(p.id);
    }

    var qv = document.getElementById('q-val');
    function setQ(n) {
      qty = Math.max(1, Math.min(99, n || 1));
      qv.value = qty;
    }
    document.getElementById('q-minus').addEventListener('click', function () { setQ(qty - 1); });
    document.getElementById('q-plus').addEventListener('click', function () { setQ(qty + 1); });
    qv.addEventListener('change', function () { setQ(parseInt(qv.value, 10)); });

    function toast(msg) {
      var el = document.createElement('div');
      el.textContent = msg;
      el.className = 'toast';
      document.body.appendChild(el);
      setTimeout(function () { el.style.opacity = '0'; el.style.transition = 'opacity .35s'; }, 1700);
      setTimeout(function () { el.remove(); }, 2100);
    }

    var btnCart = document.getElementById('btn-cart');
    var btnBuy = document.getElementById('btn-buy');
    if (p.soldOut) { btnCart.disabled = true; btnBuy.disabled = true; }

    btnCart.addEventListener('click', function () {
      if (current.soldOut) return;
      addToCart(current.id, qty);
      toast('장바구니에 담았습니다. (' + current.name + ' ' + qty + '개)');
    });
    btnBuy.addEventListener('click', function () {
      if (current.soldOut) return;
      addToCart(current.id, qty);
      window.location.href = 'order.html';
    });
  }

  /* ---------------------------------------------------------------
     cart.html
     --------------------------------------------------------------- */
  function initCart() {
    var box = document.getElementById('cart-body');
    if (!box) return;

    function paint() {
      var lines = cartLines();
      if (!lines.length) {
        box.innerHTML = '' +
          '<div class="empty">' +
          '  <h2>장바구니가 비어 있습니다</h2>' +
          '  <p>지금 정성껏 볶아 둔 차를 골라 보세요.</p>' +
          '  <a class="btn btn-primary" href="products.html">전체 상품 보기</a>' +
          '</div>';
        return;
      }
      var t = totals();
      var rows = lines.map(function (l) {
        var p = l.product;
        return '' +
          '<div class="cart-item">' +
          '  <div class="thumb"><img src="' + p.img + '" alt="' + esc(p.name) + '" loading="lazy"></div>' +
          '  <div>' +
          '    <h3>' + esc(p.name) + '</h3>' +
          '    <p class="meta">' + esc(p.weight) + ' · ' + won(p.price) + '</p>' +
          '    <div class="ctrl-row">' +
          '      <div class="qty sm">' +
          '        <button type="button" data-act="minus" data-id="' + p.id + '" aria-label="수량 줄이기">−</button>' +
          '        <input type="text" value="' + l.qty + '" data-id="' + p.id + '" inputmode="numeric" aria-label="수량">' +
          '        <button type="button" data-act="plus" data-id="' + p.id + '" aria-label="수량 늘리기">+</button>' +
          '      </div>' +
          '      <button class="link-quiet" type="button" data-act="remove" data-id="' + p.id + '">삭제</button>' +
          '    </div>' +
          '  </div>' +
          '  <div class="line-total">' + won(l.line) + '</div>' +
          '</div>';
      }).join('');

      var remain = FREE_FROM - t.sub;
      var hint = (remain > 0 && t.ship > 0)
        ? '<div class="ship-hint">' + won(remain) + ' 더 담으면 배송비 3,000원이 무료가 됩니다.</div>'
        : (t.ship === 0 ? '<div class="ship-hint">35,000원 이상 주문으로 배송비가 무료입니다.</div>' : '');

      box.innerHTML = '' +
        '<div class="cart-layout">' +
        '  <div>' +
        '    <div class="cart-list">' + rows + '</div>' +
        '    <div style="margin-top:22px;display:flex;gap:10px;flex-wrap:wrap">' +
        '      <a class="btn btn-quiet" href="products.html">계속 쇼핑하기</a>' +
        '    </div>' +
        '  </div>' +
        '  <aside class="summary">' +
        '    <h2>주문 금액</h2>' +
        '    <div class="row"><span>상품 금액 (' + t.qty + '개)</span><span>' + won(t.sub) + '</span></div>' +
        '    <div class="row"><span>배송비</span><span>' + (t.ship === 0 ? '무료' : won(t.ship)) + '</span></div>' +
        '    <div class="row total"><span>결제 예정 금액</span><strong>' + won(t.total) + '</strong></div>' +
               hint +
        '    <a class="btn btn-primary btn-lg btn-block" href="order.html">주문하기</a>' +
        '    <p class="note">35,000원 이상 구매 시 배송비 무료, 미만일 경우 3,000원이 부과됩니다.</p>' +
        '  </aside>' +
        '</div>';

      box.onclick = onCartClick;
      box.onchange = onCartChange;
    }

    function onCartClick(e) {
      var b = e.target.closest ? e.target.closest('button[data-act]') : null;
      if (!b) return;
      var id = b.getAttribute('data-id');
      var act = b.getAttribute('data-act');
      var line = cartLines().filter(function (l) { return l.product.id === id; })[0];
      if (act === 'remove') { removeItem(id); paint(); return; }
      if (!line) return;
      if (act === 'plus') setQty(id, line.qty + 1);
      if (act === 'minus') setQty(id, line.qty - 1);
      paint();
    }
    function onCartChange(e) {
      if (e.target.tagName !== 'INPUT') return;
      var id = e.target.getAttribute('data-id');
      var v = parseInt(e.target.value, 10);
      setQty(id, isNaN(v) ? 1 : v);
      paint();
    }

    paint();
  }

  /* ---------------------------------------------------------------
     order.html
     --------------------------------------------------------------- */
  function initOrder() {
    var sum = document.getElementById('order-summary');
    if (!sum) return;
    var lines = cartLines();

    if (!lines.length) {
      document.getElementById('order-main').innerHTML = '' +
        '<div class="empty">' +
        '  <h2>주문할 상품이 없습니다</h2>' +
        '  <p>장바구니에 상품을 담은 뒤 주문서로 이동해 주세요.</p>' +
        '  <a class="btn btn-primary" href="products.html">전체 상품 보기</a>' +
        '</div>';
      return;
    }

    var t = totals();
    sum.innerHTML = '' +
      '<h2>주문 상품</h2>' +
      '<div class="items">' +
         lines.map(function (l) {
           return '<div class="item">' +
             '<img src="' + l.product.img + '" alt="">' +
             '<span class="nm">' + esc(l.product.name) + '<br><span style="color:#6F675C;font-size:12px">' + esc(l.product.weight) + ' · ' + l.qty + '개</span></span>' +
             '<span>' + won(l.line) + '</span>' +
             '</div>';
         }).join('') +
      '</div>' +
      '<div class="row"><span>상품 금액</span><span>' + won(t.sub) + '</span></div>' +
      '<div class="row"><span>배송비</span><span>' + (t.ship === 0 ? '무료' : won(t.ship)) + '</span></div>' +
      '<div class="row total"><span>총 결제 금액</span><strong>' + won(t.total) + '</strong></div>' +
      '<p class="note">결제 수단 연결 전이라, 다음 단계에서 실제 결제는 이루어지지 않습니다.</p>';

    var form = document.getElementById('order-form');
    if (!form) return;

    function mark(el, bad) {
      var f = el.closest('.field');
      if (f) f.classList.toggle('has-error', bad);
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      var need = ['orderer_name', 'orderer_phone', 'receiver_name', 'receiver_phone', 'addr', 'addr_detail', 'postcode'];
      need.forEach(function (n) {
        var el = form.elements[n];
        if (!el) return;
        var bad = !el.value.trim();
        mark(el, bad);
        if (bad) ok = false;
      });
      var agreeTerms = form.elements['agree_terms'];
      var termsErr = document.getElementById('terms-error');
      if (agreeTerms && !agreeTerms.checked) { if (termsErr) termsErr.style.display = 'block'; ok = false; }
      else { if (termsErr) termsErr.style.display = 'none'; }
      var agree = form.elements['agree_privacy'];
      var agreeErr = document.getElementById('agree-error');
      if (!agree.checked) { if (agreeErr) agreeErr.style.display = 'block'; ok = false; }
      else { if (agreeErr) agreeErr.style.display = 'none'; }

      if (!ok) {
        var first = form.querySelector('.field.has-error input');
        if (first) first.focus();
        return;
      }
      try {
        window.sessionStorage.setItem('cheongunnarae_order', JSON.stringify({
          orderer: form.elements['orderer_name'].value,
          receiver: form.elements['receiver_name'].value,
          memo: form.elements['memo'] ? form.elements['memo'].value : '',
          total: totals().total,
          at: new Date().toISOString()
        }));
      } catch (err) { /* 저장 실패해도 다음 화면으로 진행 */ }
      window.location.href = 'payment.html';
    });
  }

  /* ---------------------------------------------------------------
     payment.html
     --------------------------------------------------------------- */
  function initPayment() {
    var box = document.getElementById('pay-summary');
    if (!box) return;
    var lines = cartLines();
    if (!lines.length) {
      box.innerHTML = '<p style="font-size:13px;color:#6F675C">주문 내역이 없습니다. <a href="products.html" style="text-decoration:underline">상품 보기</a></p>';
      return;
    }
    var t = totals();
    var order = null;
    try { order = JSON.parse(window.sessionStorage.getItem('cheongunnarae_order') || 'null'); } catch (e) { order = null; }

    box.innerHTML = '' +
      '<h2>주문 요약</h2>' +
      '<div class="items">' +
         lines.map(function (l) {
           return '<div class="item">' +
             '<img src="' + l.product.img + '" alt="">' +
             '<span class="nm">' + esc(l.product.name) + '<br><span style="color:#6F675C;font-size:12px">' + esc(l.product.weight) + ' · ' + l.qty + '개</span></span>' +
             '<span>' + won(l.line) + '</span></div>';
         }).join('') +
      '</div>' +
      '<div class="row"><span>상품 금액</span><span>' + won(t.sub) + '</span></div>' +
      '<div class="row"><span>배송비</span><span>' + (t.ship === 0 ? '무료' : won(t.ship)) + '</span></div>' +
      '<div class="row total"><span>결제 예정 금액</span><strong>' + won(t.total) + '</strong></div>' +
      (order && order.receiver ? '<div class="row"><span>받는 분</span><span>' + esc(order.receiver) + '</span></div>' : '');
  }

  /* ---------------------------------------------------------------
     시작
     --------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', function () {
    initNav();
    paintCartCount();
    var page = document.body.getAttribute('data-page');
    if (page === 'index') initIndex();
    if (page === 'products') initProducts();
    if (page === 'product') initProduct();
    if (page === 'cart') initCart();
    if (page === 'order') initOrder();
    if (page === 'payment') initPayment();
  });

  window.청운나래 = { PRODUCTS: PRODUCTS, storageOK: function () { return storageOK; } };
})();
