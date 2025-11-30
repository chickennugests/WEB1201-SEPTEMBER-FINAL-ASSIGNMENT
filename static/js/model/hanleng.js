const restraunts = [
    {
        "slug": "2013_seafood_restaurant_bukit_raja", // Its like a UUID
        "name": "2013 Seafood Restaurant - Bukit Raja", // Full name of restraunt
        "locale": "Bandar Bukit Raja", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "20-215+", // (E.g. RM1–20, 20-60, 60-115, 115-140, 140>)
        "cuisine": ["Chinese", "Seafood", "Mamak"],
        "phone_number": " 012-974 2013",
        "operation_hour": {
            "monday": [
                { "start": "1115", "end": "2230" }
            ],
            "tuesday": [
                { "start": "1115", "end": "2230" }
            ],
            "wednesday": [
                { "start": "1115", "end": "2230" }
            ],
            "thursday": [
                { "start": "1115", "end": "2230" }
            ],
            "friday": [
                { "start": "1115", "end": "2230" }
            ],
            "saturday": [
                { "start": "1115", "end": "2230" }
            ],
            "sunday": [
                { "start": "1115", "end": "2230" }
            ],
        },
        "image": "static/img/2013_seafood_restaurant_bukit_raj/main.jpg", // Main FOOTER image of Restraunt
        "gallery": [ // Additional image of Restraunt
            "static/img/2013_seafood_restaurant_bukit_raja/main.jpg",
            "static/img/2013_seafood_restaurant_bukit_raja/gallery/1.jpg",
            "static/img/2013_seafood_restaurant_bukit_raja/gallery/2.jpg",
            "static/img/2013_seafood_restaurant_bukit_raja/gallery/3.jpg"

        ],
        "reviews": [
            {
                "username": "Alicia Lee",
                "rating": 5,
                "comment": "上菜很快 食物都不错吃 ."
            },
            {
                "username": "Cheng46",
                "rating": 3,
                "comment": "B第一次来这里吃晚餐印象非常深刻招牌冰糖醋里脊真的非常惊艳——外脆里嫩鲜嫩多汁。独特的卖相和绝佳的口味搭配绝对不容错过"
            },
            {
                "username": "Faridah Binti Mohd",
                "rating": 5,
                "comment": "环境不错，服务也很好，食物也好吃，价格合理"
            },
            {
                "username": "Jason Tan",
                "rating": 5,
                "comment": "一如既往的好吃，服务也很好，推荐给大家"
            },
            {
                "username": "Siti Nurhaliza",
                "rating": 4,
                "comment": "食物新鲜美味，环境舒适，是个聚餐的好地方"
            }

        ],
        "average_rating": 4.9,
        "review_count": 5
    },
    {
        "slug": "my_burgerlab-sunwayuni", // Its like a UUID
        "name": "My BurgerLab-Sunway Uni", // Full name of restraunt
        "locale": "Bandar Sunway", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-115, 115-140, 140>)
        "cuisine": ["Burger", "Western", "Halal"],
        "phone_number": " 016-220 9361",
        "operation_hour": {
            "monday": [
                { "start": "1315", "end": "2245" }
            ],
            "tuesday": [
                { "start": "1315", "end": "2245" }
            ],
            "wednesday": [
                { "start": "1315", "end": "2245" }
            ],
            "thursday": [
                { "start": "1315", "end": "2245" }
            ],
            "friday": [
                { "start": "1315", "end": "2245" }
            ],
            "saturday": [
                { "start": "1315", "end": "2245" }
            ],
            "sunday": [
                { "start": "1315", "end": "2245" }
            ],
        },
        "image": "static/img/my_burgerlab_sunwayuni/main.jpg", // Main FOOTER image of Restraunt
        "gallery": [ // Additional image of Restraunt
            "static/img/my_burgerlab_sunwayuni/main.jpg",
            "static/img/my_burgerlab_sunwayuni/gallery/1.jpg",
            "static/img/my_burgerlab_sunwayuni/gallery/2.jpg",
            "static/img/my_burgerlab_sunwayuni/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "PT",
                "rating": 5,
                "comment": "Great cook on the burger patties. Medium well, nice sear outside and pinkish inside the way it should be ."
            },
            {
                "username": "Antoinette Emmanuel",
                "rating": 5,
                "comment": "This was our first time at myBurgerLab. We were welcomed warmly by the crew! We asked for recommendations, we went with them and we were not disappointed"
            },
            {
                "username": "紀ケネス",
                "rating": 2,
                "comment": "Used to visit this place before covid and always highly regarded their burgers. Ordered chuck norris and ayam kau hijau this tim"
            },
            {
                "username": "Ignatius K",
                "rating": 5,
                "comment": "Ah, myBurgerLab  where burger dreams are sandwiched between inky black buns and juicy, unapologetically pink patties"
            },
            {
                "username": "daniel kiruben",
                "rating": 3,
                "comment": "30 rm for this burger. Patties are very thin. Bun very thick and not so juicy. They’ll put a lot of big sized mushroom inside to make the burger look very thick but it’s actually air. Won’t go again but worth a try if you’re around the area"
            }

        ],
        "average_rating": 4.4,
        "review_count": 5
    },
    {
        "slug": "ipoh_tuck_kee", // Its like a UUID
        "name": "Ipoh Tuck Kee", // Full name of restraunt
        "locale": "Taman Jubilee", // (E.g. Bukit Bintang)
        "location": "Perak", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-115, 115-140, 140>)
        "cuisine": ["Chinese", "Non-Halal"],
        "phone_number": " -",
        "operation_hour": {
            "monday": [
                { "start": "1115", "end": "2130" }
            ],
            "tuesday": [
                { "start": "1115", "end": "2130" }
            ],
            "wednesday": [
                { "start": "1115", "end": "2130" }
            ],
            "thursday": [
                { "start": "1115", "end": "2130" }
            ],
            "friday": [
                { "start": "1115", "end": "2130" }
            ],
            "saturday": [
                { "start": "1115", "end": "2130" }
            ],
            "sunday": [
                { "start": "1115", "end": "2130" }
            ],
        },
        "image": "static/img/ipoh_tuck_kee/main.jpg", // Main FOOTER image of Restraunt
        "gallery": [ // Additional image of Restraunt
            "static/img/ipoh_tuck_kee/main.jpg",
            "static/img/ipoh_tuck_kee/gallery/1.jpg",
            "static/img/ipoh_tuck_kee/gallery/2.jpg",
            "static/img/ipoh_tuck_kee/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "PT",
                "rating": 5,
                "comment": "Great cook on the burger patties. Medium well, nice sear outside and pinkish inside the way it should be ."
            },
            {
                "username": "Antoinette Emmanuel",
                "rating": 5,
                "comment": "This was our first time at myBurgerLab. We were welcomed warmly by the crew! We asked for recommendations, we went with them and we were not disappointed"
            },
            {
                "username": "紀ケネス",
                "rating": 2,
                "comment": "Used to visit this place before covid and always highly regarded their burgers. Ordered chuck norris and ayam kau hijau this tim"
            },
            {
                "username": "Ignatius K",
                "rating": 5,
                "comment": "Ah, myBurgerLab  where burger dreams are sandwiched between inky black buns and juicy, unapologetically pink patties"
            },
            {
                "username": "daniel kiruben",
                "rating": 3,
                "comment": "30 rm for this burger. Patties are very thin. Bun very thick and not so juicy. They’ll put a lot of big sized mushroom inside to make the burger look very thick but it’s actually air. Won’t go again but worth a try if you’re around the area"
            }

        ],
        "average_rating": 3.8,
        "review_count": 5
    },
    {
        "slug": "wheelers_penang",
        "name": "WHEELER'S CAFE & BAR",
        "locale": "George Town",
        "location": "Penang",
        "price_range": "20-60",
        "cuisine": ["Western", "Fusion", "Coffee"],
        "phone_number": "019-524 7703",
        "operation_hour": {
            "monday": [
                { "start": "1115", "end": "1515" }
            ],
            "tuesday": [
                { "start": "1115", "end": "1515" }
            ],
            "wednesday": [
                { "start": "1115", "end": "1515" }
            ],
            "thursday": [
                { "start": "1115", "end": "1515" }
            ],
            "friday": [
                { "start": "1115", "end": "1515" }
            ],
            "saturday": [
                { "start": "1115", "end": "1515" }
            ],
            "sunday": [
                { "start": "1115", "end": "1515" }
            ]
        },
        "image": "static/img/wheelers_penang/main.jpg",
        "gallery": [
            "static/img/wheelers_penang/main.jpg",
            "static/img/wheelers_penang/gallery/1.jpg",
            "static/img/wheelers_penang/gallery/2.jpg",
            "static/img/wheelers_penang/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "Karine_99",
                "rating": 5,
                "comment": "The carbonara with truffle oil is really good! Also ordered the charcoal Hawaiian pizza, thin crust and very satisfying. A cafe I would definitely revisit."
            },
            {
                "username": "Williams Yee",
                "rating": 4,
                "comment": "Love the environment and the vibe here. The grapefruit cold brew is surprisingly interesting and refreshing."
            },
            {
                "username": "SmartDory",
                "rating": 5,
                "comment": "You have to try the Espresso Chicken! It sounds weird to put coffee sauce on chicken, but it is creamy, bittersweet, and totally works. My favorite dish here."
            },
            {
                "username": "Bernie Chin",
                "rating": 4,
                "comment": "Very big portions. If you are not a big eater, it is advisable to share. The flat white isn't great, but the cold brew is above average."
            },
            {
                "username": "Yong Chieh",
                "rating": 4,
                "comment": "Located at Love Lane with a parking lot next door (RM5 per entry). Prices are reasonable for the standard, and the pasta tastes good."
            }
        ],
        "average_rating": 4.4,
        "review_count": 5
    },
    {
        "slug": "heun_kee_claypot_chicken_rice",
        "name": "Heun Kee Claypot Chicken Rice (Pudu)",
        "locale": "Pudu",
        "location": "Kuala Lumpur",
        "price_range": "20-40",
        "cuisine": ["Malaysian", "Chinese", "Non-Halal"],
        "phone_number": "+6018-398 6678",
        "operation_hour": {
            "monday": [
                { "start": "1115", "end": "2115" }
            ],
            "tuesday": [
                { "start": "1115", "end": "2115" }
            ],
            "wednesday": [
                { "start": "1115", "end": "2115" }
            ],
            "thursday": [
                { "start": "1115", "end": "2115" }
            ],
            "friday": [
                { "start": "1115", "end": "2115" }
            ],
            "saturday": [
                { "start": "1115", "end": "2115" }
            ],
            "sunday": [
                { "start": "1115", "end": "2115" }
            ]
        },
        "image": "static/img/heun_kee_claypot_chicken_rice/main.jpg",
        "gallery": [
            "static/img/heun_kee_claypot_chicken_rice/main.jpg",
            "static/img/heun_kee_claypot_chicken_rice/gallery/1.jpg",
            "static/img/heun_kee_claypot_chicken_rice/gallery/2.jpg",
            "static/img/heun_kee_claypot_chicken_rice/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "FoodieKL",
                "rating": 5,
                "comment": "The best claypot chicken rice cooked over charcoal! The rice is crispy at the bottom, and the chicken is tender and well-marinated."
            },
            {
                "username": "PuduLocal",
                "rating": 4,
                "comment": "Authentic taste, though the location is a bit hidden under the bridge. Always a queue, but worth the wait for the smokey flavor."
            },
            {
                "username": "TravelGourmet",
                "rating": 5,
                "comment": "A true Malaysian street food experience. Don't skip the extra salted fish and Chinese sausage."
            }
        ],
        "average_rating": 4.6,
        "review_count": 3
    },
    {
        "slug": "pulp_cafe_bangsar",
        "name": "PULP Cafe by Papa Palheta",
        "locale": "Bangsar",
        "location": "Kuala Lumpur",
        "price_range": "20-60",
        "cuisine": ["Cafe", "Coffee Roastery", "Western"],
        "phone_number": "03-2282 1192",
        "operation_hour": {
            "monday": [
                { "start": "0730", "end": "1500" }
            ],
            "tuesday": [
                { "start": "0730", "end": "1500" }
            ],
            "wednesday": [
                { "start": "0730", "end": "1500" }
            ],
            "thursday": [
                { "start": "0730", "end": "1500" }
            ],
            "friday": [
                { "start": "0730", "end": "1500" }
            ],
            "saturday": [
                { "start": "0730", "end": "1500" }
            ],
            "sunday": [
                { "start": "0730", "end": "1500" }
            ]
        },
        "image": "static/img/pulp_cafe_bangsar/main.jpg",
        "gallery": [
            "static/img/pulp_cafe_bangsar/main.jpg",
            "static/img/pulp_cafe_bangsar/gallery/1.jpg",
            "static/img/pulp_cafe_bangsar/gallery/2.jpg",
            "static/img/pulp_cafe_bangsar/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "CoffeeSnob",
                "rating": 5,
                "comment": "Excellent specialty coffee, especially their single-origin pours. The industrial-themed space is perfect for a work session."
            },
            {
                "username": "JaneDoe",
                "rating": 4,
                "comment": "Great Nitro Cold Brew and a very pleasant, chill atmosphere. Food options are decent but the coffee is the star."
            },
            {
                "username": "DigitalNomad",
                "rating": 4,
                "comment": "Housed in a former printing factory, the vibe is unique. Fast WiFi, good place to spend a Sunday afternoon."
            }
        ],
        "average_rating": 4.3,
        "review_count": 3
    },

    {
        "slug": "sri_nirwana_maju",
        "name": "Sri Nirwana Maju",
        "locale": "Bangsar",
        "location": "Selangor",
        "price_range": "20-40",
        "cuisine": ["Indian", "South Indian"],
        "phone_number": "03-2287 8445",
        "operation_hour": {
            "monday": [
                { "start": "1000", "end": "2200" }
            ],
            "tuesday": [
                { "start": "1000", "end": "2200" }
            ],
            "wednesday": [
                { "start": "1000", "end": "2200" }
            ],
            "thursday": [
                { "start": "1000", "end": "2200" }
            ],
            "friday": [
                { "start": "1000", "end": "2200" }
            ],
            "saturday": [
                { "start": "1000", "end": "2200" }
            ],
            "sunday": [
                { "start": "1000", "end": "2200" }
            ]
        },
        "image": "static/img/sri_nirwana_maju/main.jpg",
        "gallery": [
            "static/img/sri_nirwana_maju/main.jpg",
            "static/img/sri_nirwana_maju/gallery/1.jpg",
            "static/img/sri_nirwana_maju/gallery/2.jpg",
            "static/img/sri_nirwana_maju/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "BananaLeafKing",
                "rating": 5,
                "comment": "The best banana leaf rice in the Klang Valley, hands down. Their fried bitter gourd and crab curry are phenomenal."
            },
            {
                "username": "KLFoodie",
                "rating": 4,
                "comment": "Always crowded, but the queue moves fast. The rice is hot and the curries are fragrant. The service staff is quick."
            },
            {
                "username": "SpicyEater",
                "rating": 5,
                "comment": "Beware, their curries pack a punch! Authentically spicy and rich. I recommend mixing the fish and chicken curries."
            },
            {
                "username": "VeggieOption",
                "rating": 4,
                "comment": "Good vegetarian options, especially the vegetable sets. It's a bit hectic but the food quality is consistent."
            },
            {
                "username": "TravelGuru",
                "rating": 5,
                "comment": "A true Malaysian experience. Sitting elbow-to-elbow, eating with your hands. Excellent value for the amazing taste."
            },
            {
                "username": "LocalDiner",
                "rating": 3,
                "comment": "The food is great, but the parking situation is terrible. It's best to come during off-peak hours to avoid the rush."
            }
        ],
        "average_rating": 4.3,
        "review_count": 6
    },
    {
        "slug": "restoran_kapitan_penang",
        "name": "Restoran Kapitan",
        "locale": "Little India, George Town",
        "location": "Penang",
        "price_range": "20-40",
        "cuisine": ["Indian", "North Indian"],
        "phone_number": "04-264 4596",
        "operation_hour": {
            "monday": [
                { "start": "0700", "end": "2330" }
            ],
            "tuesday": [
                { "start": "0700", "end": "2330" }
            ],
            "wednesday": [
                { "start": "0700", "end": "2330" }
            ],
            "thursday": [
                { "start": "0700", "end": "2330" }
            ],
            "friday": [
                { "start": "0700", "end": "2330" }
            ],
            "saturday": [
                { "start": "0700", "end": "2330" }
            ],
            "sunday": [
                { "start": "0700", "end": "2330" }
            ]
        },
        "image": "static/img/restoran_kapitan_penang/main.jpg",
        "gallery": [
            "static/img/restoran_kapitan_penang/main.jpg",
            "static/img/restoran_kapitan_penang/gallery/1.jpg",
            "static/img/restoran_kapitan_penang/gallery/2.jpg",
            "static/img/restoran_kapitan_penang/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "TandooriFan",
                "rating": 5,
                "comment": "Their Tandoori Chicken is smoky and perfectly marinated. Paired with the Garlic Naan, it’s unbeatable."
            },
            {
                "username": "PenangEater",
                "rating": 4,
                "comment": "Known for the Claypot Biryani. It's a huge portion and the rice is incredibly aromatic. Get the one with mutton."
            },
            {
                "username": "NightCrawler",
                "rating": 4,
                "comment": "Great place for a late-night supper. The Maggi Goreng is surprisingly good and comforting."
            },
            {
                "username": "ChuliaStreetGuru",
                "rating": 5,
                "comment": "A staple in Little India. Clean, air-conditioned, and serves a wide variety of North Indian dishes that hit the spot."
            },
            {
                "username": "ValueHunter",
                "rating": 3,
                "comment": "Prices are slightly on the higher side compared to other mamaks, but the quality of the Tandoor items justifies it."
            },
            {
                "username": "FamilyTrip",
                "rating": 4,
                "comment": "Friendly service and a good environment for families. The kids loved the cheese naan and butter chicken."
            }
        ],
        "average_rating": 4.2,
        "review_count": 6
    },
    {
        "slug": "chakra_restaurant_jb",
        "name": "Chakra Restaurant",
        "locale": "Kampung Bahru, JB",
        "location": "Johor",
        "price_range": "60-100",
        "cuisine": ["Indian", "Fine Dining"],
        "phone_number": "07-223 9898",
        "operation_hour": {
            "monday": [
                { "start": "1100", "end": "2200" }
            ],
            "tuesday": [
                { "start": "1100", "end": "2200" }
            ],
            "wednesday": [
                { "start": "1100", "end": "2200" }
            ],
            "thursday": [
                { "start": "1100", "end": "2200" }
            ],
            "friday": [
                { "start": "1100", "end": "2200" }
            ],
            "saturday": [
                { "start": "1100", "end": "2200" }
            ],
            "sunday": [
                { "start": "1100", "end": "2200" }
            ]
        },
        "image": "static/img/chakra_restaurant_jb/main.jpg",
        "gallery": [
            "static/img/chakra_restaurant_jb/main.jpg",
            "static/img/chakra_restaurant_jb/gallery/1.jpg",
            "static/img/chakra_restaurant_jb/gallery/2.jpg",
            "static/img/chakra_restaurant_jb/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "JB_NorthIndian",
                "rating": 5,
                "comment": "Outstanding North Indian food in a beautiful colonial bungalow setting. The Butter Chicken is creamy perfection."
            },
            {
                "username": "FineDiner",
                "rating": 5,
                "comment": "The ambience is first-class, perfect for a date or business dinner. The staff are attentive and the presentation is excellent."
            },
            {
                "username": "BriyaniLover",
                "rating": 4,
                "comment": "The Briyani is very flavourful and authentic. Portions are generous. It's a bit pricey, but worth it for a treat."
            },
            {
                "username": "CurryConnoisseur",
                "rating": 4,
                "comment": "Tried the Chettinad Fish Head Curry and it was superb—thick and spicy. Excellent distinct flavours in all the curries."
            },
            {
                "username": "SouthIndianMiss",
                "rating": 3,
                "comment": "Mostly North Indian cuisine, which is great, but South Indian options are limited. Still, the quality is high."
            },
            {
                "username": "WeekendExplorer",
                "rating": 5,
                "comment": "Came from Singapore for lunch. The whole experience, from parking guidance to table service, was exemplary."
            }
        ],
        "average_rating": 4.3,
        "review_count": 6
    },

    {
        "slug": "miga_korean_bbq_penang",
        "name": "Miga Korean BBQ",
        "locale": "Jalan Tanjung Tokong",
        "location": "Penang",
        "price_range": "60-100",
        "cuisine": ["Korean", "BBQ", "Non-Halal"],
        "phone_number": "04-890 5511",
        "operation_hour": {
            "monday": [
                { "start": "1130", "end": "2200" }
            ],
            "tuesday": [
                { "start": "1130", "end": "2230" }
            ],
            "wednesday": [
                { "start": "1130", "end": "2230" }
            ],
            "thursday": [
                { "start": "1130", "end": "2230" }
            ],
            "friday": [
                { "start": "1130", "end": "2230" }
            ],
            "saturday": [
                { "start": "1130", "end": "2230" }
            ],
            "sunday": [
                { "start": "1130", "end": "2230" }
            ]
        },
        "image": "static/img/miga_korean_bbq_penang/main.jpg",
        "gallery": [
            "static/img/miga_korean_bbq_penang/main.jpg",
            "static/img/miga_korean_bbq_penang/gallery/1.jpg",
            "static/img/miga_korean_bbq_penang/gallery/2.jpg",
            "static/img/miga_korean_bbq_penang/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "PenangBBQLover",
                "rating": 5,
                "comment": "Premium cuts of meat and fantastic service where they cook the meat perfectly for you. The marbled beef is worth the price."
            },
            {
                "username": "DateNightPenang",
                "rating": 5,
                "comment": "Luxurious BBQ set and great cocktails. The ambiance is cozy and modern, perfect for a nice date night."
            },
            {
                "username": "KoreanExpat",
                "rating": 4,
                "comment": "Very authentic taste, especially the *Banchan* (side dishes) which are frequently refilled and taste homemade. Best Kimchi Jjigae in Penang."
            },
            {
                "username": "FamilyFeast",
                "rating": 4,
                "comment": "A bit on the expensive side for a family, but the quality of the pork belly (*Samgyupsal*) and complimentary steamed egg makes it a treat."
            },
            {
                "username": "TasteTester",
                "rating": 3,
                "comment": "Service was prompt, but the ventilation wasn't the best—left smelling strongly of smoke. Meat quality was excellent though."
            },
            {
                "username": "WeekendDiner",
                "rating": 5,
                "comment": "Tried their Bibimbap and Seafood Pancake when I wasn't in the mood for BBQ, and both were delicious. Highly recommend the *Pajeon*."
            }
        ],
        "average_rating": 4.3,
        "review_count": 1550
    },
    {
        "slug": "nam_moon_korean_bbq_jb",
        "name": "Nam Moon Korean BBQ",
        "locale": "Taman Pelangi",
        "location": "Johor",
        "price_range": "20-60",
        "cuisine": ["Korean", "BBQ", "Non-Halal"],
        "phone_number": "07-331 5573",
        "operation_hour": {
            "monday": [
                { "start": "1130", "end": "2200" }
            ],
            "tuesday": [
                { "start": "1130", "end": "2230" }
            ],
            "wednesday": [
                { "start": "1130", "end": "2230" }
            ],
            "thursday": [
                { "start": "1130", "end": "2230" }
            ],
            "friday": [
                { "start": "1130", "end": "2230" }
            ],
            "saturday": [
                { "start": "1130", "end": "2230" }
            ],
            "sunday": [
                { "start": "1130", "end": "2230" }
            ]
        },
        "image": "static/img/nam_moon_korean_bbq_jb/main.jpg",
        "gallery": [
            "static/img/nam_moon_korean_bbq_jb/main.jpg",
            "static/img/nam_moon_korean_bbq_jb/gallery/1.jpg",
            "static/img/nam_moon_korean_bbq_jb/gallery/2.jpg",
            "static/img/nam_moon_korean_bbq_jb/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "JBFoodGuide",
                "rating": 5,
                "comment": "A true hidden gem run by a Korean family. The in-house crafted *Banchan* and the spicy squid (*Ojinguh Bokum*) are incredibly authentic."
            },
            {
                "username": "SingaporeanDiner",
                "rating": 4,
                "comment": "Worth the drive across the causeway. We ordered the Kalbisal and Samgyupsal set. Excellent quality meat with generous portions."
            },
            {
                "username": "ColdNoodleFan",
                "rating": 5,
                "comment": "Their *Mul Nangmyun* (cold noodles) is perfectly refreshing for the hot weather. It's a must-order every time I visit."
            },
            {
                "username": "RegularCustomer",
                "rating": 4,
                "comment": "They've been here for years, and the quality hasn't dropped. The charcoal imparts a beautiful smoky flavour to the meat. Very family-friendly."
            },
            {
                "username": "MakgulliLover",
                "rating": 5,
                "comment": "One of the few places that serve house-made *Makgulli* (rice wine). It pairs perfectly with the fatty pork belly. A truly satisfying meal."
            },
            {
                "username": "FirstTimer",
                "rating": 3,
                "comment": "The dining area is a little basic, but the food speaks for itself. The *Japchae* was slightly oily, but the BBQ meat was fantastic."
            }
        ],
        "average_rating": 44,
        "review_count": 6
    },
    {
        "slug": "kneading_peace_cafe_melaka",
        "name": "Kneading Peace Cafe",
        "locale": "Kampung Dua",
        "location": "Melaka",
        "price_range": "20-50",
        "cuisine": ["Vegan", "Western", "Bakery"],
        "phone_number": "+6017-223 5339",
        "operation_hour": {
            "monday": [
                { "start": "0900", "end": "1700" }
            ],
            "tuesday": [
                { "start": "0900", "end": "1700" }
            ],
            "wednesday": [
                { "start": "0900", "end": "1700" }
            ],
            "thursday": [
                { "start": "0900", "end": "1700" }
            ],
            "friday": [
                { "start": "0900", "end": "1700" }
            ],
            "saturday": [
                { "start": "0900", "end": "1700" }
            ],
            "sunday": [
                { "start": "0900", "end": "1700" }
            ]
        },
        "image": "static/img/kneading_peace_cafe_melaka/main.jpg",
        "gallery": [
            "static/img/kneading_peace_cafe_melaka/main.jpg",
            "static/img/kneading_peace_cafe_melaka/gallery/1.jpg",
            "static/img/kneading_peace_cafe_melaka/gallery/2.jpg",
            "static/img/kneading_peace_cafe_melaka/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "MelakaVegan",
                "rating": 5,
                "comment": "100% vegan and supports a great cause! The vegan pizza with house-made cheese is genuinely delicious, and the cakes are a highlight."
            },
            {
                "username": "JonkerExplorer",
                "rating": 4,
                "comment": "A quiet oasis near Jonker Street. Great coffee with oat milk and the pastries are fresh. A little pricier but worth it for the quality."
            },
            {
                "username": "DigitalNomadMY",
                "rating": 4,
                "comment": "Lovely atmosphere for working. Tried the rotating weekly special (a vegan rendang), which was rich and flavourful. Great mission, too."
            },
            {
                "username": "DessertHunter",
                "rating": 5,
                "comment": "The Chocolate Lava Cake is incredible and completely plant-based. You would never know! They close early, so plan for lunch or afternoon tea."
            },
            {
                "username": "CleanEater",
                "rating": 4,
                "comment": "Wholesome, healthy food without any artificial stuff. I wish they were open on Sundays, but the Saturday brunch menu is excellent."
            },
            {
                "username": "LocalSupport",
                "rating": 5,
                "comment": "Supporting local community while serving amazing food. The staff are incredibly friendly and the handmade pasta is top-notch."
            }
        ],
        "average_rating": 4.5,
        "review_count": 550
    },
    {
        "slug": "living_seed_vegetarian_kk",
        "name": "Living Seed Vegetarian Restaurant",
        "locale": "Suria Sabah Mall",
        "location": "Sabah",
        "price_range": "15-35",
        "cuisine": ["Vegetarian", "Vegan", "Chinese", "Malaysian"],
        "phone_number": "+6016-832 9993",
        "operation_hour": {
            "monday": [
                { "start": "1000", "end": "2200" }
            ],
            "tuesday": [
                { "start": "1000", "end": "2200" }
            ],
            "wednesday": [
                { "start": "1000", "end": "2200" }
            ],
            "thursday": [
                { "start": "1000", "end": "2200" }
            ],
            "friday": [
                { "start": "1000", "end": "2200" }
            ],
            "saturday": [
                { "start": "1000", "end": "2200" }
            ],
            "sunday": [
                { "start": "1000", "end": "2200" }
            ]
        },
        "image": "static/img/living_seed_vegetarian_kk/main.jpg",
        "gallery": [
            "static/img/living_seed_vegetarian_kk/main.jpg",
            "static/img/living_seed_vegetarian_kk/gallery/1.jpg",
            "static/img/living_seed_vegetarian_kk/gallery/2.jpg",
            "static/img/living_seed_vegetarian_kk/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "KK_Vegan",
                "rating": 4,
                "comment": "Excellent value for money, especially their *Chap Fan* (mixed rice). The selection of vegetable dishes is huge, and many options are clearly vegan."
            },
            {
                "username": "BorneoFoodie",
                "rating": 5,
                "comment": "Located in a food court with a fantastic view of the water! Their mock meat dishes are surprisingly good, especially the 'Sweet & Sour Chicken' substitute."
            },
            {
                "username": "BudgetEater",
                "rating": 5,
                "comment": "Cheap, fast, and satisfying. Perfect for lunch when shopping in Suria Sabah. The Curry Noodles are a must-try for a spicy kick."
            },
            {
                "username": "TouristSpotter",
                "rating": 3,
                "comment": "It's a typical vegetarian hawker stall setup—nothing fancy, but the food is honest and clean. Good if you need a quick, reliable plant-based meal."
            },
            {
                "username": "HealthConscious",
                "rating": 4,
                "comment": "Offers brown rice and plenty of simple stir-fried greens, which is hard to find sometimes. They are very accommodating if you specify no egg/dairy."
            },
            {
                "username": "FamilyTripKK",
                "rating": 4,
                "comment": "A great, no-fuss place to feed the family quickly. Everyone found something they liked, from the fried noodles to the simple soup dishes."
            }
        ],
        "average_rating": 4.1,
        "review_count": 6
    },
    {
        "slug": "al_dente_melaka",
        "name": "Al Dente Restaurant",
        "locale": "Taman Kota Laksamana",
        "location": "Melaka",
        "price_range": "20-60",
        "cuisine": ["Italian", "Halal"],
        "phone_number": "06-281 9900",
        "operation_hour": {
            "monday": [
                { "start": "1200", "end": "2200" }
            ],
            "tuesday": [
                { "start": "1200", "end": "2200" }
            ],
            "wednesday": [
                { "start": "1200", "end": "2200" }
            ],
            "thursday": [
                { "start": "1200", "end": "2200" }
            ],
            "friday": [
                { "start": "1200", "end": "2200" }
            ],
            "saturday": [
                { "start": "1200", "end": "2200" }
            ],
            "sunday": [
                { "start": "1200", "end": "2200" }

            ]
        },
        "image": "static/img/al_dente_melaka/main.jpg",
        "gallery": [
            "static/img/al_dente_melaka/main.jpg",
            "static/img/al_dente_melaka/gallery/1.jpg",
            "static/img/al_dente_melaka/gallery/2.jpg",
            "static/img/al_dente_melaka/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "MelakaFoodie",
                "rating": 5,
                "comment": "Fantastic Turkish breakfast platter here, very generous portion sizes and everything is fresh. The bread is superb."
            },
            {
                "username": "KebabHunter",
                "rating": 4,
                "comment": "Ordered the Chicken Kebab set and it was delicious and juicy. They offer good lunch sets which are great value."
            },
            {
                "username": "TouristSpot",
                "rating": 4,
                "comment": "A reliable place for Halal Middle Eastern food in Melaka. The staff are friendly and the atmosphere is relaxed."
            },
            {
                "username": "DessertFan",
                "rating": 5,
                "comment": "The Turkish coffee and *Baklava* are authentic and a must-try combination to end the meal."
            },
            {
                "username": "LocalDiner",
                "rating": 3,
                "comment": "The soup of the day was excellent, but my main dish took a little long to arrive. Overall, a good experience though."
            },
            {
                "username": "FamilyEater",
                "rating": 4,
                "comment": "The mixed platter for 4 people is worth it. It gives you a great taste of their best grilled meats and dips."
            }
        ],
        "average_rating": 4.2,
        "review_count": 6
    },
    {
        "slug": "hadramout_paradise_restaurant",
        "name": "Hadramout Paradise Restaurant",
        "locale": "Ja;ln Lim Bo Seng Ipoh",
        "location": "Perak",
        "price_range": "20-50",
        "cuisine": ["Turkish", "Persian", "Halal"],
        "phone_number": "011-1114 0030",
        "operation_hour": {
            "monday": [
                { "start": "1100", "end": "0000" }
            ],
            "tuesday": [
                { "start": "1100", "end": "0000" }
            ],
            "wednesday": [
                { "start": "1100", "end": "0000" }
            ],
            "thursday": [
                { "start": "1100", "end": "0000" }
            ],
            "friday": [
                { "start": "1100", "end": "0000" }
            ],
            "saturday": [
                { "start": "1100", "end": "0000" }
            ],
            "sunday": [
                { "start": "1100", "end": "0000" }
            ]
        },
        "image": "static/img/hadramout_paradise_restaurant/main.jpg",
        "gallery": [
            "static/img/hadramout_paradise_restaurant/main.jpg",
            "static/img/hadramout_paradise_restaurant/gallery/1.jpg",
            "static/img/hadramout_paradise_restaurant/gallery/2.jpg",
            "static/img/hadramout_paradise_restaurant/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "IpohDiner",
                "rating": 5,
                "comment": "Excellent grilled fish and the most tender lamb chops. The restaurant ambiance is spacious and clean."
            },
            {
                "username": "PersianLover",
                "rating": 4,
                "comment": "They offer a mix of Turkish and Persian dishes. The Persian *Chelo Kebab* is highly recommended. Great for something different in Ipoh."
            },
            {
                "username": "DateNightPerak",
                "rating": 4,
                "comment": "Good place for a slightly upscale meal. The *Mezze Platter* starter is a must-order with fresh pita bread."
            },
            {
                "username": "GrillMaster",
                "rating": 5,
                "comment": "The charcoal grilling gives the meat a lovely smoky depth. The owner is often around to ensure customer satisfaction."
            },
            {
                "username": "ValueSeeker",
                "rating": 3,
                "comment": "It can be a little pricey compared to local food stalls, but the quality of ingredients is evident. Good place for large groups."
            },
            {
                "username": "ForeignVisitor",
                "rating": 4,
                "comment": "Friendly staff who were happy to explain the menu items. The lentil soup and fresh salad were perfect after a long day of touring."
            }
        ],
        "average_rating": 4.2,
        "review_count": 6
    }
]

