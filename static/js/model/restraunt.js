const restraunts = [
    {
        "slug": "", // Its like a UUID
        "name": "", // Full name of restraunt
        "locale": "", // (E.g. Bukit Bintang)
        "location": "", // (E.g. KL, Selangor)
        "price_range": "", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":[], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"",
        "operation_hour": {
            "monday":[
                { "start": "*START_TIME*", "end": "*END_TIME*" }
            ],
            "tuesday":[
                { "start": "*START_TIME*", "end": "*END_TIME*" }
            ],
            "wednesday":[
                { "start": "*START_TIME*", "end": "*END_TIME*" }
            ],
            "thursday":[
                { "start": "*START_TIME*", "end": "*END_TIME*" }
            ],
            "friday":[
                { "start": "*START_TIME*", "end": "*END_TIME*" }
            ],
            "saturday":[
                { "start": "*START_TIME*", "end": "*END_TIME*" }
            ],
            "sunday":[
                { "start": "*START_TIME*", "end": "*END_TIME*" }
            ],
        },
        "image":"", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            ''
        ],
        "reviews": [
        {
            "username": "",
            "rating": 5, 
            "comment": "",
        },
        {
            "username": "",
            "rating": 3,
            "comment": "",
        }
    ],
    "average_rating": 0, 
    "review_count": 0
    },
    {
        "slug": "nasi_kandar_shaaz", // Its like a UUID
        "name": "Restoran Nasi Kandar Shaaz", // Full name of restraunt
        "locale": "Bandar Sunway", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "1-20", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Malaysian", "Indian", "Mamak"],
        "phone_number":"013-321 3755",
        "operation_hour": {
            "monday":[
                { "start": "0630", "end": "0030" }
            ],
            "tuesday":[
                { "start": "0630", "end": "0030" }
            ],
            "wednesday":[
                { "start": "0630", "end": "0030" }
            ],
            "thursday":[
                { "start": "0630", "end": "0030" }
            ],
            "friday":[
                { "start": "0630", "end": "0030" }
            ],
            "saturday":[
                { "start": "0630", "end": "0030" }
            ],
            "sunday":[
                { "start": "0630", "end": "0030" }
            ],
        },
        "image":"static/img/nasi_kandar_shaaz/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/nasi_kandar_shaaz/main.jpg",
            "static/img/nasi_kandar_shaaz/gallery/1.jpg",
            "static/img/nasi_kandar_shaaz/gallery/2.jpg",
            "static/img/nasi_kandar_shaaz/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Andrian yan",
            "rating": 5, 
            "comment": "Restoran Nasi Kandar Shaaz is my go-to spot for a delicious meal and a great place to meet up with family and friends.",
        },
        {
            "username": "Tee Yeu Leo",
            "rating": 3,
            "comment": "Big spacious outlet with good air ventilation. What impressed me the most about this place was the cleanliness of its toilet.",
        }
    ],
    "average_rating": 4, 
    "review_count": 2
    },
    {
        "slug": "ww_laksa_house", // Its like a UUID
        "name": "WW Laksa House", // Full name of restraunt
        "locale": "Taman Kolam Air", // (E.g. Bukit Bintang)
        "location": "Johor", // (E.g. KL, Selangor)
        "price_range": "1-20", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Malaysian", "Chinese", "Nyonya"],
        "phone_number":"0127032263",
        "operation_hour": {
            "monday":[
                { "start": "0830", "end": "1530" }
            ],
            "tuesday":[
                { "start": "0830", "end": "1530" }
            ],
            "wednesday":[
                { "start": "", "end": "" }
            ],
            "thursday":[
                { "start": "0830", "end": "1530" }
            ],
            "friday":[
                { "start": "0830", "end": "1530" }
            ],
            "saturday":[
                { "start": "0830", "end": "1530" }
            ],
            "sunday":[
                { "start": "0830", "end": "1530" }
            ],
        },
        "image":"static/img/ww_laksa_house/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/ww_laksa_house/main.jpg",
            "static/img/ww_laksa_house/gallery/1.jpg",
            "static/img/ww_laksa_house/gallery/2.jpg",
            "static/img/ww_laksa_house/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Jun How Chew",
            "rating": 5, 
            "comment": "Laksa is rich, balanced and thick more akin to curry laksa commonly found in KL. Cockles are fresh and ingredients can be added as additional portion. Otak2 is moist and the flavours are balanced with no fishy taste nor overpowering santan taste.",
        },
        {
            "username": "Hui Lim",
            "rating": 5,
            "comment": "The business and operation model for this place is very good, they only sell a limited number of foods, noodle soups, laksa, otak, and home cook drinks, and with each of them, they do it very well.",
        },
        {
            "username": "Ray Tan",
            "rating": 3,
            "comment": "An alright bowl of laksa (Rm8 for S without hum). I think their otah(Rm1.20) is nicer though. The gravy is relatively fragrant. Even though weather is hot but the place is quite well ventilated. I don’t feel stuffy at all.",
        }
    ],
    "average_rating": 4.1, 
    "review_count": 3
    },
        {
        "slug": "kin_arai_restaurant_jitra",
        "name": "Kin Arai Restaurant",
        "locale": "Plaza Seri Tunku",
        "location": "Kedah",
        "price_range": "20-40",
        "cuisine":["Thai", "Asian"],
        "phone_number":"0174003387",
        "operation_hour": {
            "monday":[
                { "start": "1600", "end": "2300" }
            ],
            "tuesday":[
                { "start": "1600", "end": "2300" }
            ],
            "wednesday":[
                { "start": "1600", "end": "2300" }
            ],
            "thursday":[
                { "start": "1600", "end": "2300" }
            ],
            "friday":[
                { "start": "", "end": "" }
            ],
            "saturday":[
                { "start": "1600", "end": "2300" }
            ],
            "sunday":[
                { "start": "1600", "end": "2300" }
            ],
        },
        "image":"static/img/kin_arai_restaurant_jitra/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            'static/img/kin_arai_restaurant_jitra/main.jpg',
            'static/img/kin_arai_restaurant_jitra/gallery/1.jpg',
            'static/img/kin_arai_restaurant_jitra/gallery/2.jpg',
            'static/img/kin_arai_restaurant_jitra/gallery/3.jpg'
        ],
        "reviews": [
        {
            "username": "Mohd Zulkifli Hashim",
            "rating": 5, 
            "comment": "Great food 😋 Nice atmosphere but too cold with full air conditioning. Friendly staff and food was served in short time.👍",
        },
        {
            "username": "Husna Shah",
            "rating": 2,
            "comment": "I didn’t expect this restaurant with air conditioning would have so many flies!!!! Really disappointed with the environment. With the price, i expected nice ambiance but this is just a turn off",
        },
        {
            "username": "Iza Nazri",
            "rating": 1,
            "comment": "It's crazy to wait for the food to arrive. I ordered another food, but another food arrived. There are not many people because it is NOT EVEN PEAK HOUR yet, but the service is completely slow. The staff did not help either.",
        },
        {
            "username": "Asyraf Juhari",
            "rating": 5,
            "comment": "the outdoor seating huge, the service and the food was fast, very impressed. First time try their tom kha, im a fan now of their tomkha. Other food also goood, but credit to their service and food timing👍🏼",
        },
        {
            "username": "Nia Happyh",
            "rating": 5,
            "comment": "Must visited restaurant. Very nice food with reasonable price and you must try their tom yam kha.",
        }
    ],
    "average_rating": 4.4, 
    "review_count": 5
    },
    {
        "slug": "restoran_mee_zdin",
        "name": "Restoran Mee Zdin",
        "locale": "Kampung Tanjong Buloh",
        "location": "Perlis",
        "price_range": "1-20",
        "cuisine":["Malaysian", "Noodles", "Mamak", "Northern Malay"],
        "phone_number":"0195521240",
        "operation_hour": {
            "monday":[
                { "start": "0930", "end": "1930" }
            ],
            "tuesday":[
                { "start": "0930", "end": "1930" }
            ],
            "wednesday":[
                { "start": "0930", "end": "1930" }
            ],
            "thursday":[
                { "start": "0930", "end": "1930" }
            ],
            "friday":[
                { "start": "0930", "end": "1930" }
            ],
            "saturday":[
                { "start": "0930", "end": "1930" }
            ],
            "sunday":[
                { "start": "", "end": "" }
            ]
        },
        "image":"static/img/restoran_mee_zdin/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            'static/img/restoran_mee_zdin/main.jpg',
            'static/img/restoran_mee_zdin/gallery/1.jpg',
            'static/img/restoran_mee_zdin/gallery/2.jpg',
            'static/img/restoran_mee_zdin/gallery/3.jpg'
        ],
        "reviews": [
        {
            "username": "atha",
            "rating": 5, 
            "comment": "This restaurant offers Northern Region food cuisine which is Soup based food. The soup is good and delicious. The atmosphere inside the restaurant is so calm as they have air conditioning inside the restaurant, while the food is being cook outside. The service is fast. The restaurant use creativity by stick their menu on the table and we need to write on the paper to order. This restaurant have a problem with parking space which is (maybe) not a big problems!",
        },
        {
            "username": "shazana fazli",
            "rating": 5,
            "comment": "Recommend their mi goreng mamak. Big portion and delicious. Moi sup also good. Price is standard. Not too cheap not too pricey"
        },
        {
            "username": "Sopinot Man",
            "rating": 4,
            "comment": "",
        },
        {
            "username": "Mimie Rudin",
            "rating": 3,
            "comment": "I like to come here to buy moi. But I bought kungfu koteaw. The sauce has too much onion, you can reduce it later. The eggs are not dry and not cut. It's like scrambled eggs, now you can make them dry by adding corn flour mixture. I'm also a trader. I'll accept it to increase business.",
        }
    ],
    "average_rating": 4.4, 
    "review_count": 4
    },
]

