    const regions = [
      { value: "bangkok", label: "방콕 (태국)" },
      { value: "danang", label: "다낭 (베트남)" },
      { value: "bali", label: "발리 (인도네시아)" },
      { value: "singapore", label: "싱가포르" },
      { value: "kualalumpur", label: "쿠알라룸푸르 (말레이시아)" },
      { value: "hanoi", label: "하노이 (베트남)" },
      { value: "hochiminh", label: "호치민 (베트남)" },
      { value: "phuket", label: "푸켓 (태국)" },
      { value: "chiangmai", label: "치앙마이 (태국)" },
      { value: "boracay", label: "보라카이 (필리핀)" },
      { value: "cebu", label: "세부 (필리핀)" },
      { value: "manila", label: "마닐라 (필리핀)" },
      { value: "hongkong", label: "홍콩" },
      { value: "macau", label: "마카오" },
      { value: "taipei", label: "타이베이 (대만)" },
      { value: "osaka", label: "오사카 (일본)" },
      { value: "tokyo", label: "도쿄 (일본)" },
      { value: "fukuoka", label: "후쿠오카 (일본)" },
      { value: "sapporo", label: "삿포로 (일본)" },
      { value: "guam", label: "괌" },
    ];

    const regionToAirports = {
      bangkok: ["BKK", "DMK"],
      danang: ["DAD"],
      bali: ["DPS"],
      singapore: ["SIN"],
      kualalumpur: ["KUL"],
      hanoi: ["HAN"],
      hochiminh: ["SGN"],
      phuket: ["HKT"],
      chiangmai: ["CNX"],
      boracay: ["MPH"],
      cebu: ["CEB"],
      manila: ["MNL"],
      hongkong: ["HKG"],
      macau: ["MFM"],
      taipei: ["TPE"],
      osaka: ["KIX"],
      tokyo: ["NRT", "HND"],
      fukuoka: ["FUK"],
      sapporo: ["CTS"],
      guam: ["GUM"],
    };

    const airportInfo = {
      ICN: { name: "인천국제공항", city: "서울/인천", lat: 37.4602, lng: 126.4407 },
      GMP: { name: "김포공항", city: "서울", lat: 37.5583, lng: 126.7906 },
      BKK: { name: "수완나품 국제공항", city: "방콕", lat: 13.6900, lng: 100.7501 },
      DMK: { name: "돈므앙 국제공항", city: "방콕", lat: 13.9126, lng: 100.6068 },
      DAD: { name: "다낭 국제공항", city: "다낭", lat: 16.0439, lng: 108.1994 },
      DPS: { name: "응우라라이 국제공항", city: "발리", lat: -8.7482, lng: 115.1670 },
      SIN: { name: "창이 국제공항", city: "싱가포르", lat: 1.3644, lng: 103.9915 },
      KUL: { name: "쿠알라룸푸르 국제공항", city: "쿠알라룸푸르", lat: 2.7456, lng: 101.7072 },
      HAN: { name: "노이바이 국제공항", city: "하노이", lat: 21.2142, lng: 105.8042 },
      SGN: { name: "떤선녓 국제공항", city: "호치민", lat: 10.8188, lng: 106.6520 },
      HKT: { name: "푸켓 국제공항", city: "푸켓", lat: 8.1132, lng: 98.3169 },
      CNX: { name: "치앙마이 국제공항", city: "치앙마이", lat: 18.7668, lng: 98.9626 },
      MPH: { name: "카티클란 공항", city: "보라카이", lat: 11.9245, lng: 121.9540 },
      CEB: { name: "막탄 세부 국제공항", city: "세부", lat: 10.3090, lng: 123.9794 },
      MNL: { name: "니노이 아키노 국제공항", city: "마닐라", lat: 14.5086, lng: 121.0198 },
      HKG: { name: "홍콩 국제공항", city: "홍콩", lat: 22.3080, lng: 113.9185 },
      MFM: { name: "마카오 국제공항", city: "마카오", lat: 22.1496, lng: 113.5917 },
      TPE: { name: "타오위안 국제공항", city: "타이베이", lat: 25.0797, lng: 121.2342 },
      KIX: { name: "간사이 국제공항", city: "오사카", lat: 34.4347, lng: 135.2442 },
      NRT: { name: "나리타 국제공항", city: "도쿄", lat: 35.7720, lng: 140.3929 },
      HND: { name: "하네다 공항", city: "도쿄", lat: 35.5494, lng: 139.7798 },
      FUK: { name: "후쿠오카 공항", city: "후쿠오카", lat: 33.5859, lng: 130.4513 },
      CTS: { name: "신치토세 공항", city: "삿포로", lat: 42.7752, lng: 141.6923 },
      GUM: { name: "괌 국제공항", city: "괌", lat: 13.4834, lng: 144.7960 },
    };

    const flights = [
      {
        id: "F1",
        region: "bangkok",
        airline: "Korean Air",
        price: 350000,
        departureAirport: "ICN",
        arrivalAirport: "BKK",
        departureTime: "2026-04-01T09:30:00",
        arrivalTime: "2026-04-01T13:30:00",
      },
      {
        id: "F2",
        region: "bangkok",
        airline: "Asiana Airlines",
        price: 330000,
        departureAirport: "ICN",
        arrivalAirport: "BKK",
        departureTime: "2026-04-02T18:40:00",
        arrivalTime: "2026-04-02T22:30:00",
      },
      {
        id: "F3",
        region: "bangkok",
        airline: "AirAsia",
        price: 290000,
        departureAirport: "GMP",
        arrivalAirport: "DMK",
        departureTime: "2026-04-03T07:10:00",
        arrivalTime: "2026-04-03T11:10:00",
      },
      {
        id: "F4",
        region: "danang",
        airline: "Korean Air",
        price: 280000,
        departureAirport: "ICN",
        arrivalAirport: "DAD",
        departureTime: "2026-04-05T10:00:00",
        arrivalTime: "2026-04-05T12:40:00",
      },
      {
        id: "F5",
        region: "danang",
        airline: "VietJet Air",
        price: 230000,
        departureAirport: "ICN",
        arrivalAirport: "DAD",
        departureTime: "2026-04-06T20:30:00",
        arrivalTime: "2026-04-06T23:10:00",
      },
      {
        id: "F6",
        region: "bali",
        airline: "Garuda Indonesia",
        price: 520000,
        departureAirport: "ICN",
        arrivalAirport: "DPS",
        departureTime: "2026-05-01T18:50:00",
        arrivalTime: "2026-05-02T01:10:00",
      },
      {
        id: "F7",
        region: "bali",
        airline: "Korean Air",
        price: 580000,
        departureAirport: "ICN",
        arrivalAirport: "DPS",
        departureTime: "2026-05-02T10:20:00",
        arrivalTime: "2026-05-02T16:00:00",
      },
      {
        id: "F8",
        region: "singapore",
        airline: "Singapore Airlines",
        price: 490000,
        departureAirport: "ICN",
        arrivalAirport: "SIN",
        departureTime: "2026-04-10T09:00:00",
        arrivalTime: "2026-04-10T14:50:00",
      },
      {
        id: "F9",
        region: "singapore",
        airline: "Korean Air",
        price: 470000,
        departureAirport: "ICN",
        arrivalAirport: "SIN",
        departureTime: "2026-04-11T18:30:00",
        arrivalTime: "2026-04-12T00:05:00",
      },
      {
        id: "F10",
        region: "kualalumpur",
        airline: "AirAsia",
        price: 320000,
        departureAirport: "ICN",
        arrivalAirport: "KUL",
        departureTime: "2026-04-15T08:20:00",
        arrivalTime: "2026-04-15T14:40:00",
      },
      {
        id: "F11",
        region: "kualalumpur",
        airline: "Malaysia Airlines",
        price: 360000,
        departureAirport: "ICN",
        arrivalAirport: "KUL",
        departureTime: "2026-04-16T19:10:00",
        arrivalTime: "2026-04-17T01:00:00",
      },
      {
        id: "F12",
        region: "hanoi",
        airline: "Korean Air",
        price: 270000,
        departureAirport: "ICN",
        arrivalAirport: "HAN",
        departureTime: "2026-04-07T09:00:00",
        arrivalTime: "2026-04-07T12:00:00",
      },
      {
        id: "F13",
        region: "hochiminh",
        airline: "Vietnam Airlines",
        price: 260000,
        departureAirport: "ICN",
        arrivalAirport: "SGN",
        departureTime: "2026-04-08T18:20:00",
        arrivalTime: "2026-04-08T22:05:00",
      },
      {
        id: "F14",
        region: "phuket",
        airline: "Jin Air",
        price: 310000,
        departureAirport: "ICN",
        arrivalAirport: "HKT",
        departureTime: "2026-04-12T22:30:00",
        arrivalTime: "2026-04-13T02:30:00",
      },
      {
        id: "F15",
        region: "chiangmai",
        airline: "T'way Air",
        price: 290000,
        departureAirport: "ICN",
        arrivalAirport: "CNX",
        departureTime: "2026-04-18T19:40:00",
        arrivalTime: "2026-04-18T23:20:00",
      },
      {
        id: "F16",
        region: "boracay",
        airline: "Philippine Airlines",
        price: 340000,
        departureAirport: "ICN",
        arrivalAirport: "MPH",
        departureTime: "2026-04-20T08:10:00",
        arrivalTime: "2026-04-20T13:40:00",
      },
      {
        id: "F17",
        region: "cebu",
        airline: "Cebu Pacific",
        price: 280000,
        departureAirport: "ICN",
        arrivalAirport: "CEB",
        departureTime: "2026-04-21T21:10:00",
        arrivalTime: "2026-04-22T01:30:00",
      },
      {
        id: "F18",
        region: "manila",
        airline: "Philippine Airlines",
        price: 260000,
        departureAirport: "ICN",
        arrivalAirport: "MNL",
        departureTime: "2026-04-22T10:00:00",
        arrivalTime: "2026-04-22T13:20:00",
      },
      {
        id: "F19",
        region: "hongkong",
        airline: "Cathay Pacific",
        price: 320000,
        departureAirport: "ICN",
        arrivalAirport: "HKG",
        departureTime: "2026-04-25T09:30:00",
        arrivalTime: "2026-04-25T12:20:00",
      },
      {
        id: "F20",
        region: "macau",
        airline: "Air Macau",
        price: 300000,
        departureAirport: "ICN",
        arrivalAirport: "MFM",
        departureTime: "2026-04-26T13:00:00",
        arrivalTime: "2026-04-26T16:10:00",
      },
      {
        id: "F21",
        region: "taipei",
        airline: "EVA Air",
        price: 260000,
        departureAirport: "ICN",
        arrivalAirport: "TPE",
        departureTime: "2026-04-27T08:40:00",
        arrivalTime: "2026-04-27T10:50:00",
      },
      {
        id: "F22",
        region: "osaka",
        airline: "Korean Air",
        price: 240000,
        departureAirport: "GMP",
        arrivalAirport: "KIX",
        departureTime: "2026-04-28T07:20:00",
        arrivalTime: "2026-04-28T09:00:00",
      },
      {
        id: "F23",
        region: "tokyo",
        airline: "Asiana Airlines",
        price: 250000,
        departureAirport: "ICN",
        arrivalAirport: "NRT",
        departureTime: "2026-04-29T10:00:00",
        arrivalTime: "2026-04-29T12:30:00",
      },
      {
        id: "F24",
        region: "fukuoka",
        airline: "Jeju Air",
        price: 220000,
        departureAirport: "GMP",
        arrivalAirport: "FUK",
        departureTime: "2026-04-30T09:10:00",
        arrivalTime: "2026-04-30T10:40:00",
      },
      {
        id: "F25",
        region: "sapporo",
        airline: "T'way Air",
        price: 330000,
        departureAirport: "ICN",
        arrivalAirport: "CTS",
        departureTime: "2026-05-02T08:20:00",
        arrivalTime: "2026-05-02T11:30:00",
      },
      {
        id: "F26",
        region: "guam",
        airline: "Korean Air",
        price: 450000,
        departureAirport: "ICN",
        arrivalAirport: "GUM",
        departureTime: "2026-05-05T10:00:00",
        arrivalTime: "2026-05-05T14:30:00",
      },
    ];

    const hotels = [
      {
        id: "H1",
        name: "Suvarnabhumi Airport Hotel",
        airportCode: "BKK",
        rating: 9.0,
        reviewCount: 410,
        pricePerNight: 85000,
        distanceFromAirportKm: 2.5,
      },
      {
        id: "H2",
        name: "Bangkok City Resort",
        airportCode: "BKK",
        rating: 8.7,
        reviewCount: 320,
        pricePerNight: 70000,
        distanceFromAirportKm: 6.0,
      },
      {
        id: "H3",
        name: "Don Mueang Comfort Inn",
        airportCode: "DMK",
        rating: 8.5,
        reviewCount: 210,
        pricePerNight: 60000,
        distanceFromAirportKm: 1.8,
      },
      {
        id: "H4",
        name: "Danang Beach Hotel",
        airportCode: "DAD",
        rating: 9.2,
        reviewCount: 280,
        pricePerNight: 95000,
        distanceFromAirportKm: 4.0,
      },
      {
        id: "H5",
        name: "Danang Riverside Resort",
        airportCode: "DAD",
        rating: 8.9,
        reviewCount: 190,
        pricePerNight: 80000,
        distanceFromAirportKm: 3.0,
      },
      {
        id: "H6",
        name: "Bali Villa & Spa",
        airportCode: "DPS",
        rating: 9.4,
        reviewCount: 340,
        pricePerNight: 140000,
        distanceFromAirportKm: 5.5,
      },
      {
        id: "H7",
        name: "Kuta Beach Resort",
        airportCode: "DPS",
        rating: 8.8,
        reviewCount: 260,
        pricePerNight: 110000,
        distanceFromAirportKm: 3.8,
      },
      {
        id: "H8",
        name: "Singapore Changi Hotel",
        airportCode: "SIN",
        rating: 9.3,
        reviewCount: 520,
        pricePerNight: 180000,
        distanceFromAirportKm: 1.5,
      },
      {
        id: "H9",
        name: "Marina Bay View",
        airportCode: "SIN",
        rating: 9.1,
        reviewCount: 410,
        pricePerNight: 230000,
        distanceFromAirportKm: 7.0,
      },
      {
        id: "H10",
        name: "KL Airport Hotel",
        airportCode: "KUL",
        rating: 8.9,
        reviewCount: 300,
        pricePerNight: 90000,
        distanceFromAirportKm: 2.0,
      },
      {
        id: "H11",
        name: "KL City Boutique",
        airportCode: "KUL",
        rating: 8.6,
        reviewCount: 260,
        pricePerNight: 75000,
        distanceFromAirportKm: 8.0,
      },
      {
        id: "H12",
        name: "Hanoi Old Quarter Hotel",
        airportCode: "HAN",
        rating: 9.1,
        reviewCount: 330,
        pricePerNight: 80000,
        distanceFromAirportKm: 5.0,
      },
      {
        id: "H13",
        name: "Hanoi Airport Lodge",
        airportCode: "HAN",
        rating: 8.6,
        reviewCount: 210,
        pricePerNight: 65000,
        distanceFromAirportKm: 3.0,
      },
      {
        id: "H14",
        name: "Saigon Riverside Hotel",
        airportCode: "SGN",
        rating: 9.0,
        reviewCount: 280,
        pricePerNight: 90000,
        distanceFromAirportKm: 5.5,
      },
      {
        id: "H15",
        name: "Saigon Airport Inn",
        airportCode: "SGN",
        rating: 8.5,
        reviewCount: 190,
        pricePerNight: 70000,
        distanceFromAirportKm: 2.2,
      },
      {
        id: "H16",
        name: "Phuket Beach Resort",
        airportCode: "HKT",
        rating: 9.2,
        reviewCount: 350,
        pricePerNight: 120000,
        distanceFromAirportKm: 6.5,
      },
      {
        id: "H17",
        name: "Phuket Airport Hotel",
        airportCode: "HKT",
        rating: 8.7,
        reviewCount: 220,
        pricePerNight: 80000,
        distanceFromAirportKm: 2.0,
      },
      {
        id: "H18",
        name: "Chiang Mai Old Town",
        airportCode: "CNX",
        rating: 9.3,
        reviewCount: 260,
        pricePerNight: 75000,
        distanceFromAirportKm: 4.0,
      },
      {
        id: "H19",
        name: "Chiang Mai Airport Stay",
        airportCode: "CNX",
        rating: 8.5,
        reviewCount: 140,
        pricePerNight: 60000,
        distanceFromAirportKm: 1.7,
      },
      {
        id: "H20",
        name: "Boracay Beachfront Hotel",
        airportCode: "MPH",
        rating: 9.4,
        reviewCount: 300,
        pricePerNight: 130000,
        distanceFromAirportKm: 6.0,
      },
      {
        id: "H21",
        name: "Boracay Garden Resort",
        airportCode: "MPH",
        rating: 8.8,
        reviewCount: 200,
        pricePerNight: 100000,
        distanceFromAirportKm: 5.5,
      },
      {
        id: "H22",
        name: "Cebu Beach Hotel",
        airportCode: "CEB",
        rating: 9.0,
        reviewCount: 280,
        pricePerNight: 110000,
        distanceFromAirportKm: 7.0,
      },
      {
        id: "H23",
        name: "Cebu Airport Inn",
        airportCode: "CEB",
        rating: 8.4,
        reviewCount: 150,
        pricePerNight: 75000,
        distanceFromAirportKm: 2.5,
      },
      {
        id: "H24",
        name: "Manila Bay Hotel",
        airportCode: "MNL",
        rating: 8.7,
        reviewCount: 260,
        pricePerNight: 90000,
        distanceFromAirportKm: 7.5,
      },
      {
        id: "H25",
        name: "Manila Airport Hotel",
        airportCode: "MNL",
        rating: 8.3,
        reviewCount: 190,
        pricePerNight: 70000,
        distanceFromAirportKm: 3.0,
      },
      {
        id: "H26",
        name: "Hong Kong Harbour View",
        airportCode: "HKG",
        rating: 9.1,
        reviewCount: 420,
        pricePerNight: 190000,
        distanceFromAirportKm: 8.0,
      },
      {
        id: "H27",
        name: "Hong Kong Airport Hotel",
        airportCode: "HKG",
        rating: 8.8,
        reviewCount: 310,
        pricePerNight: 160000,
        distanceFromAirportKm: 2.0,
      },
      {
        id: "H28",
        name: "Macau Cotai Resort",
        airportCode: "MFM",
        rating: 9.0,
        reviewCount: 260,
        pricePerNight: 170000,
        distanceFromAirportKm: 4.0,
      },
      {
        id: "H29",
        name: "Macau City Hotel",
        airportCode: "MFM",
        rating: 8.6,
        reviewCount: 190,
        pricePerNight: 130000,
        distanceFromAirportKm: 3.0,
      },
      {
        id: "H30",
        name: "Taipei City Hotel",
        airportCode: "TPE",
        rating: 9.2,
        reviewCount: 330,
        pricePerNight: 120000,
        distanceFromAirportKm: 8.5,
      },
      {
        id: "H31",
        name: "Taipei Airport Inn",
        airportCode: "TPE",
        rating: 8.7,
        reviewCount: 210,
        pricePerNight: 85000,
        distanceFromAirportKm: 3.5,
      },
      {
        id: "H32",
        name: "Osaka Namba Hotel",
        airportCode: "KIX",
        rating: 9.0,
        reviewCount: 380,
        pricePerNight: 140000,
        distanceFromAirportKm: 9.0,
      },
      {
        id: "H33",
        name: "Kansai Airport Hotel",
        airportCode: "KIX",
        rating: 8.6,
        reviewCount: 240,
        pricePerNight: 110000,
        distanceFromAirportKm: 1.0,
      },
      {
        id: "H34",
        name: "Tokyo Shinjuku Hotel",
        airportCode: "NRT",
        rating: 9.1,
        reviewCount: 410,
        pricePerNight: 180000,
        distanceFromAirportKm: 70.0,
      },
      {
        id: "H35",
        name: "Narita Airport Hotel",
        airportCode: "NRT",
        rating: 8.7,
        reviewCount: 260,
        pricePerNight: 120000,
        distanceFromAirportKm: 2.5,
      },
      {
        id: "H36",
        name: "Fukuoka City Hotel",
        airportCode: "FUK",
        rating: 9.0,
        reviewCount: 270,
        pricePerNight: 130000,
        distanceFromAirportKm: 4.0,
      },
      {
        id: "H37",
        name: "Fukuoka Airport Inn",
        airportCode: "FUK",
        rating: 8.5,
        reviewCount: 180,
        pricePerNight: 100000,
        distanceFromAirportKm: 1.5,
      },
      {
        id: "H38",
        name: "Sapporo Susukino Hotel",
        airportCode: "CTS",
        rating: 9.0,
        reviewCount: 260,
        pricePerNight: 150000,
        distanceFromAirportKm: 45.0,
      },
      {
        id: "H39",
        name: "New Chitose Airport Hotel",
        airportCode: "CTS",
        rating: 8.6,
        reviewCount: 190,
        pricePerNight: 110000,
        distanceFromAirportKm: 1.2,
      },
      {
        id: "H40",
        name: "Guam Beach Resort",
        airportCode: "GUM",
        rating: 9.1,
        reviewCount: 300,
        pricePerNight: 200000,
        distanceFromAirportKm: 6.0,
      },
      {
        id: "H41",
        name: "Guam Airport Hotel",
        airportCode: "GUM",
        rating: 8.7,
        reviewCount: 210,
        pricePerNight: 160000,
        distanceFromAirportKm: 2.0,
      },
    ];

    function scoreHotel(hotel) {
      const wRating = 4.0;
      const wReview = 1.0;
      const wDistance = 0.8;
      const wPrice = 0.00004;

      const ratingScore = wRating * hotel.rating;
      const reviewScore = wReview * Math.log(hotel.reviewCount + 1);
      const distanceScore = -wDistance * hotel.distanceFromAirportKm;
      const priceScore = -wPrice * hotel.pricePerNight;

      return ratingScore + reviewScore + distanceScore + priceScore;
    }

    function formatDateTime(isoString) {
      const date = new Date(isoString);
      if (Number.isNaN(date.getTime())) return "";

      const month = String(date.getMonth() + 1).padStart(2, "0");
      const day = String(date.getDate()).padStart(2, "0");
      const hours = String(date.getHours()).padStart(2, "0");
      const minutes = String(date.getMinutes()).padStart(2, "0");

      return `${month}/${day} ${hours}:${minutes}`;
    }

    function getRegionLabel(value) {
      const found = regions.find((r) => r.value === value);
      return found ? found.label : value;
    }

    const regionBackgrounds = {
      bangkok:
        "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=80",
      danang:
        "https://images.unsplash.com/photo-1663816551600-c0ab4c1e69d5?auto=format&fit=crop&w=1600&q=80",
      bali:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
      singapore:
        "https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=1600&q=80",
      kualalumpur:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
      hanoi:
        "https://images.unsplash.com/photo-1510739859545-0700b9e5725e?auto=format&fit=crop&w=1600&q=80",
      hochiminh:
        "https://images.unsplash.com/photo-1543968996-ee822b8176ba?auto=format&fit=crop&w=1600&q=80",
      phuket:
        "https://images.unsplash.com/photo-1526779259212-939e64788e3c?auto=format&fit=crop&w=1600&q=80",
      chiangmai:
        "https://images.unsplash.com/photo-1534353473418-dece4529949f?auto=format&fit=crop&w=1600&q=80",
      boracay:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1600&q=80",
      cebu:
        "https://images.unsplash.com/photo-1583485088034-697b5dc0b9b5?auto=format&fit=crop&w=1600&q=80",
      manila:
        "https://images.unsplash.com/photo-1566837945700-30057527ade0?auto=format&fit=crop&w=1600&q=80",
      hongkong:
        "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=1600&q=80",
      macau:
        "https://images.unsplash.com/photo-1531496730074-83b638c0a7ad?auto=format&fit=crop&w=1600&q=80",
      taipei:
        "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?auto=format&fit=crop&w=1600&q=80",
      osaka:
        "https://images.unsplash.com/photo-1503899036084-7e55386a8594?auto=format&fit=crop&w=1600&q=80",
      tokyo:
        "https://images.unsplash.com/photo-1536098561742-ca998e48cbcc?auto=format&fit=crop&w=1600&q=80",
      fukuoka:
        "https://images.unsplash.com/photo-1554797589-7241bb691973?auto=format&fit=crop&w=1600&q=80",
      sapporo:
        "https://images.unsplash.com/photo-1455043586636-2784ff5178d1?auto=format&fit=crop&w=1600&q=80",
      guam:
        "https://images.unsplash.com/photo-1493555677410-303a485926ef?auto=format&fit=crop&w=1600&q=80",
    };

    const hotelPhotosByAirport = {
      BKK: [
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
      ],
      DMK: [
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80",
      ],
      DAD: [
        "https://images.unsplash.com/photo-1501117716987-c8e1ecb2108a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
      ],
      DPS: [
        "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
      ],
      SIN: [
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
      ],
      KUL: [
        "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1445991842772-097fea258e7b?auto=format&fit=crop&w=900&q=80",
      ],
      HAN: [
        "https://images.unsplash.com/photo-1445991842772-097fea258e7b?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80",
      ],
      SGN: [
        "https://images.unsplash.com/photo-1505692612236-1f1d40c1a28d?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
      ],
      HKT: [
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
      ],
      CNX: [
        "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1501117716987-c8e1ecb2108a?auto=format&fit=crop&w=900&q=80",
      ],
      MPH: [
        "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
      ],
      CEB: [
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
      ],
      MNL: [
        "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80",
      ],
      HKG: [
        "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
      ],
      MFM: [
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
      ],
      TPE: [
        "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80",
      ],
      KIX: [
        "https://images.unsplash.com/photo-1501117716987-c8e1ecb2108a?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
      ],
      NRT: [
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
      ],
      HND: [
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80",
      ],
      FUK: [
        "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
      ],
      CTS: [
        "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80",
      ],
      GUM: [
        "https://images.unsplash.com/photo-1505691723518-36a5ac3be353?auto=format&fit=crop&w=900&q=80",
        "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
      ],
    };

    // ===== Google Maps / Places (B안: 실제 호텔 데이터) =====
    let mapsReady = false;
    let map = null;
    let placesService = null;
    let directionsService = null;
    let directionsRenderer = null;
    let airportMarker = null;
    let hotelMarkers = [];
    const placesCacheByAirport = new Map(); // airportCode -> { airport, airportLatLng, hotels: PlaceResult[] }

    function setMapsBadge(isEnabled) {
      const meta = document.getElementById("resultsMeta");
      if (!meta) return;
      const badgeText = isEnabled ? "지도: 활성" : "지도: 비활성";
      meta.innerHTML = `지역을 선택하고 검색을 눌러 주세요. <span class="map-badge">${badgeText}</span>`;
    }

    function loadGoogleMapsScript(apiKey) {
      return new Promise((resolve, reject) => {
        if (mapsReady && window.google?.maps?.places) {
          resolve();
          return;
        }
        if (!apiKey || typeof apiKey !== "string" || apiKey.trim().length < 20) {
          reject(new Error("유효한 Google Maps API Key가 필요합니다."));
          return;
        }

        window.initMap = () => {
          try {
            initMap();
            mapsReady = true;
            resolve();
          } catch (e) {
            reject(e);
          }
        };

        const existing = document.getElementById("gmapsScript");
        if (existing) {
          // 기존 스크립트가 있는데 initMap이 안 불린 경우를 대비
          setTimeout(() => {
            if (mapsReady) resolve();
            else reject(new Error("Google Maps 스크립트 로드에 실패했습니다."));
          }, 4000);
          return;
        }

        const script = document.createElement("script");
        script.id = "gmapsScript";
        script.async = true;
        script.defer = true;
        script.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(
          apiKey.trim()
        )}&libraries=places&callback=initMap`;
        script.onerror = () => reject(new Error("Google Maps 스크립트 로드에 실패했습니다."));
        document.head.appendChild(script);
      });
    }

    function initMap() {
      const mapEl = document.getElementById("map");
      if (!mapEl) return;

      // 기본 중심: BKK
      map = new google.maps.Map(mapEl, {
        center: { lat: airportInfo.BKK.lat, lng: airportInfo.BKK.lng },
        zoom: 12,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
      });

      placesService = new google.maps.places.PlacesService(map);
      directionsService = new google.maps.DirectionsService();
      directionsRenderer = new google.maps.DirectionsRenderer({
        map,
        suppressMarkers: true,
        polylineOptions: { strokeColor: "#38bdf8", strokeWeight: 5 },
      });
    }

    function clearHotelMarkers() {
      hotelMarkers.forEach((m) => m.setMap(null));
      hotelMarkers = [];
    }

    function setRouteInfo(text) {
      const el = document.getElementById("routeInfo");
      if (!el) return;
      el.textContent = text;
    }

    function fetchNearbyHotels(airportLatLng) {
      return new Promise((resolve, reject) => {
        if (!placesService) {
          reject(new Error("PlacesService가 준비되지 않았습니다."));
          return;
        }
        placesService.nearbySearch(
          { location: airportLatLng, radius: 12000, type: "lodging" },
          (results, status) => {
            if (status !== google.maps.places.PlacesServiceStatus.OK || !results) {
              reject(status);
              return;
            }
            resolve(results);
          }
        );
      });
    }

    function fetchPlaceDetails(placeId) {
      return new Promise((resolve, reject) => {
        placesService.getDetails(
          {
            placeId,
            fields: [
              "place_id",
              "name",
              "rating",
              "user_ratings_total",
              "photos",
              "geometry",
              "formatted_address",
            ],
          },
          (place, status) => {
            if (status !== google.maps.places.PlacesServiceStatus.OK || !place) {
              reject(status);
              return;
            }
            resolve(place);
          }
        );
      });
    }

    function rankPlaceHotels(detailsList, take = 8) {
      return detailsList
        .filter((p) => p?.geometry?.location)
        .sort((a, b) => {
          const ar = a.rating ?? 0;
          const br = b.rating ?? 0;
          if (br !== ar) return br - ar;
          const ac = a.user_ratings_total ?? 0;
          const bc = b.user_ratings_total ?? 0;
          return bc - ac;
        })
        .slice(0, take);
    }

    function placePhotoUrls(place, max = 6) {
      const photos = place?.photos ?? [];
      const urls = photos
        .slice(0, max)
        .map((p) => p.getUrl({ maxWidth: 900, maxHeight: 600 }))
        .filter(Boolean);
      return urls.length
        ? urls
        : [
            "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
            "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
          ];
    }

    async function loadPlacesHotelsForAirport(airportCode) {
      const airport = airportInfo[airportCode];
      if (!airport?.lat || !airport?.lng) throw new Error("공항 좌표가 없습니다.");
      if (!mapsReady || !window.google?.maps?.places) throw new Error("지도 기능이 비활성 상태입니다.");

      if (placesCacheByAirport.has(airportCode)) return placesCacheByAirport.get(airportCode);

      const airportLatLng = new google.maps.LatLng(airport.lat, airport.lng);

      // 지도: 공항 마커
      if (airportMarker) airportMarker.setMap(null);
      airportMarker = new google.maps.Marker({
        map,
        position: airportLatLng,
        title: airport.name,
      });
      map.setCenter(airportLatLng);
      map.setZoom(12);
      clearHotelMarkers();
      directionsRenderer?.set("directions", null);
      setRouteInfo("호텔을 선택하면 공항→호텔 경로(거리/시간)를 표시합니다.");

      const nearby = await fetchNearbyHotels(airportLatLng);
      const topCandidates = nearby.slice(0, 12);
      const detailsList = await Promise.all(topCandidates.map((r) => fetchPlaceDetails(r.place_id)));
      const ranked = rankPlaceHotels(detailsList, 8);

      // 호텔 마커들
      ranked.forEach((place) => {
        const m = new google.maps.Marker({
          map,
          position: place.geometry.location,
          title: place.name,
          icon: { url: "https://maps.google.com/mapfiles/ms/icons/green-dot.png" },
        });
        hotelMarkers.push(m);
      });

      const payload = { airport, airportLatLng, hotels: ranked };
      placesCacheByAirport.set(airportCode, payload);
      return payload;
    }

    function drawRoute(airportLatLng, place) {
      return new Promise((resolve, reject) => {
        directionsService.route(
          {
            origin: airportLatLng,
            destination: place.geometry.location,
            travelMode: google.maps.TravelMode.DRIVING,
          },
          (result, status) => {
            if (status !== "OK" || !result) {
              reject(status);
              return;
            }
            directionsRenderer.setDirections(result);
            const leg = result.routes[0].legs[0];
            resolve({ distanceText: leg.distance.text, durationText: leg.duration.text });
          }
        );
      });
    }

    function updateBackground(regionValue) {
      const bgDiv = document.getElementById("bg-image");
      const url = regionBackgrounds[regionValue];
      if (!bgDiv) return;
      if (url) {
        bgDiv.style.backgroundImage = `url('${url}')`;
        bgDiv.style.opacity = "0.5";
      } else {
        bgDiv.style.backgroundImage = "";
        bgDiv.style.opacity = "0";
      }
    }

    // 인천국제공항공사 여객기 주간 운항 현황 조회 (PDF 명세 기준)
    // 출발: getPassengerDeparturesDSOdp, airport_code=도착지공항(IATA), scheduleDateTime=YYYYMMDDHHMM
    const INCHEON_FLIGHT_API_BASE =
      "http://apis.data.go.kr/B551177/StatusOfPassengerFlightsDSOdp";

    function parseScheduleDateTime(str) {
      if (!str) return null;
      const s = String(str).replace(/\D/g, "");
      if (s.length < 12) return null;
      const y = parseInt(s.slice(0, 4), 10);
      const m = parseInt(s.slice(4, 6), 10) - 1;
      const d = parseInt(s.slice(6, 8), 10);
      const h = parseInt(s.slice(8, 10), 10);
      const min = parseInt(s.slice(10, 12), 10);
      const date = new Date(y, m, d, h, min, 0, 0);
      return isNaN(date.getTime()) ? null : date;
    }

    const DATA_PORTAL_ERROR_MSG = {
      "01": "어플리케이션 오류",
      "04": "HTTP 오류",
      "12": "해당 오픈API 서비스가 없거나 폐기됨",
      "20": "서비스 접근 거부",
      "22": "서비스 요청 제한 횟수 초과 (일일 한도 확인)",
      "30": "등록되지 않은 서비스키 (공공데이터포털에서 키 확인)",
      "31": "활용기간 만료",
      "32": "등록되지 않은 IP",
      "99": "기타 오류",
    };

    async function fetchIncheonFlights(serviceKey, airportCodes) {
      if (!serviceKey || !Array.isArray(airportCodes) || airportCodes.length === 0)
        return { flights: [], error: null };
      const key = serviceKey.trim();
      const allFlights = [];
      let lastError = null;
      for (const airportCode of airportCodes) {
        const url = new URL(
          `${INCHEON_FLIGHT_API_BASE}/getPassengerDeparturesDSOdp`
        );
        url.searchParams.set("serviceKey", key);
        url.searchParams.set("airport_code", airportCode);
        url.searchParams.set("type", "json");
        try {
          const res = await fetch(url.toString());
          let data;
          try {
            data = await res.json();
          } catch (_) {
            const text = await res.text();
            lastError = res.ok ? null : "API가 JSON이 아닌 응답을 반환했습니다. (서비스키·URL 확인)";
            continue;
          }
          const header = data?.response?.header ?? data?.header;
          const resultCode = header?.resultCode;
          if (resultCode && resultCode !== "00") {
            const msg = header?.resultMsg ?? DATA_PORTAL_ERROR_MSG[resultCode] ?? "오류 " + resultCode;
            lastError = msg;
            continue;
          }
          const items = getResponseItems(data);
          if (!items) {
            if (header) lastError = header.resultMsg || "데이터 없음";
            continue;
          }
          const list = Array.isArray(items) ? items : [items];
          list.forEach((it, idx) => {
            const airline = it.airline ?? it.airlinename ?? it.airlineName ?? "";
            const flightId = it.flightId ?? it.flight_id ?? "";
            const scheduleStr =
              it.scheduleDateTime ??
              it.schedule_date_time ??
              it.estimatedDateTime ??
              it.estimated_date_time ??
              "";
            const dep = parseScheduleDateTime(scheduleStr);
            if (!dep) return;
            const arr = new Date(dep.getTime() + 2 * 60 * 60 * 1000);
            allFlights.push({
              id: `API-dep-${airportCode}-${idx}`,
              region: null,
              airline: airline || "항공사",
              price: null,
              departureAirport: "ICN",
              arrivalAirport: airportCode,
              departureTime: dep.toISOString(),
              arrivalTime: arr.toISOString(),
              flightId: flightId || "-",
              isReal: true,
              flightType: "departure",
              rawDetail: it,
            });
          });
        } catch (e) {
          lastError = e.message || "네트워크 또는 API 호출 실패";
          console.warn("인천공항 API 호출 실패:", airportCode, e);
        }
      }
      return { flights: allFlights, error: allFlights.length === 0 ? lastError : null };
    }

    async function fetchIncheonArrivals(serviceKey, airportCodes) {
      if (!serviceKey || !Array.isArray(airportCodes) || airportCodes.length === 0)
        return { flights: [], error: null };
      const key = serviceKey.trim();
      const allFlights = [];
      let lastError = null;
      for (const airportCode of airportCodes) {
        const url = new URL(
          `${INCHEON_FLIGHT_API_BASE}/getPassengerArrivalsDSOdp`
        );
        url.searchParams.set("serviceKey", key);
        url.searchParams.set("airport_code", airportCode);
        url.searchParams.set("type", "json");
        try {
          const res = await fetch(url.toString());
          let data;
          try {
            data = await res.json();
          } catch (_) {
            lastError = res.ok ? null : "API가 JSON이 아닌 응답을 반환했습니다.";
            continue;
          }
          const header = data?.response?.header ?? data?.header;
          const resultCode = header?.resultCode;
          if (resultCode && resultCode !== "00") {
            const msg = header?.resultMsg ?? DATA_PORTAL_ERROR_MSG[resultCode] ?? "오류 " + resultCode;
            lastError = msg;
            continue;
          }
          const items = getResponseItems(data);
          if (!items) {
            if (header) lastError = header.resultMsg || "데이터 없음";
            continue;
          }
          const list = Array.isArray(items) ? items : [items];
          list.forEach((it, idx) => {
            const airline = it.airline ?? it.airlinename ?? it.airlineName ?? "";
            const flightId = it.flightId ?? it.flight_id ?? "";
            const scheduleStr =
              it.scheduleDateTime ??
              it.schedule_date_time ??
              it.estimatedDateTime ??
              it.estimated_date_time ??
              "";
            const arrTime = parseScheduleDateTime(scheduleStr);
            if (!arrTime) return;
            const depTime = new Date(arrTime.getTime() - 2 * 60 * 60 * 1000);
            allFlights.push({
              id: `API-arr-${airportCode}-${idx}`,
              region: null,
              airline: airline || "항공사",
              price: null,
              departureAirport: airportCode,
              arrivalAirport: "ICN",
              departureTime: depTime.toISOString(),
              arrivalTime: arrTime.toISOString(),
              flightId: flightId || "-",
              isReal: true,
              flightType: "arrival",
              rawDetail: it,
            });
          });
        } catch (e) {
          lastError = e.message || "네트워크 또는 API 호출 실패";
          console.warn("인천공항 도착편 API 호출 실패:", airportCode, e);
        }
      }
      return { flights: allFlights, error: allFlights.length === 0 ? lastError : null };
    }

    function getResponseItems(data) {
      if (!data) return null;
      const body = data.response?.body ?? data.body ?? data.response ?? data;
      const items = body?.items ?? body?.item;
      if (!items) return null;
      return items.item ?? items;
    }

    function renderResultsWithTabs(regionValue, depFlights, arrFlights) {
      const resultsContainer = document.getElementById("results");
      resultsContainer.innerHTML = "";
      const wrapper = document.createElement("div");
      wrapper.className = "results-inner";

      const tabBar = document.createElement("div");
      tabBar.className = "flight-tabs";
      const btnDep = document.createElement("button");
      btnDep.type = "button";
      btnDep.className = "active";
      btnDep.innerHTML = `인천 출발편 <span class="count">(${depFlights.length})</span>`;
      const btnArr = document.createElement("button");
      btnArr.type = "button";
      btnArr.innerHTML = `인천 도착편 <span class="count">(${arrFlights.length})</span>`;

      const contentDiv = document.createElement("div");
      contentDiv.className = "flight-list-container";

      function setActive(btn) {
        btnDep.classList.toggle("active", btn === btnDep);
        btnArr.classList.toggle("active", btn === btnArr);
      }
      btnDep.addEventListener("click", () => {
        contentDiv.innerHTML = "";
        setActive(btnDep);
        renderResultsWithFlights(regionValue, depFlights, { resultsParent: contentDiv, flightType: "departure" });
      });
      btnArr.addEventListener("click", () => {
        contentDiv.innerHTML = "";
        setActive(btnArr);
        renderResultsWithFlights(regionValue, arrFlights, { resultsParent: contentDiv, flightType: "arrival" });
      });

      tabBar.appendChild(btnDep);
      tabBar.appendChild(btnArr);
      wrapper.appendChild(tabBar);
      wrapper.appendChild(contentDiv);
      resultsContainer.appendChild(wrapper);
      renderResultsWithFlights(regionValue, depFlights, { resultsParent: contentDiv, flightType: "departure" });
    }

    function renderResultsForRegion(regionValue) {
      const resultsContainer = document.getElementById("results");
      const resultsMeta = document.getElementById("resultsMeta");
      resultsContainer.innerHTML = "";

      let matchedFlights = flights.filter((f) => f.region === regionValue);
      const dataPortalKeyEl = document.getElementById("dataPortalKeyInput");
      const dataPortalKey = dataPortalKeyEl ? dataPortalKeyEl.value : "";

      if (dataPortalKey && regionToAirports[regionValue]) {
        resultsMeta.textContent = "실제 운항정보(출발편·도착편)를 불러오는 중...";
        const airportCodes = regionToAirports[regionValue];
        Promise.all([
          fetchIncheonFlights(dataPortalKey, airportCodes),
          fetchIncheonArrivals(dataPortalKey, airportCodes),
        ])
          .then(([depRes, arrRes]) => {
            const depFlights = (depRes.flights || []).map((f) => ({ ...f, region: regionValue }));
            const arrFlights = (arrRes.flights || []).map((f) => ({ ...f, region: regionValue }));
            const hasDep = depFlights.length > 0;
            const hasArr = arrFlights.length > 0;
            const meta = document.getElementById("resultsMeta");
            if (hasDep || hasArr) {
              if (meta)
                meta.textContent = `${getRegionLabel(regionValue)} 지역 — 출발 ${depFlights.length}건, 도착 ${arrFlights.length}건 (인천공항 API).`;
              renderResultsWithTabs(regionValue, depFlights, arrFlights);
            } else {
              renderResultsWithFlights(regionValue, matchedFlights);
              const errText = depRes.error || arrRes.error || "";
              if (meta)
                meta.textContent = `${getRegionLabel(regionValue)} 지역 — 실제 운항 조회 결과 없음. 목데이터로 표시합니다.${errText ? " [" + errText + "]" : ""}`;
            }
          })
          .catch((e) => {
            renderResultsWithFlights(regionValue, matchedFlights);
            const meta = document.getElementById("resultsMeta");
            if (meta)
              meta.textContent = `${getRegionLabel(regionValue)} 지역 — API 오류로 목데이터로 표시합니다. (${e?.message || "오류"})`;
          });
        return;
      }

      renderResultsWithFlights(regionValue, matchedFlights);
    }

    function renderResultsWithFlights(regionValue, matchedFlights, opts) {
      const resultsContainer = document.getElementById("results");
      const resultsMeta = document.getElementById("resultsMeta");
      const target = opts?.resultsParent || resultsContainer;
      const flightType = opts?.flightType || "departure";
      if (!opts?.resultsParent) resultsContainer.innerHTML = "";

      if (matchedFlights.length === 0) {
        if (!opts?.resultsParent) resultsMeta.textContent = `${getRegionLabel(regionValue)} 지역에 대한 항공권 데이터가 없습니다.`;
        const emptyDiv = document.createElement("div");
        emptyDiv.className = "empty-state";
        emptyDiv.textContent = "다른 지역을 선택해서 다시 검색해 보세요.";
        target.appendChild(emptyDiv);
        return;
      }

      if (!opts?.resultsParent) {
        resultsMeta.textContent = `${getRegionLabel(regionValue)} 지역 항공권 ${matchedFlights.length}개, 공항별 평점 좋은 숙소들을 다양하게 추천합니다.`;
      }
      updateBackground(regionValue);

      target.innerHTML = "";
      const list = document.createElement("div");
      list.className = "flight-list";

      matchedFlights.forEach((flight) => {
        const airportCode = flight.arrivalAirport;
        const airport = airportInfo[airportCode] || { name: airportCode, city: "" };

        // 지도 기능이 활성화되면(=API 키 입력 후), 실제 Places 호텔 데이터를 사용합니다.
        // 그렇지 않으면 기존 목데이터(hotels)를 사용합니다.
        const hotelsNear = mapsReady
          ? null
          : hotels
              .filter((h) => h.airportCode === airportCode)
              .map((h) => ({ ...h, score: scoreHotel(h) }))
              .sort((a, b) => b.score - a.score)
              .slice(0, 5);

        const card = document.createElement("article");
        card.className = "flight-card";

        const top = document.createElement("div");
        top.className = "flight-top";

        const main = document.createElement("div");
        main.className = "flight-main";

        const airlineEl = document.createElement("div");
        airlineEl.className = "flight-airline";
        const pillText = flight.isReal ? "실제 운항" : "직항/예시";
        const fn = flight.flightId ? ` ${flight.flightId}` : "";
        airlineEl.innerHTML = `✈ ${flight.airline}${fn} <span class="pill">${pillText}</span>`;

        const routeEl = document.createElement("div");
        routeEl.className = "flight-route";
        routeEl.textContent = `${flight.departureAirport} → ${flight.arrivalAirport}`;

        const metaRow = document.createElement("div");
        metaRow.className = "flight-meta";
        const departSpan = document.createElement("span");
        departSpan.textContent = `출발 ${formatDateTime(flight.departureTime)}`;
        const arriveSpan = document.createElement("span");
        arriveSpan.textContent = `도착 ${formatDateTime(flight.arrivalTime)}`;

        metaRow.appendChild(departSpan);
        metaRow.appendChild(arriveSpan);

        main.appendChild(airlineEl);
        main.appendChild(routeEl);
        main.appendChild(metaRow);

        const priceEl = document.createElement("div");
        priceEl.className = "flight-price";
        if (flight.price != null) {
          priceEl.innerHTML = flight.price.toLocaleString("ko-KR") + "<span class=\"unit\">원~</span>";
        } else {
          priceEl.textContent = "실제 운항정보";
        }

        top.appendChild(main);
        top.appendChild(priceEl);

        const airportChip = document.createElement("div");
        airportChip.className = "airport-chip";
        airportChip.textContent = `${airportCode} · ${airport.name}`;

        const detailBtn = document.createElement("button");
        detailBtn.type = "button";
        detailBtn.className = "flight-detail-btn";
        detailBtn.textContent = "세부사항 보기";
        detailBtn.disabled = !flight.rawDetail;
        if (flight.rawDetail) {
          detailBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            openFlightDetailModal(flight);
          });
        }

        const hotelSection = document.createElement("div");
        hotelSection.className = "hotel-section";

        const hotelHeader = document.createElement("div");
        hotelHeader.className = "hotel-section-header";

        const hotelTitle = document.createElement("div");
        hotelTitle.className = "hotel-section-title";
        hotelTitle.textContent = "공항 인근 추천 숙소";

        const hotelSub = document.createElement("div");
        hotelSub.className = "hotel-section-sub";
        hotelSub.textContent = mapsReady
          ? "실제 호텔(Places) 기준으로 평점/리뷰가 좋은 숙소를 불러옵니다."
          : hotelsNear.length
              ? `${airport.name} 기준 평점, 거리, 가격을 고려한 상위 추천입니다.`
              : "이 공항 주변 숙소 데이터가 없습니다.";

        hotelHeader.appendChild(hotelTitle);
        hotelHeader.appendChild(hotelSub);

        const hotelList = document.createElement("div");
        hotelList.className = "hotel-list";

        if (mapsReady) {
          const loader = document.createElement("div");
          loader.className = "empty-state";
          loader.textContent = "지도/호텔 데이터를 불러오는 중... (API 호출)";
          hotelList.appendChild(loader);

          loadPlacesHotelsForAirport(airportCode)
            .then(({ airportLatLng, hotels: placeHotels }) => {
              hotelList.innerHTML = "";

              placeHotels.forEach((place) => {
                const hCard = document.createElement("div");
                hCard.className = "hotel-card";

                const photoWrap = document.createElement("div");
                photoWrap.className = "hotel-photo-wrap";

                const photo = document.createElement("img");
                photo.className = "hotel-photo";
                const photos = placePhotoUrls(place, 6);
                let currentIndex = 0;
                photo.src = photos[currentIndex];
                photo.alt = `${place.name} 사진`;

                const leftBtn = document.createElement("button");
                leftBtn.type = "button";
                leftBtn.className = "photo-nav photo-nav-left";
                leftBtn.textContent = "‹";

                const rightBtn = document.createElement("button");
                rightBtn.type = "button";
                rightBtn.className = "photo-nav photo-nav-right";
                rightBtn.textContent = "›";

                const indicator = document.createElement("div");
                indicator.className = "photo-indicator";
                indicator.textContent = `${currentIndex + 1}/${photos.length}`;

                const strip = document.createElement("div");
                strip.className = "hotel-photos-strip";
                photos.forEach((url, i) => {
                  const thumb = document.createElement("img");
                  thumb.className = "hotel-photo-thumb" + (i === 0 ? " active" : "");
                  thumb.src = url;
                  thumb.alt = `${place.name} ${i + 1}`;
                  thumb.addEventListener("click", (e) => {
                    e.stopPropagation();
                    currentIndex = i;
                    photo.src = url;
                    strip.querySelectorAll(".hotel-photo-thumb").forEach((t, j) => t.classList.toggle("active", j === i));
                    indicator.textContent = `${i + 1}/${photos.length}`;
                  });
                  strip.appendChild(thumb);
                });

                leftBtn.addEventListener("click", (e) => {
                  e.stopPropagation();
                  currentIndex = (currentIndex - 1 + photos.length) % photos.length;
                  photo.src = photos[currentIndex];
                  indicator.textContent = `${currentIndex + 1}/${photos.length}`;
                  strip.querySelectorAll(".hotel-photo-thumb").forEach((t, j) => t.classList.toggle("active", j === currentIndex));
                });

                rightBtn.addEventListener("click", (e) => {
                  e.stopPropagation();
                  currentIndex = (currentIndex + 1) % photos.length;
                  photo.src = photos[currentIndex];
                  indicator.textContent = `${currentIndex + 1}/${photos.length}`;
                  strip.querySelectorAll(".hotel-photo-thumb").forEach((t, j) => t.classList.toggle("active", j === currentIndex));
                });

                photoWrap.appendChild(photo);
                if (photos.length > 1) {
                  photoWrap.appendChild(leftBtn);
                  photoWrap.appendChild(rightBtn);
                  photoWrap.appendChild(indicator);
                }

                const hName = document.createElement("div");
                hName.className = "hotel-name";
                hName.textContent = place.name || "호텔";

                const hRating = document.createElement("div");
                hRating.className = "hotel-rating";
                const ratingBadge = document.createElement("span");
                ratingBadge.className = "badge-rating";
                ratingBadge.textContent = (place.rating ?? 0).toFixed(1);
                const ratingText = document.createElement("span");
                const total = place.user_ratings_total ?? 0;
                ratingText.textContent = `${total.toLocaleString("ko-KR")}개 리뷰`;
                hRating.appendChild(ratingBadge);
                hRating.appendChild(ratingText);

                const hMeta = document.createElement("div");
                hMeta.className = "hotel-meta";
                const addrChip = document.createElement("span");
                addrChip.className = "chip";
                addrChip.textContent = place.formatted_address ? "주소 있음" : "주소 정보";
                hMeta.appendChild(addrChip);

                const hActions = document.createElement("div");
                hActions.className = "hotel-actions";

                const mapLink = document.createElement("a");
                mapLink.className = "link-map";
                const dest = encodeURIComponent(place.name || "Hotel");
                mapLink.href = `https://www.google.com/maps/search/?api=1&query=${dest}`;
                mapLink.target = "_blank";
                mapLink.rel = "noopener noreferrer";
                mapLink.textContent = "구글지도 열기";

                const routeBtn = document.createElement("button");
                routeBtn.className = "btn-secondary";
                routeBtn.type = "button";
                routeBtn.textContent = "경로 보기";
                routeBtn.addEventListener("click", async (e) => {
                  e.stopPropagation();
                  try {
                    const { distanceText, durationText } = await drawRoute(airportLatLng, place);
                    setRouteInfo(`${airport.name} → ${place.name} / ${distanceText}, ${durationText}`);
                  } catch (err) {
                    setRouteInfo("경로를 불러오지 못했습니다. (Directions API 설정/쿼터를 확인해 주세요)");
                  }
                });

                hActions.appendChild(mapLink);
                hActions.appendChild(routeBtn);

                hCard.appendChild(photoWrap);
                if (strip.children.length) hCard.appendChild(strip);
                hCard.appendChild(hName);
                hCard.appendChild(hRating);
                hCard.appendChild(hMeta);
                hCard.appendChild(hActions);

                // 카드 클릭도 경로 보기로 동작
                hCard.addEventListener("click", async () => {
                  try {
                    const { distanceText, durationText } = await drawRoute(airportLatLng, place);
                    setRouteInfo(`${airport.name} → ${place.name} / ${distanceText}, ${durationText}`);
                  } catch (err) {
                    setRouteInfo("경로를 불러오지 못했습니다. (Directions API 설정/쿼터를 확인해 주세요)");
                  }
                });

                hotelList.appendChild(hCard);
              });
            })
            .catch(() => {
              hotelList.innerHTML = "";
              const errDiv = document.createElement("div");
              errDiv.className = "empty-state";
              errDiv.textContent =
                "Places 호텔 정보를 불러오지 못했습니다. (API 키/권한/쿼터 또는 로컬(file://) 실행 여부를 확인해 주세요)";
              hotelList.appendChild(errDiv);
            });
        } else {
          hotelsNear.forEach((hotel) => {
          const hCard = document.createElement("div");
          hCard.className = "hotel-card";

          const photoWrap = document.createElement("div");
          photoWrap.className = "hotel-photo-wrap";

          const photo = document.createElement("img");
          photo.className = "hotel-photo";
          const photos =
            hotelPhotosByAirport[airportCode] ||
            [
              "https://images.unsplash.com/photo-1519710884009-22a6913901c1?auto=format&fit=crop&w=900&q=80",
              "https://images.unsplash.com/photo-1520256862855-398228c41684?auto=format&fit=crop&w=900&q=80",
            ];
          let currentIndex = 0;
          photo.src = photos[currentIndex];
          photo.alt = `${hotel.name} 객실 사진`;

          const strip = document.createElement("div");
          strip.className = "hotel-photos-strip";
          photos.forEach((url, i) => {
            const thumb = document.createElement("img");
            thumb.className = "hotel-photo-thumb" + (i === 0 ? " active" : "");
            thumb.src = url;
            thumb.alt = `${hotel.name} ${i + 1}`;
            thumb.addEventListener("click", (e) => {
              e.stopPropagation();
              currentIndex = i;
              photo.src = url;
              strip.querySelectorAll(".hotel-photo-thumb").forEach((t, j) => t.classList.toggle("active", j === i));
              indicator.textContent = `${i + 1}/${photos.length}`;
            });
            strip.appendChild(thumb);
          });

          const leftBtn = document.createElement("button");
          leftBtn.type = "button";
          leftBtn.className = "photo-nav photo-nav-left";
          leftBtn.textContent = "‹";

          const rightBtn = document.createElement("button");
          rightBtn.type = "button";
          rightBtn.className = "photo-nav photo-nav-right";
          rightBtn.textContent = "›";

          const indicator = document.createElement("div");
          indicator.className = "photo-indicator";
          indicator.textContent = `${currentIndex + 1}/${photos.length}`;

          leftBtn.addEventListener("click", () => {
            currentIndex = (currentIndex - 1 + photos.length) % photos.length;
            photo.src = photos[currentIndex];
            indicator.textContent = `${currentIndex + 1}/${photos.length}`;
            strip.querySelectorAll(".hotel-photo-thumb").forEach((t, j) => t.classList.toggle("active", j === currentIndex));
          });

          rightBtn.addEventListener("click", () => {
            currentIndex = (currentIndex + 1) % photos.length;
            photo.src = photos[currentIndex];
            indicator.textContent = `${currentIndex + 1}/${photos.length}`;
            strip.querySelectorAll(".hotel-photo-thumb").forEach((t, j) => t.classList.toggle("active", j === currentIndex));
          });

          photoWrap.appendChild(photo);
          if (photos.length > 1) {
            photoWrap.appendChild(leftBtn);
            photoWrap.appendChild(rightBtn);
            photoWrap.appendChild(indicator);
          }

          const hName = document.createElement("div");
          hName.className = "hotel-name";
          hName.textContent = hotel.name;

          const hRating = document.createElement("div");
          hRating.className = "hotel-rating";
          const ratingBadge = document.createElement("span");
          ratingBadge.className = "badge-rating";
          ratingBadge.textContent = hotel.rating.toFixed(1);
          const ratingText = document.createElement("span");
          ratingText.textContent = `${hotel.reviewCount.toLocaleString("ko-KR")}개 리뷰`;
          hRating.appendChild(ratingBadge);
          hRating.appendChild(ratingText);

          const hMeta = document.createElement("div");
          hMeta.className = "hotel-meta";
          const priceChip = document.createElement("span");
          priceChip.className = "chip";
          priceChip.textContent = `${hotel.pricePerNight.toLocaleString("ko-KR")}원/박`;
          const distanceChip = document.createElement("span");
          distanceChip.className = "chip";
          distanceChip.textContent = `공항까지 약 ${hotel.distanceFromAirportKm.toFixed(1)} km`;
          hMeta.appendChild(priceChip);
          hMeta.appendChild(distanceChip);

          const hActions = document.createElement("div");
          hActions.className = "hotel-actions";

          const mapLink = document.createElement("a");
          mapLink.className = "link-map";
          mapLink.href = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(
            airport.name
          )}&destination=${encodeURIComponent(hotel.name + " " + (airport.city || ""))}`;
          mapLink.target = "_blank";
          mapLink.rel = "noopener noreferrer";
          mapLink.textContent = "지도에서 거리 보기";

          const detailBtn = document.createElement("button");
          detailBtn.className = "btn-secondary";
          detailBtn.type = "button";
          detailBtn.textContent = "자세히 보기 (예시)";
          detailBtn.addEventListener("click", () => {
            alert("실제 서비스에서는 숙소 상세 페이지로 이동합니다.");
          });

          hActions.appendChild(mapLink);
          hActions.appendChild(detailBtn);

          hCard.appendChild(photoWrap);
          if (strip.children.length) hCard.appendChild(strip);
          hCard.appendChild(hName);
          hCard.appendChild(hRating);
          hCard.appendChild(hMeta);
          hCard.appendChild(hActions);

          hotelList.appendChild(hCard);
          });
        }

        hotelSection.appendChild(hotelHeader);
        hotelSection.appendChild(hotelList);

        card.appendChild(top);
        card.appendChild(airportChip);
        card.appendChild(detailBtn);
        card.appendChild(hotelSection);

        list.appendChild(card);
      });

      target.appendChild(list);
    }

    function getDetailValue(raw, ...keys) {
      if (!raw) return "";
      for (const k of keys) {
        const v = raw[k];
        if (v != null && String(v).trim() !== "") return String(v).trim();
      }
      return "";
    }

    function formatDetailTime(str) {
      if (!str) return "";
      const d = parseScheduleDateTime(str);
      return d ? formatDateTime(d.toISOString()) : str;
    }

    function openFlightDetailModal(flight) {
      const overlay = document.getElementById("flightDetailModalOverlay");
      const titleEl = document.getElementById("flightDetailModalTitle");
      const bodyEl = document.getElementById("flightDetailModalBody");
      if (!overlay || !bodyEl) return;
      const raw = flight?.rawDetail;
      titleEl.textContent = `항공편 세부사항 · ${flight?.airline ?? ""} ${flight?.flightId ?? ""}`;
      if (!raw) {
        bodyEl.innerHTML = "<p class=\"empty-state\">세부정보 없음. (실제 운항정보 조회 시 터미널·탑승구·체크인 등이 표시됩니다.)</p>";
      } else {
        const isArrival = flight?.flightType === "arrival";
        const rows = [];
        const add = (label, value) => {
          if (value !== "") rows.push({ label, value });
        };
        add("터미널", getDetailValue(raw, "terminalid", "terminalId", "terminal"));
        add("탑승구", getDetailValue(raw, "gatenumber", "gateNumber", "gateno", "gate"));
        add("체크인 카운터", getDetailValue(raw, "chkinrange", "chkinRange", "chkincounter"));
        add("예정 시간", formatDetailTime(getDetailValue(raw, "scheduleDateTime", "schedule_date_time")));
        add("변경 시간", formatDetailTime(getDetailValue(raw, "estimatedDateTime", "estimated_date_time")));
        add("현황", getDetailValue(raw, "remark", "rmk", "status"));
        if (isArrival) {
          add("수하물 수취대", getDetailValue(raw, "carousel", "carouselnumber", "carouselNumber"));
          add("출구", getDetailValue(raw, "exitnumber", "exitNumber", "exit"));
        }
        bodyEl.innerHTML = rows.length
          ? rows.map((r) => `<div class="detail-row"><span class="label">${r.label}</span><span class="value">${r.value}</span></div>`).join("")
          : "<p class=\"empty-state\">표시할 세부 항목이 없습니다.</p>";
      }
      overlay.classList.remove("hidden");
      overlay.setAttribute("aria-hidden", "false");
    }

    function closeFlightDetailModal() {
      const overlay = document.getElementById("flightDetailModalOverlay");
      if (overlay) {
        overlay.classList.add("hidden");
        overlay.setAttribute("aria-hidden", "true");
      }
    }

    function handleSearchClick() {
      const regionSelect = document.getElementById("regionSelect");
      const searchButton = document.getElementById("searchButton");

      const regionValue = regionSelect.value;

      searchButton.disabled = true;
      searchButton.textContent = "검색 중...";

      setTimeout(() => {
        renderResultsForRegion(regionValue);
        searchButton.disabled = false;
        searchButton.textContent = "검색하기";
      }, 200);
    }

    async function handleEnableMaps() {
      const keyInput = document.getElementById("mapsKeyInput");
      const enableBtn = document.getElementById("enableMapsButton");
      const key = keyInput ? keyInput.value : "";

      enableBtn.disabled = true;
      enableBtn.textContent = "활성화 중...";

      try {
        await loadGoogleMapsScript(key);
        setMapsBadge(true);
        setRouteInfo("지도 기능 활성화 완료. 호텔에서 '경로 보기'를 누르면 거리/시간이 표시됩니다.");
      } catch (e) {
        setMapsBadge(false);
        setRouteInfo("지도 기능 활성화 실패. API 키/권한/실행 방식(http://localhost 권장)을 확인해 주세요.");
      } finally {
        enableBtn.disabled = false;
        enableBtn.textContent = "지도 기능 활성화";
      }
    }

    document.addEventListener("DOMContentLoaded", () => {
      const searchButton = document.getElementById("searchButton");
      searchButton.addEventListener("click", handleSearchClick);

      const enableBtn = document.getElementById("enableMapsButton");
      enableBtn.addEventListener("click", handleEnableMaps);

      const modalCloseBtn = document.getElementById("flightDetailModalClose");
      const modalOverlay = document.getElementById("flightDetailModalOverlay");
      if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeFlightDetailModal);
      if (modalOverlay) {
        modalOverlay.addEventListener("click", (e) => {
          if (e.target === modalOverlay) closeFlightDetailModal();
        });
      }

      setMapsBadge(false);
      renderResultsForRegion("bangkok");
