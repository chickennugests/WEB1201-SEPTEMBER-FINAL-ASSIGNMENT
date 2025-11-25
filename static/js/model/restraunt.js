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
        "cuisine":["Malaysian", "Indian", "Mamak", "Halal", "Asian"],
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
        "cuisine":["Malaysian", "Chinese", "Nyonya", "Asian"],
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
        "price_range": "20-60",
        "cuisine":["Thai", "Asian", "Halal"],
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
        "cuisine":["Malaysian", "Mamak", "Northern Malay", "Halal", "Asian"],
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
    {
        "slug": "bvlgavilla_restaurant",
        "name": "BVLGANVILLA RESTAURANT",
        "locale": "Kuching",
        "location": "Sarawak",
        "price_range": "20-60",
        "cuisine": ["Western", "Asian-Western Fusion", "Asian", "Pizza", "Spaghetti", "Italian"],
        "phone_number":"0128100069",
        "operation_hour": {
            "monday": [
                {
                    "start": "1100",
                    "end": "2200"
                }
            ],
            "tuesday": [
                {
                    "start": "1100",
                    "end": "2200"
                }
            ],
            "wednesday": [
                {
                    "start": "1100",
                    "end": "2200"
                }
            ],
            "thursday": [
                {
                    "start": "1100",
                    "end": "2200"
                }
            ],
            "friday": [
                {
                    "start": "1100",
                    "end": "2200"
                }
            ],
            "saturday": [
                {
                    "start": "1100",
                    "end": "2200"
                }
            ],
            "sunday": [
                {
                    "start": "1100",
                    "end": "2200"
                }
            ]
        },
        "image":"static/img/bvlgavilla_restaurant/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            'static/img/bvlgavilla_restaurant/main.jpg',
            'static/img/bvlgavilla_restaurant/gallery/1.jpg',
            'static/img/bvlgavilla_restaurant/gallery/2.jpg',
            'static/img/bvlgavilla_restaurant/gallery/3.jpg',
            'static/img/bvlgavilla_restaurant/gallery/4.jpg'
        ],
        "reviews": [
        {
            "username": "solinski soli",
            "rating": 5, 
            "comment": "Not much to say — food was really good! I loved the balsamic tomato, had that sweet and salty mix that’s kinda different but nice. Steak was cooked just right, pasta was good too. Some stuff on the menu wasn’t available, but overall still a good spot. The place was alright for me.",
        },
        {
            "username": "Juliana Busut",
            "rating": 2,
            "comment": "I recently visited this restaurant and was quite disappointed with the long waiting time for food. Although the staff were polite, the service was very slow. I had to wait much longer than expected for my order, and there was no update or explanation given during the wait.",
        },
        {
            "username": "atie m",
            "rating": 4,
            "comment": "Foods overall delicious except for the fish& chips the fish was not so fresh. Foods portion are also reasonable. Very calm environment with many antiques displayed."
        },
        {
            "username": "Miss Ngy",
            "rating": 5,
            "comment": "Food is nicely cooked no complaint. At such a price, with the nicely cooked food, it was well worth it. Just that its a bit slower in pace. But no worries. So long nice, it is definitely a wait. After so many years, first time went in for trial never knowing its a restaurant. Keep it up and way to go."
        },
        {
            "username": "joanne teo",
            "rating": 4,
            "comment": "The food at Bvlganvilla was very good, rich with Italian herbs and full of flavor. However, the ambience didn’t quite match the quality of the food — the place could use a bit of a refresh to feel more inviting. Worth visiting for the food, but the atmosphere might not be for everyone."
        },
        
    ],
    "average_rating": 4.1, 
    "review_count": 5
    },
    {
        "slug": "brew73_degrees_gastropub",
        "name": "Brew73 Degrees Gastropub",
        "locale": "Bintulu",
        "location": "Sarawak",
        "price_range": "20-60",
        "cuisine":["Western", "Asian", "Asian-Western Fusion", "Fusion", "Gastropub"],
        "phone_number":"+60 86-335 820",
        "operation_hour": {
            "monday":[
                { "start": "1130", "end": "0000" }
            ],
            "tuesday":[
                { "start": "1130", "end": "0000" }
            ],
            "wednesday":[
                { "start": "1130", "end": "0000" }
            ],
            "thursday":[
                { "start": "1130", "end": "0000" }
            ],
            "friday":[
                { "start": "1130", "end": "0000" }
            ],
            "saturday":[
                { "start": "1130", "end": "0000" }
            ],
            "sunday":[
                { "start": "1130", "end": "0000" }
            ]
        },
        "image":"static/img/brew73_degrees_gastropub/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            'static/img/brew73_degrees_gastropub/main.jpg',
            'static/img/brew73_degrees_gastropub/gallery/1.jpg',
            'static/img/brew73_degrees_gastropub/gallery/2.jpg',
            'static/img/brew73_degrees_gastropub/gallery/3.jpg',
            'static/img/brew73_degrees_gastropub/gallery/4.jpg',
            'static/img/brew73_degrees_gastropub/gallery/5.jpg'
        ],
        "reviews": [
        {
            "username": "Edwin Chien",
            "rating": 5, 
            "comment": "If you're in Bintulu, Brew73 is a must! We had an incredible meal—the steak was absolutely perfect. Pair that with what are honestly the coldest beers in town, and you've found the ultimate go-to place with outstanding service! Highly recommended!",
        },
        {
            "username": "Lee Gigi",
            "rating": 5,
            "comment": "This bistro is an absolute gem! Their wine selection is impressive – well curated, balanced, and pairs beautifully with the food. I especially loved how the staff could recommend the perfect glass to match each dish.",
        },
        {
            "username": "robert lee",
            "rating": 4,
            "comment": "Having a great time here, enjoying the foods and drinks. Like it."
        },
        {
            "username": "Jeremy Goh",
            "rating": 3,
            "comment": "Food is good. Atmosphere is good. But service is below expectations. Service crews don't perform even rable bell pressing for 3 to 4 times and waving of hand for order also slow attend. It will be perfect should service improve. 👌"
        }
        
    ],
    "average_rating": 4.2, 
    "review_count": 4
    },
    {
        "slug": "original_paklang_kopitiam",
        "name": "Original Paklang Kopitiam",
        "locale": "Kampung Bahasa Kapor",
        "location": "Negeri Sembilan",
        "price_range": "1-20",
        "cuisine":["Malaysian", "Coffee Shop", "Halal"],
        "phone_number":"0123216821",
        "operation_hour": {
            "monday":[
                { "start": "0800", "end": "1500" }
            ],
            "tuesday":[
                { "start": "0800", "end": "1500" }
            ],
            "wednesday":[
                { "start": "", "end": "" }
            ],
            "thursday":[
                { "start": "0800", "end": "1500" }
            ],
            "friday":[
                { "start": "0800", "end": "1500" }
            ],
            "saturday":[
                { "start": "0800", "end": "1500" }
            ],
            "sunday":[
                { "start": "0800", "end": "1500" }
            ]
        },
        "image":"static/img/original_paklang_kopitiam/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            'static/img/original_paklang_kopitiam/main.jpg',
            'static/img/original_paklang_kopitiam/gallery/1.jpg',
            'static/img/original_paklang_kopitiam/gallery/2.jpg',
            'static/img/original_paklang_kopitiam/gallery/3.jpg',
            'static/img/original_paklang_kopitiam/gallery/4.jpg'
        ],
        "reviews": [
        {
            "username": "Alia S",
            "rating": 5, 
            "comment": "Overall food & drink - just okay. But the must try is the mee kari kerang (curry noodle with cockles) - my parents loved it so much and they gave this dish a 5-star rating. Sipped the broth clean! The cafe/kopitiam is located near the sea so if you sit at the right corner (facing the road), whether inside or outside, you will be able to get the sea view. The operator put on nostalgic 1950s songs - gave the vibe of classic Malay P. Ramlee movies. Seemed like a favourite place among the multiracial communities here. Service was fast.",
        },
        {
            "username": "amnee yazid",
            "rating": 5,
            "comment": "Food presentation 5 star. Food taste 3 star. Service 5 star. Drinks 3 star. Price ok. For those who prefered health and love food with less salt, this is the right place. They how ever have soy ketchup ready on the table if we prefer more salt for our food. Drinks are also less sugar and it is good for health too. Those who love mamak salty food, this place is definately not for them.",
        },
        {
            "username": "Worstso2",
            "rating": 3,
            "comment": "Nice place for some local breakfast. Food was alright nothing of a standout and nothing of an issue. Only qualm was the cham. The tea quality did not suit my personal taste. This is a personal thing and may not be an issue for others. Chicken rice (nasi ayam roasted) is recommended. The rice is good."
        },
        {
            "username": "Jeremy Goh",
            "rating": 3,
            "comment": "Nasi lemak chicken chop salted egg butter ✅ Nasi ayam chicken chop crispy ✅ Iced white coffee ✅ Iced kopi o ✅ French toast ✅"
        }
        
    ],
    "average_rating": 4.4, 
    "review_count": 4
    },
    {
    "slug": "restoran_chardin_seaview",
    "name": "Restoran Chardin Seaview Sdn Bhd",
    "locale": "Taman Seaview",
    "location": "Negeri Sembilan",
    "price_range": "60-100",
    "cuisine":["Chinese", "Seafood"],
    "phone_number":"+60 6-647 4569",
    "operation_hour": {
        "monday":[
            { "start": "1145", "end": "2230" }
        ],
        "tuesday":[
            { "start": "1145", "end": "2230" }
        ],
        "wednesday":[
            { "start": "1145", "end": "2230" }
        ],
        "thursday":[
            { "start": "1145", "end": "2230" }
        ],
        "friday":[
            { "start": "1145", "end": "2230" }
        ],
        "saturday":[
            { "start": "1145", "end": "2230" }
        ],
        "sunday":[
            { "start": "1145", "end": "2230" }
        ]
    },
        "image":"static/img/restoran_chardin_seaview/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            'static/img/restoran_chardin_seaview/main.jpg',
            'static/img/restoran_chardin_seaview/gallery/1.jpg',
            'static/img/restoran_chardin_seaview/gallery/2.jpg',
            'static/img/restoran_chardin_seaview/gallery/3.jpg',
            'static/img/restoran_chardin_seaview/gallery/4.jpg',
            'static/img/restoran_chardin_seaview/gallery/5.jpg',
        ],
        "reviews": [
        {
            "username": "Yuvaraj Elamko",
            "rating": 4, 
            "comment": "Had our company team dinner here. Food was decent. I really liked their butter prawns. The vegetarian dishes like claypot tofu and stir-fried broccoli were meh. Service was good. Parking is a problem. Come early to avoid a long walk to the restaurant.",
        },
        {
            "username": "Julian Ng",
            "rating": 4,
            "comment": "This place is recommended as it has good food, easy parking and plenty of tables hence no waiting. Likely one of the better place to dine (lunch) if you want to entertain a customer.",
        },
        {
            "username": "Zoey Zou",
            "rating": 5,
            "comment": "At a much lower price than in KL, can enjoy fresher ingredients here👍🏻Apart from the initial unpleasant episode of being charged for the prawn crackers that the waiter brought out without any reminder, every dish was reasonably priced, generously portioned, and delicious, especially the salted egg prawns and tofu. A great place to enjoy delicious food while enjoying the sea view in an air-conditioned setting"
        },
        {
            "username": "Alvin Lee",
            "rating": 2,
            "comment": "Nice sea side view to have your dinner here but seafood price are not cheap, food overall are very average, can try once but will not return again."
        }
        
    ],
    "average_rating": 3.6, 
    "review_count": 4
    },
    {
    "slug": "capella_eatery_cafe",
    "name": "Capella Eatery Cafe",
    "locale": "Jalan Tun Tan Cheng Lock",
    "location": "Melaka",
    "price_range": "20-60",
    "cuisine":["Cafe", "Western", "Fusion", "Desserts", "Latin American"],
    "phone_number":"+60 11-2430 5780",
    "operation_hour": {
        "monday":[
            { "start": "", "end": "" }
        ],
        "tuesday":[
            { "start": "1600", "end": "0000" }
        ],
        "wednesday":[
            { "start": "1600", "end": "0000" }
        ],
        "thursday":[
            { "start": "1600", "end": "0000" }
        ],
        "friday":[
            { "start": "1200", "end": "0000" }
        ],
        "saturday":[
            { "start": "1200", "end": "0000" }
        ],
        "sunday":[
            { "start": "1200", "end": "2300" }
        ]
    },
        "image":"static/img/capella_eatery_cafe/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            'static/img/capella_eatery_cafe/main.jpg',
            'static/img/capella_eatery_cafe/gallery/1.jpg',
            'static/img/capella_eatery_cafe/gallery/2.jpg',
            'static/img/capella_eatery_cafe/gallery/3.jpg',
            'static/img/capella_eatery_cafe/gallery/4.jpg'
        ],
    "reviews": [
        {
            "username": "Sofea Izlan",
            "rating": 5,
            "comment": "Absolutely love this hidden gem near Jonker Street! The Latin American food is a fantastic break from the usual. We tried the Beef Enchiladas and the Nachos, and both were incredibly flavorful and satisfying. The ambiance is cozy and the staff are super friendly. Highly recommend the Ocean Drive non-alcoholic cocktails too!"
        },
        {
            "username": "Marcus L.",
            "rating": 4,
            "comment": "Came here on a Friday night for the live music and it created a really great atmosphere. The food was hearty and well-executed. The Pepperoni Pizza had a nice thin crust, and the Smoked Chicken Carbonara was creamy and savory. Prices are very reasonable for the quality and location. A solid 4 stars."
        },
        {
            "username": "Julian Tey",
            "rating": 3,
            "comment": "The Capella Eatery is a unique spot, but be prepared for a wait on weekends—we had to book in advance. The Milanesa Napolitana De Pollo was delicious and a massive portion! However, the service was a bit slow, especially when trying to get the bill. Good food, but service needs polishing when it's busy."
        },
        {
            "username": "Puan Sri Aminah",
            "rating": 5,
            "comment": "Wonderful place for a date night. The vibrant decor and jazz music were so relaxing. We ordered the Beef Lasagna, which was rich and perfectly cheesy, and their homemade guacamole was fresh. Halal-friendly menu is a plus. Definitely coming back for more of that Latin American flavor!"
        },
        {
            "username": "Ravi K.",
            "rating": 4,
            "comment": "Great spot for a late-night coffee and dessert. The atmosphere is quiet and cozy during the week. Tried one of their pasta dishes (Aglio Olio) and it was done well. The menu is diverse enough that everyone can find something they like, from Latin mains to simple Western favorites."
        },
        {
            "username": "Zoey Zo",
            "rating": 4,
            "comment": "Food was excellent, especially the Tacos Al Pastor—a must-try! The flavors were authentic and the portions were generous for the price. Only small issue is parking on Jalan Tun Tan Cheng Lock can be tough. But once inside, the great food and ambiance make it all worthwhile."
        },
        {
            "username": "Ben W.",
            "rating": 5,
            "comment": "Couldn't fault this place. From the friendly greeting to the last bite of the vegetarian enchiladas, everything was perfect. The presentation was neat, and the food tasted fresh and wholesome. A true hidden gem that deserves more recognition. Highly recommended for a unique meal in Melaka."
        }
    ],
    "average_rating": 4.7, 
    "review_count": 7
    },
    {
    "slug": "chakz_1964_ayer8",
    "name": "Chak'z 1964 (Ayer8)",
    "locale": "Ayer8, Presint 8",
    "location": "Putrajaya",
    "price_range": "20-60",
    "cuisine":["Western", "Malaysian", "Steakhouse", "Halal"],
    "phone_number":"+60 10-382 1964",
    "operation_hour": {
        "monday":[
            { "start": "0930", "end": "2230" }
        ],
        "tuesday":[
            { "start": "0930", "end": "2230" }
        ],
        "wednesday":[
            { "start": "0930", "end": "2230" }
        ],
        "thursday":[
            { "start": "0930", "end": "2230" }
        ],
        "friday":[
            { "start": "0930", "end": "2230" }
        ],
        "saturday":[
            { "start": "0930", "end": "2230" }
        ],
        "sunday":[
            { "start": "0930", "end": "2230" }
        ]
    },
    "image":"static/img/chakz_1964_ayer8/main.jpg",
    "gallery":[
        "static/img/chakz_1964_ayer8/main.jpg",
        "static/img/chakz_1964_ayer8/gallery/1.jpg",
        "static/img/chakz_1964_ayer8/gallery/2.jpg",
        "static/img/chakz_1964_ayer8/gallery/3.jpg",
        "static/img/chakz_1964_ayer8/gallery/4.jpg",
        "static/img/chakz_1964_ayer8/gallery/5.jpg",
        "static/img/chakz_1964_ayer8/gallery/6.jpg"
    ],
    "reviews": [
        {
            "username": "Faris Nordin",
            "rating": 5,
            "comment": "Superb Australian Striploin! Cooked perfectly medium-rare and the portion size was very satisfying. The view of Putrajaya from Ayer8 is gorgeous, especially during sunset. Great place for a formal dinner or celebration. Top-notch Halal Western food."
        },
        {
            "username": "Aisyah Hashim",
            "rating": 4,
            "comment": "Came for the local classics and wasn't disappointed. Their Nasi Lemak Ayam Berempah is one of the best in the area—rich sambal and crispy chicken. The menu is massive! It's great to have a Halal spot that does both Western and Malaysian food so well."
        },
        {
            "username": "Ken Loong",
            "rating": 5,
            "comment": "Excellent service and a truly family-friendly restaurant. We visit frequently, and the consistency of the food, from the Beef Ribs to the Fish & Chips, is commendable. The kids love the Meatballs and Chicken Tenders. Reliable and always a pleasant dining experience."
        },
        {
            "username": "Diana Chai",
            "rating": 3,
            "comment": "The Western food (Grilled Salmon) was very good, but I found the Masak Lemak Daging Salai a bit too creamy and lacked the smoky kick I was hoping for. It's a bit pricey for the local dishes compared to dedicated Malay restaurants, but the ambiance is nice."
        },
        {
            "username": "Izwan Malik",
            "rating": 4,
            "comment": "The Lamb Hunter is fantastic value for money. Tender lamb shoulder with great marinade. Portion sizes here are definitely on the generous side. It's a great go-to for a good meat fix without breaking the bank for a fine-dining steakhouse."
        },
        {
            "username": "Sonia Devi",
            "rating": 5,
            "comment": "We tried their Steamboat and Grill buffet option (during a special promo) and it was a feast! A huge variety of fresh items and the grilling station was excellent. A fantastic spot for groups and the staff are incredibly attentive."
        },
        {
            "username": "Haris S.",
            "rating": 4,
            "comment": "Good simple fare. Their Fish & Chips is crispy, and the burgers are juicy. It's a reliable, Halal, casual dining option with a great location by the water. Better than expected for a restaurant trying to cover so many cuisines."
        }
    ],
    "average_rating": 4.3,
    "review_count": 7
    },
    {
    "slug": "texas_bbq_barn_cyberjaya",
    "name": "Texas BBQ Barn Restaurant Cyberjaya",
    "locale": "CBD Perdana 3",
    "location": "Selangor",
    "price_range": "60-100",
    "cuisine":["American", "BBQ", "Steakhouse", "Western", "Halal"],
    "phone_number":"+60 12-408 1272",
    "operation_hour": {
        "monday":[
            { "start": "1100", "end": "2300" }
        ],
        "tuesday":[
            { "start": "1100", "end": "2300" }
        ],
        "wednesday":[
            { "start": "1100", "end": "2300" }
        ],
        "thursday":[
            { "start": "1100", "end": "2300" }
        ],
        "friday":[
            { "start": "1100", "end": "2300" }
        ],
        "saturday":[
            { "start": "1100", "end": "2300" }
        ],
        "sunday":[
            { "start": "1100", "end": "2300" }
        ]
    },
    "image":"static/img/texas_bbq_barn_cyberjaya/main.jpg",
    "gallery":[
        "static/img/texas_bbq_barn_cyberjaya/main.jpg",
        "static/img/texas_bbq_barn_cyberjaya/gallery/1.jpg",
        "static/img/texas_bbq_barn_cyberjaya/gallery/2.jpg",
        "static/img/texas_bbq_barn_cyberjaya/gallery/3.jpg",
        "static/img/texas_bbq_barn_cyberjaya/gallery/4.jpg",
        "static/img/texas_bbq_barn_cyberjaya/gallery/5.jpg",
        "static/img/texas_bbq_barn_cyberjaya/gallery/6.jpg"
    ],
    "reviews": [
        {
            "username": "Adam Yusoff",
            "rating": 5,
            "comment": "The best smoked brisket I've had in Malaysia, hands down. Perfectly barked, tender, and juicy with an incredible smoky flavor. The portions are huge and the cozy barn interior adds to the authentic Texas BBQ experience. 10/10 for any meat lover."
        },
        {
            "username": "Mei Ling",
            "rating": 4,
            "comment": "Came for the ribs and was not disappointed—they fell right off the bone. The sides are just as good, especially the creamy Mac & Cheese and the tangy coleslaw. The staff were very helpful in explaining the different cuts of meat. Slightly on the pricier side, but worth it for a treat."
        },
        {
            "username": "Hassan Z.",
            "rating": 5,
            "comment": "Excellent Halal BBQ option. We ordered the Pulled Lamb Sandwich and the Barn Burger. Both were packed with flavor and incredibly filling. Great place for friends or family, and the consistency of the meat quality is superb. A real gem in Cyberjaya."
        },
        {
            "username": "Sarah L.",
            "rating": 3,
            "comment": "The atmosphere is nice and the service was fast, but the brisket I ordered was a little on the dry side this time, which was disappointing for the price. My friend enjoyed his chicken burger though. I hope the brisket quality improves next visit, as the flavor profile is definitely there."
        },
        {
            "username": "Rina J.",
            "rating": 4,
            "comment": "We got the platter to share and it was fantastic value for a group of four. Lots of variety with chicken, beef, and lamb. The staff kept our drinks topped up and the whole experience was enjoyable. A great spot for a celebration or just a serious meat craving."
        },
        {
            "username": "Alex Tan",
            "rating": 4,
            "comment": "I loved the ambience! It feels very rustic and comfortable. The smoked flavor in their chili is great. While the main meats are the star, the corn on the cob side was perfectly sweet. Highly recommend making a reservation, as it can get busy in the evenings."
        },
        {
            "username": "Farah D.",
            "rating": 5,
            "comment": "Consistently the best BBQ joint in the area. We always come back for the Smoked Chicken and their signature BBQ sauces—they just nail that balance of sweet and tangy smoke. Great place to get your fix of American comfort food in a nice setting."
        }
    ],
    "average_rating": 4.3,
    "review_count": 7
    },
    {
    "slug": "kasbin_putrajaya",
    "name": "Kasbin Putrajaya",
    "locale": "Selera Putra, Presint 1",
    "location": "Wilayah Persekutuan Putrajaya",
    "price_range": "20-60",
    "cuisine":["Malay", "Ikan Bakar", "Seafood", "Halal"],
    "phone_number":"+60 10-867 5076",
    "operation_hour": {
        "monday":[
            { "start": "1130", "end": "2130" }
        ],
        "tuesday":[
            { "start": "1130", "end": "1900" }
        ],
        "wednesday":[
            { "start": "1130", "end": "1900" }
        ],
        "thursday":[
            { "start": "1130", "end": "1900" }
        ],
        "friday":[
            { "start": "1130", "end": "2130" }
        ],
        "saturday":[
            { "start": "1130", "end": "2130" }
        ],
        "sunday":[
            { "start": "1130", "end": "2130" }
        ]
    },
    "image":"static/img/kasbin_putrajaya/main.jpg",
    "gallery":[
        "static/img/kasbin_putrajaya/main.jpg",
        "static/img/kasbin_putrajaya/gallery/1.jpg",
        "static/img/kasbin_putrajaya/gallery/2.jpg",
        "static/img/kasbin_putrajaya/gallery/3.jpg",
        "static/img/kasbin_putrajaya/gallery/4.jpg",
        "static/img/kasbin_putrajaya/gallery/5.jpg"
    ],
    "reviews": [
        {
            "username": "Zafirah M.",
            "rating": 5,
            "comment": "The best place for Ikan Bakar and Asam Pedas in Putrajaya! We ordered the Siakap Bakar with the 'Kasorga' sambal—incredibly fresh fish and the sauce was perfectly spicy and tangy. Great ambiance by the water too. Highly recommended for authentic, high-quality Malay food."
        },
        {
            "username": "Lim T.",
            "rating": 4,
            "comment": "Tried the Set Jamba with a group of friends and it was excellent value. The Kerang Bakar and Udang Bakar were fresh and delicious. The only small downside is that their weekday closing time is a bit early (7 PM), which can be tricky for dinner."
        },
        {
            "username": "Fahmi R.",
            "rating": 5,
            "comment": "You must try their Ayam Masak Lemak and Daging Masak Lemak. The gravy is rich, spicy, and authentic. It truly feels like home-cooked Malay food, full of warmth and flavor. The staff were friendly and efficient. A must-visit at Selera Putra."
        },
        {
            "username": "Wani Halim",
            "rating": 4,
            "comment": "A reliable spot for a hearty, traditional meal. The Pucuk Paku Tumis was a highlight—simple yet perfectly cooked. Service can be a little slow during peak lunch hours, but the view and the excellent food make up for the wait. Don't leave without trying the ABC or Cendol!"
        },
        {
            "username": "David G.",
            "rating": 5,
            "comment": "Wonderful experience. The variety of cooking styles, from the grilled items to the spicy Masak Lemak, is great. It's clear they use fresh ingredients. If you're looking for a genuine taste of Malaysian cuisine in a beautiful setting, this is the place."
        }
    ],
    "average_rating": 4.6,
    "review_count": 5
},
{
    "slug": "english_tea_house_restaurant_sandakan",
    "name": "English Tea House & Restaurant",
    "locale": "Jalan Istana",
    "location": "Sabah",
    "price_range": "60-100",
    "cuisine":["English", "Western", "Asian", "High Tea"],
    "phone_number":"+60 89-222 544",
    "operation_hour": {
        "monday":[
            { "start": "1000", "end": "1800" }
        ],
        "tuesday":[
            { "start": "1000", "end": "1800" }
        ],
        "wednesday":[
            { "start": "1000", "end": "1800" }
        ],
        "thursday":[
            { "start": "1000", "end": "1800" }
        ],
        "friday":[
            { "start": "1000", "end": "1800" }
        ],
        "saturday":[
            { "start": "1000", "end": "1800" }
        ],
        "sunday":[
            { "start": "1000", "end": "1800" }
        ]
    },
    "image":"static/img/english_tea_house_sandakan/main.jpg",
    "gallery":[
        "static/img/english_tea_house_sandakan/main.jpg",
        "static/img/english_tea_house_sandakan/gallery/1.jpg",
        "static/img/english_tea_house_sandakan/gallery/2.jpg",
        "static/img/english_tea_house_sandakan/gallery/3.jpg",
        "static/img/english_tea_house_sandakan/gallery/4.jpg",
        "static/img/english_tea_house_sandakan/gallery/5.jpg",
        "static/img/english_tea_house_sandakan/gallery/6.jpg"
    ],
    "reviews": [
        {
            "username": "M43***81",
            "rating": 5,
            "comment": "A memorable experience! The high tea set was spot on, and the tea selection was fantastic, served on beautiful Royal Doulton china. The colonial ambiance and the spectacular view of Sandakan Bay are truly the main draw. It’s located right next to the Agnes Keith house, making it a perfect cultural and culinary stop."
        },
        {
            "username": "cparissh",
            "rating": 4,
            "comment": "The setting is exquisite, perched on a hill with very elegant surroundings, and the desserts were presented beautifully, showing the chef's careful attention. However, for the price, the main dishes, while good, could be better. The excellent service compensates for this."
        },
        {
            "username": "AlanPhang",
            "rating": 5,
            "comment": "Absolutely worth the trip up the hill for the view alone! We enjoyed their traditional English specialties, especially the pan-fried fish fillet and the Caesar salad. The staff were warm, enthusiastic, and made us feel right at home. The average consumption of RM70 per person is great value for this kind of fine dining experience."
        },
        {
            "username": "Aisya H.",
            "rating": 3,
            "comment": "A beautiful environment inspired by colonial architecture, but the food quality needs improvement. My sandwich was very tall with lots of meat, but quite greasy. The chips were delicious, though. I'd come back for the view and a cup of tea, but not necessarily for a full meal."
        },
        {
            "username": "Rina J.",
            "rating": 5,
            "comment": "The atmosphere is unmatched—a real piece of English heritage in Malaysia. The Traditional English Scone set was a delight, served with fresh cream. The venue is also great for large groups or functions. Highly recommend for the ambiance and tea."
        },
        {
            "username": "Alex Tan",
            "rating": 4,
            "comment": "A perfect tourist spot. While the food is not always excellent, the overall experience is brilliant. The Malay Tasting Platter was a nice surprise alongside the Western classics. The location overlooking the town and the sea is stunning. Great place for travelers to relax."
        }
    ],
    "average_rating": 4.3,
    "review_count": 6
},
{
    "slug": "guans_kopitiam_sutera_avenue",
    "name": "Guan's Kopitiam Sutera Avenue",
    "locale": "Sabah",
    "location": "Sabah",
    "price_range": "1-20",
    "cuisine": ["Malaysian", "Chinese", "Western", "Kopitiam", "Cafe"],
    "phone_number": "+60 10-945 7079",
    "operation_hour": {
        "monday": [
            {
                "start": "0800",
                "end": "2200"
            }
        ],
        "tuesday": [
            {
                "start": "0800",
                "end": "2200"
            }
        ],
        "wednesday": [
            {
                "start": "0800",
                "end": "2200"
            }
        ],
        "thursday": [
            {
                "start": "0800",
                "end": "2200"
            }
        ],
        "friday": [
            {
                "start": "0800",
                "end": "2200"
            }
        ],
        "saturday": [
            {
                "start": "0800",
                "end": "2200"
            }
        ],
        "sunday": [
            {
                "start": "0800",
                "end": "2200"
            }
        ]
    },
    "image": "static/img/guans_kopitiam_sutera_avenue/main.jpg",
    "gallery": [
        "static/img/guans_kopitiam_sutera_avenue/main.jpg",
        "static/img/guans_kopitiam_sutera_avenue/gallery/1.jpg",
        "static/img/guans_kopitiam_sutera_avenue/gallery/2.jpg",
        "static/img/guans_kopitiam_sutera_avenue/gallery/3.jpg",
        "static/img/guans_kopitiam_sutera_avenue/gallery/4.jpg",
        "static/img/guans_kopitiam_sutera_avenue/gallery/5.jpg",
        "static/img/guans_kopitiam_sutera_avenue/gallery/6.jpg",
        "static/img/guans_kopitiam_sutera_avenue/gallery/7.jpg",
        "static/img/guans_kopitiam_sutera_avenue/gallery/8.jpg"
    ],
    "reviews": [
        {
            "username": "Wang L.",
            "rating": 5,
            "comment": "The Nasi Lemak with fried chicken is delicious, especially the sweetish and savory sambal. The Banana French toast and the Cham drink are also must-tries. Excellent service and a relaxing environment. I highly recommend this spot for family and friends. A solid 10/10 for me!"
        },
        {
            "username": "Fung T.",
            "rating": 5,
            "comment": "The food was phenomenal and the waitresses are really kind and polite. The dishes were served incredibly fast, which is impressive even when it’s busy. I’m just loving the overall atmosphere and aesthetic of the restaurant. Definitely, coming back for more!"
        },
        {
            "username": "Teh P.",
            "rating": 4,
            "comment": "Located near the famous Imago shopping mall, it’s a comfortable and relaxing place to enjoy local favorites like Nasi Lemak and toasted roti. Plenty of parking nearby. It’s a good modern take on a traditional kopitiam."
        },
        {
            "username": "Low L.",
            "rating": 5,
            "comment": "Delicious freshly baked croissants with various fillings, like the Mushroom Cheese Croissant, which is a divine combination of flaky pastry and sautéed shitake mushroom. The environment is comfortable and the staff is impressive and efficient. Good experience."
        },
        {
            "username": "Azerah Y.",
            "rating": 4,
            "comment": "Food was good, and the staff were friendly. They have a sleek, modern aesthetic and the service is quick. Just be aware of their house rules, like not being allowed to bring outside drinks, which is fair for any restaurant."
        },
        {
            "username": "Seth L.",
            "rating": 5,
            "comment": "Guan's provides a refreshing shift in the kopitiam ambiance—air-conditioned, bright, and clean, but still with the classic coffee shop atmosphere. The Nasi Lemak Prawn Sambal was a delightful medley of sweet and spicy flavors. The Kaya Butter Toast was also excellent, with generous portions of softened kaya and butter."
        },
        {
            "username": "TheFoodBunny",
            "rating": 4,
            "comment": "A modern kopitiam that's a neighborhood favorite. Their menu is a good mix of traditional and modern, local and Western. The Mee Hoon Siam was flavorful, and the Nasi Lemak with Curry Chicken is one of their popular, tasty dishes. It's a bit noisy when full, but visiting during non-peak hours is perfect for a quieter experience."
        },
        {
            "username": "J. Chong",
            "rating": 5,
            "comment": "This place gets very busy, but the staff handles the crowd impressively well. The Mee Siam is a winner—flavorful and spicy, with fresh ingredients. They have high hygiene standards, which is always a plus. Reasonable prices for the quality and serving sizes."
        }
    ],
    "average_rating": 4.8,
    "review_count": 8
},
{
    "slug": "chubs_kota_kinabalu",
    "name": "CHUBS",
    "locale": "Plaza Shell, Pusat Bandar",
    "location": "Sabah",
    "price_range": "60-100",
    "cuisine":["Western", "Grill", "BBQ", "Fusion"],
    "phone_number":"+60 16-227 1839",
    "operation_hour": {
        "monday":[
            { "start": "1200", "end": "2200" }
        ],
        "tuesday":[
            { "start": "1200", "end": "2200" }
        ],
        "wednesday":[
            { "start": "1200", "end": "2200" }
        ],
        "thursday":[
            { "start": "1200", "end": "2200" }
        ],
        "friday":[
            { "start": "1200", "end": "2200" }
        ],
        "saturday":[
            { "start": "1200", "end": "2200" }
        ],
        "sunday":[
            { "start": "1200", "end": "2200" }
        ]
    },
    "image":"static/img/chubs_kota_kinabalu/main.jpg",
    "gallery":[
        "static/img/chubs_kota_kinabalu/main.jpg",
        "static/img/chubs_kota_kinabalu/gallery/1.jpg",
        "static/img/chubs_kota_kinabalu/gallery/2.jpg",
        "static/img/chubs_kota_kinabalu/gallery/3.jpg",
        "static/img/chubs_kota_kinabalu/gallery/4.jpg",
        "static/img/chubs_kota_kinabalu/gallery/5.jpg",
        "static/img/chubs_kota_kinabalu/gallery/6.jpg"
    ],
    "reviews": [
        {
            "username": "Fred Tj.",
            "rating": 5,
            "comment": "New location is a deserved and needed upgrade from the prior spot. Menu and ambiance have been greatly improved. Highly recommended to go with a small group to enable you to order as many items as possible to share, as you will definitely desire to try them all."
        },
        {
            "username": "Rahajeng H.",
            "rating": 4,
            "comment": "Clean and spacious cafe with great selections for carnivores. It's uncommon to find so many quality pork options in KK. The live band (Live Wire) is the best live music for a restaurant in the city—they enhance the experience without distracting from the meal. We will be back!"
        },
        {
            "username": "Hermanus M.",
            "rating": 5,
            "comment": "Grabbed the Big Brother burger with double pork patties. Yes, it's pork-ilicious goodness with bacon and a sunny side up egg between a grilled bun. Great service and the passion fruit iced tea was very refreshing. A perfect place for a quick, indulgent meal."
        },
        {
            "username": "Katarina J.",
            "rating": 4,
            "comment": "One of the few grill shops that has this kind of upscale ambience in the Kota Kinabalu city center. A great spot to get a meaty meal in an excellent atmosphere. The selection of beer and wine is decent, complementing the food well."
        },
        {
            "username": "Utkuutku6",
            "rating": 3,
            "comment": "The food served is of above-average quality, and the sitting environment is great and comfortable. However, we found the Sirloin Steak over-cooked (ordered medium-rare, arrived medium). It's an okay spot to hang out, but don't expect too much from the food execution."
        },
        {
            "username": "Necmettin K. T.",
            "rating": 4,
            "comment": "I tried the Sticky Pork Ribs and the meat generally fell off the bones. It was part juicy, part a little dry, but the sauce was excellent. The bacon appetizer (Pig in a blanket) was warm to the belly and paired perfectly with a pint of beer. Good, hearty comfort food."
        },
        {
            "username": "Ben Lee",
            "rating": 5,
            "comment": "Everything was spot on! The portions are pretty big, making it great value if you come with friends to share. The staff were attentive and efficient throughout our meal. The fusion dishes were surprisingly good; they really know how to handle their meats here."
        },
        {
            "username": "Özkan A.",
            "rating": 4,
            "comment": "Plenty of porky dishes to pick from, and the serving sizes are usually big so you can share them with others. A decent selection of wines and beer to choose from. A good spot to have a family or friends outing in KK City, great for celebrations."
        },
        {
            "username": "Siti M.",
            "rating": 4,
            "comment": "The new location is stylish and cozy. Service was efficient and prompt. We tried the pasta and a signature burger, both were satisfying. They have certainly stepped up their game since moving to Plaza Shell. A great non-Halal option in the city centre."
        }
    ],
    "average_rating": 4.2,
    "review_count": 9
}
]
