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
        "slug": "garage_51", // Its like a UUID
        "name": "Garage 51", // Full name of restraunt
        "locale": "Bandar Sunway", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Western","Café", "Dessert", "Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"012-321-6476",
        "operation_hour": {
            "monday":[
                { "start": "1000", "end": "2200" }
            ],
            "tuesday":[
                { "start": "1000", "end": "2200" }
            ],
            "wednesday":[
                { "start": "1000", "end": "2200" }
            ],
            "thursday":[
                { "start": "1000", "end": "2200" }
            ],
            "friday":[
                { "start": "1000", "end": "2200" }
            ],
            "saturday":[
                { "start": "1000", "end": "2200" }
            ],
            "sunday":[
                { "start": "1000", "end": "2200" }
            ],
        },
        "image":"static/img/garage_51/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/garage_51/gallery/1.jpg",
            "static/img/garage_51/gallery/2.jpg",
            "static/img/garage_51/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Lee Kyle Farr",
            "rating": 5, 
            "comment": "Holy moly, it tastes so good, i will suggest it to my mom!!!",
        },
        {
            "username": "Asmongold",
            "rating": 5,
            "comment": "I like the burgers.",
        }
    ],
    "average_rating": 5, 
    "review_count": 2
    },

    {
        "slug": "esquire_kitchen", // Its like a UUID
        "name": "Esquire Kitchen", // Full name of restraunt
        "locale": "Bandar Sunway", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Chinese","Asian", "Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"03-5636-0878",
        "operation_hour": {
            "monday":[
                { "start": "1030", "end": "2130" }
            ],
            "tuesday":[
                { "start": "1030", "end": "2130" }
            ],
            "wednesday":[
                { "start": "1030", "end": "2130" }
            ],
            "thursday":[
                { "start": "1030", "end": "2130" }
            ],
            "friday":[
                { "start": "1030", "end": "2130" }
            ],
            "saturday":[
                { "start": "1030", "end": "2130" }
            ],
            "sunday":[
                { "start": "1030", "end": "2130" }
            ],
        },
        "image":"static/img/esquire_kitchen/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/esquire_kitchen/gallery/1.jpg",
            "static/img/esquire_kitchen/gallery/2.jpg",
            "static/img/esquire_kitchen/gallery/3.jpg",
        ],
        "reviews": [
        {
            "username": "Verinica Pinto",
            "rating": 5, 
            "comment": "Dinner at Esquire on a weekday night was superb. Friendly service. Food served quickly, was tasty n good portion. Not crowded. With fish n drinks, bill came up to about rm50+ per head.",
        },
        {
            "username": "kok sen",
            "rating": 4,
            "comment": "We ordered the Mapo Taufu, fried shanghai dumpling and stir fried chicken with paprika, the dishes are quite big portion even we ordered small size. The Mapo taufu taste just nice, not so spicy or salty. While the stir fried chicken with paprika was a bit salty. The fried shanghai dumpling taste delicious. The environment was very clean, spacious and comfortable",
        },
        {
            "username": "Bayliet",
            "rating": 3,
            "comment": "It is mid.",
        },
        {
            "username": "Buffelo Yamero",
            "rating": 2,
            "comment": "In my opinion, the food quality doesn't match the price, hope to see improvement in future.",
        }
    ],
    "average_rating": 3.5, 
    "review_count": 4
    },

    {
        "slug": "zok_noodle_house", // Its like a UUID
        "name": "Zok Noodle House", // Full name of restraunt
        "locale": "Bandar Sunway", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Asian","Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"016-225-6630",
        "operation_hour": {
            "monday":[
                { "start": "1030", "end": "2130" }
            ],
            "tuesday":[
                { "start": "1030", "end": "2130" }
            ],
            "wednesday":[
                { "start": "1030", "end": "2130" }
            ],
            "thursday":[
                { "start": "1030", "end": "2130" }
            ],
            "friday":[
                { "start": "1030", "end": "2130" }
            ],
            "saturday":[
                { "start": "1030", "end": "2130" }
            ],
            "sunday":[
                { "start": "1030", "end": "2130" }
            ],
        },
        "image":"static/img/zok_noodle_house/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/zok_noodle_house/gallery/1.jpg",
            "static/img/zok_noodle_house/gallery/2.jpg",
            "static/img/zok_noodle_house/gallery/3.jpg",
        ],
        "reviews": [
        {
            "username": "Sun Jin Woo",
            "rating": 5, 
            "comment": "GOAT",
        },
        {
            "username": "Wa Chai",
            "rating": 5,
            "comment": "I love the Dai Bao so much, will come for it again!",
        }
    ],
    "average_rating": 5, 
    "review_count": 2
    },
    {
        "slug": "the_musuem", // Its like a UUID
        "name": "The Musuem", // Full name of restraunt
        "locale": "Ipoh Greentown", // (E.g. Bukit Bintang)
        "location": "Perak", // (E.g. KL, Selangor)
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Chinese", "Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"05-246-0688",
        "operation_hour": {
            "monday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "tuesday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "wednesday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "thursday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "friday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "saturday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "sunday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
        },
        "image":"static/img/the_musuem/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/the_musuem/gallery/1.jpg",
            "static/img/the_musuem/gallery/2.jpg",
            "static/img/the_musuem/gallery/3.jpg",
        ],
        "reviews": [
        {
            "username": "Mocha Mochi",
            "rating": 5, 
            "comment": "Holy moly I like their seafood so much.",
        },
        {
            "username": "Racso",
            "rating": 4,
            "comment": "The Tor Dei Cha Xiu was a chef-kiss, but now the pork quality they use isn't really good, wish they will change.",
        },
        {
            "username": "Ah Beng",
            "rating": 5, 
            "comment": "Always crowded, had to wait long for it, but worth the time",
        }
    ],
    "average_rating": 4.7, 
    "review_count": 3
    },
    {
        "slug": "sushi_zento", // Its like a UUID
        "name": "Sushi Zento", // Full name of restraunt
        "locale": "Ipoh Garden", // (E.g. Bukit Bintang)
        "location": "Perak", // (E.g. KL, Selangor)
        "price_range": "20-140", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Japanese","Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"016-425-2966",
        "operation_hour": {
            "monday":[
                { "start": "1130", "end": "1415" },
                { "start": "1800", "end": "2145" }
            ],
            "tuesday":[
                { "start": "1130", "end": "1415" },
                { "start": "1800", "end": "2145" }
            ],
            "wednesday":[
                { "start": "1130", "end": "1415" },
                { "start": "1800", "end": "2145" }
            ],
            "thursday":[
                { "start": "1130", "end": "1415" },
                { "start": "1800", "end": "2145" }
            ],
            "friday":[
                { "start": "1130", "end": "2200" }
            ],
            "saturday":[
                { "start": "1130", "end": "2200" }
            ],
            "sunday":[
                { "start": "1130", "end": "2200" }
            ],
        },
        "image":"static/img/sushi_zento/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/sushi_zento/gallery/1.jpg",
            "static/img/sushi_zento/gallery/2.jpg",
            "static/img/sushi_zento/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Chai Peilin",
            "rating": 5, 
            "comment": "Great service, the food came out quickly and was of high quality. Especially my favourite sashimi was very fresh.",
        },
        {
            "username": "Roben",
            "rating": 5,
            "comment": "Overall, a great experience at this restaurant. The food was fresh and tasted great. Especially the sushi and sashimi, which were clearly made with quality ingredients. The atmosphere was amazing and clean, perfect for a casual dinner or catching up with friends. Service was polite and attentive without being intrusive. I’d definitely consider coming back.",
        }
    ],
    "average_rating": 5, 
    "review_count": 2
    },
    {
        "slug": "t_wo_restraunt", // Its like a UUID
        "name": "T-Wo Restaurant", // Full name of restraunt
        "locale": "Ipoh", // (E.g. Bukit Bintang)
        "location": "Perak", // (E.g. KL, Selangor)
        "price_range": "40-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Hotpot","Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"011-5984-5364",
        "operation_hour": {
            "monday":[
                { "start": "1700", "end": "0000" }
            ],
            "tuesday":[
                { "start": "1700", "end": "0000" }
            ],
            "wednesday":[
                { "start": "1700", "end": "0000" }
            ],
            "thursday":[
                { "start": "1700", "end": "0000" }
            ],
            "friday":[
                { "start": "1700", "end": "0000" }
            ],
            "saturday":[
                { "start": "1700", "end": "0000" }
            ],
            "sunday":[
                { "start": "1700", "end": "0000" }
            ],
        },
        "image":"static/img/t_wo_restraunt/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/t_wo_restraunt/gallery/1.jpg",
            "static/img/t_wo_restraunt/gallery/2.jpg",
            "static/img/t_wo_restraunt/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Evelyn Kong",
            "rating": 5, 
            "comment": "There were 9 of us and we had the all you can eat package each. The service was excellent and the waiters and waitresses were really attentive - they came to us within seconds of us ringing the bell in spite of it being a busy day. We were celebrating 2 birthdays on that occasion and they gave us a discount too! The staff came in with 2 little birthday cakes and sang a birthday song to us - extra brownie points for going beyond the call of duty! Thank you. :)",
        },
        {
            "username": "jiamun",
            "rating": 5,
            "comment": "I had a fantastic experience at this hot pot restaurant. The ingredients were fresh, the broth was flavorful, and the portions were generous. The service was friendly and attentive, and the atmosphere was clean and comfortable.",
        }
    ],
    "average_rating": 5, 
    "review_count": 2
    },
    {
        "slug": "the_blossom", // Its like a UUID
        "name": "The Blossom", // Full name of restraunt
        "locale": "Balok Beach", // (E.g. Bukit Bintang)
        "location": "Kuantan", // (E.g. KL, Selangor)
        "price_range": "40-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Asian", "Chinese", "Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"09-544-7333",
        "operation_hour": {
            "monday":[
                { "start": "1130", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "tuesday":[
                { "start": "1130", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "wednesday":[
                { "start": "1130", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "thursday":[
                { "start": "1130", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "friday":[
                { "start": "1130", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "saturday":[
                { "start": "0900", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "sunday":[
                { "start": "0900", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
        },
        "image":"static/img/the_blossom/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/the_blossom/gallery/1.jpg",
            "static/img/the_blossom/gallery/2.jpg",
            "static/img/the_blossom/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "clyejie",
            "rating": 5, 
            "comment": "My parents went to this restaurant to have lunch, and when they first tried the dim sum, they genuinely thought it was prepared by a Hong Kong chef, it was that good! To their surprise, they later found out the chef is actually Malaysian, Chef Azrul! They were truly impressed. The flavors were incredibly authentic, and every dish was crafted with such delicate skill. Absolutely everything they tried was delicious.",
        },
        {
            "username": "Mira Zakaria",
            "rating": 4,
            "comment": "The dim sum that we ordered is good. So many fresh prawn stuffed in it. The beef szechuan just nice and not too spicy. The bean curd was piping hot sizzling when served and delicious too. The fried rice & fried carrot cake a bit bland taste. The mushroom & crab meat soup was nice. Just to note that it's not real crabmeat.. it's crab filamen.",
        },
        {
            "username": "Be Thankful",
            "rating": 4,
            "comment": "Perhaps one of the best dim sum restaurant in this district. Honestly, it's so hard to find a good dim sum place here in Kuantan. As far as I can remember, everything was good from service to food.. But this time, the 1st time we came back for dim sum after MCO. Waiting time for table is fairly acceptable due to SOP, but serving time is kinda out of star for a hotel level. Management should take initiative as your operating staff is really shorthanded. With 2 staff serving 2 dimsum cart for the whole dining area during peak season. 2 waitress doing cleaning and setting up, and the worst one of them has to run over to cashier for bill settlement. Kudos to their working attitude, still smiling while rushing up down left right. Really can't blame them for the waiting time, but management should take note.",
        },
        {
            "username": "Richardo Cruz",
            "rating": 1,
            "comment": "Came for the seafood grill dinner and we were very disappointed - poor quality food and no seafood - only prawns and calamari - 75 rm each",
        }
    ],
    "average_rating": 4.5, 
    "review_count": 4
    },
    {
        "slug": "beans_factory", // Its like a UUID
        "name": "Beans_Factory_Kuantan", // Full name of restraunt
        "locale": "Pahang", // (E.g. Bukit Bintang)
        "location": "Kuantan", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Dessert","Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"011-2077-3365",
        "operation_hour": {
            "monday":[
                { "start": "1230", "end": "0000" }
            ],
            "tuesday":[
                { "start": "1230", "end": "0000" }
            ],
            "wednesday":[
                { "start": "1230", "end": "0000" }
            ],
            "thursday":[
                { "start": "1230", "end": "0000" }
            ],
            "friday":[
                { "start": "1230", "end": "0000" }
            ],
            "saturday":[
                { "start": "1230", "end": "0000" }
            ],
            "sunday":[
                { "start": "1230", "end": "0000" }
            ],
        },
        "image":"static/img/beans_factory/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/beans_factory/gallery/1.jpg",
            "static/img/beans_factory/gallery/2.jpg",
            "static/img/beans_factory/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Yen Chou",
            "rating": 3, 
            "comment": "Like the design of this dessert shop. A good place to hang out and enjoy cool dessert on a hot day. It’s a typical self service shop where you need to order at the counter and get the food from the counter by yourself. Portion is considered big for me. Too bad the fried chicken was not available on the day of my visit.",
        },
        {
            "username": "Khaleda Nasir",
            "rating": 4,
            "comment": "My fav place to get a dessert at affordable price. I always take away. But every time i come, staff would gather at counter and chit chat that consider loud. Other that this place is recommended. Worth try",
        },
        {
            "username": "Rose.A Majid",
            "rating": 4, 
            "comment": "Simplistic decor, clean & decent.Usually this place is full with crowds..but was lucky enough to find that it was still early and the cafe was empty..Nice bean curd desserts, which is their specialty..Mango Shaved Ice was yummy 🤤..Portions are generous, great for sharing .. reasonable price 👍will come again to try the rest 😉",
        },
    ],
    "average_rating": 3.9, 
    "review_count": 3
    },
    {
        "slug": "farouk_maju_restraunt", // Its like a UUID
        "name": "Farouk Maju Restaurant", // Full name of restraunt
        "locale": "Pahang", // (E.g. Bukit Bintang)
        "location": "Kuantan", // (E.g. KL, Selangor)
        "price_range": "1-20", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Mamak","Halal","Malaysian","Indian"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"",
        "operation_hour": {
            "monday":[
                { "start": "0000", "end": "0000" }
            ],
            "tuesday":[
                { "start": "0000", "end": "0000" }
            ],
            "wednesday":[
                { "start": "0000", "end": "0000" }
            ],
            "thursday":[
                { "start": "0000", "end": "0000" }
            ],
            "friday":[
                { "start": "0000", "end": "0000" }
            ],
            "saturday":[
                { "start": "0000", "end": "0000" }
            ],
            "sunday":[
                { "start": "0000", "end": "0000" }
            ],
        },
        "image":"static/img/farouk_maju_restraunt/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/farouk_maju_restraunt/gallery/1.jpg",
            "static/img/farouk_maju_restraunt/gallery/2.jpg",
            "static/img/farouk_maju_restraunt/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Ashborn Shadow Monarch",
            "rating": 3, 
            "comment": "This Mamak is quite expensive compare to other place. Taste is so so , nothing suprised.",
        },
        {
            "username": "Kaal_601",
            "rating": 3,
            "comment": "SG family on Road Trip to Kuantan during RMCO 26 to 28 June 2020. Normal affordable Indian Muslim food. Service fast and efficient. Staff very friendly and helpful. Great location to chill and relax. Good location for people watching. Ample open space parking lots. Don’t forget to put parking coupon (0.65 cents per hour) from 8am to 6pm except Sundays and Public Holidays. The parking coupons are on sale here.",
        }
    ],
    "average_rating": 3, 
    "review_count": 2
    },
    {
        "slug": "haroo_korean_restraunt", // Its like a UUID
        "name": "Haroo Korean Restaurant", // Full name of restraunt
        "locale": "Langkawi", // (E.g. Bukit Bintang)
        "location": "Kedah", // (E.g. KL, Selangor)
        "price_range": "60-80", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Korean", "Non_Halal", "Seafood", "Vegan","Non-Vegan"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"012-634-4939",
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
            ],
        },
        "image":"static/img/haroo_korean_restraunt/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/haroo_korean_restraunt/gallery/1.jpg",
            "static/img/haroo_korean_restraunt/gallery/2.jpg",
            "static/img/haroo_korean_restraunt/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "niclas",
            "rating": 5, 
            "comment": "First thing that you feel is that the team and especially the chef is loving what they are doing. And so is the food. It’s delicious! We visited Haroos 2 times and if we would not leave tomorrow, likely we would have visited it another time. Excellent food and service. We highly recommend it!",
        },
        {
            "username": "Maria",
            "rating": 5,
            "comment": "The food was prepared very quickly, the service was great - it seems like this place is run by a very efficient Korean lady and she is supervising everything & everyone. We got free ice cream for dessert & plum tea. Very good customer service!",
        },
        {
            "username": "Bob Den Creejen",
            "rating": 5,
            "comment": "We visited Haroo twice during our stay in Langkawi, thats how much we loved it! The chicken bokkeum was especially delicious. The owner is very kind, and at the end of our meal we even got a small ice cream and iced tea on the house. Great food and a warm, welcoming atmosphere. Highly recommended!",
        },
        {
            "username": "Ain Faisal",
            "rating": 5,
            "comment": "I went to Haroo to eat tteokbokki but sadly, takda tteokbokki. Thus, I ordered Bibimbap & Jjigae. Delicious meal! The customer service well done! We were asking if the food is good— three times 🤣 When we're done with our meal, they serve us ice cream & passion tea. I enjoyed there even was a bit shy because they always make sure that you're okay! Worth my money tho 😆",
        }
    ],
    "average_rating": 5, 
    "review_count": 4
    },
    {
        "slug": "shun_fa_bak_kut_teh", // Its like a UUID
        "name": "Restaurant Shun Fa Bak Kut Teh", // Full name of restraunt
        "locale": "Johor Darul Ta'zim", // (E.g. Bukit Bintang)
        "location": "Johor Bahru", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Chinese", "Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"016-752-8408",
        "operation_hour": {
            "monday":[
                { "start": "", "end": "" }
            ],
            "tuesday":[
                { "start": "0800", "end": "2015" }
            ],
            "wednesday":[
                { "start": "0800", "end": "2015" }
            ],
            "thursday":[
                { "start": "0800", "end": "2015" }
            ],
            "friday":[
                { "start": "0800", "end": "2015" }
            ],
            "saturday":[
                { "start": "0800", "end": "2015" }
            ],
            "sunday":[
                { "start": "0800", "end": "2015" }
            ],
        },
        "image":"static/img/shun_fa_bak_kut_teh/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/shun_fa_bak_kut_teh/gallery/1.jpg",
            "static/img/shun_fa_bak_kut_teh/gallery/2.jpg",
            "static/img/shun_fa_bak_kut_teh/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Jenny A",
            "rating": 2, 
            "comment": "Really disappointed in the bak kut teh. Very bland with no flavour depth. You get 5 pieces of pork, 2 pieces of pork liver and some mushrooms if order one pax. I don't eat organ so request to remove liver but didn't get anything else to replace. After adding toppings, the meal ended up costing RM30 for one pax. Can request to add soup broth for free. Overall this bak kut teh is too bland for my liking. Would not recommend.",
        },
        {
            "username": "Pimalyn",
            "rating": 3,
            "comment": "It's ok. Not bad. If you like plain soup less herbs and not sweet.",
        }
    ],
    "average_rating": 2.5, 
    "review_count": 2
    },
    {
       "slug": "omu_house_japanese_restaurant",
       "name": "OMU HOUSE Japanese Restaurant 欧姆屋日式洋食餐厅",
       "locale": "G-17, Jalan Mutiara Emas 10/19, Taman Mount Austin",
       "location": "Johor Bahru, Johor Darul Ta'zim, Malaysia",
       "price_range": "20-80",
       "cuisine":["Japanese", "Yōshoku", "Curry", "Omu Rice", "Noodles"],
       "phone_number":"+60 10-363 3282",
       "operation_hour": {
              "monday":[
                     { "start": "1130", "end": "2130" }
              ],
              "tuesday":[
                     { "start": "1130", "end": "2130" }
              ],
              "wednesday":[
                     { "start": "1130", "end": "2130" }
              ],
              "thursday":[
                     { "start": "1130", "end": "2130" }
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
              "image":"static/img/omu_house_japanese_restaurant/main.jpg",
              "gallery":[
                     'static/img/omu_house_japanese_restaurant/main.jpg',
                     'static/img/omu_house_japanese_restaurant/gallery/1.jpg',
                     'static/img/omu_house_japanese_restaurant/gallery/2.jpg',
                     'static/img/omu_house_japanese_restaurant/gallery/3.jpg',
              ],
       "reviews": [
              {
                     "username": "Dixon Lim",
                     "rating": 5,
                     "comment": "The Omu Curry Rice here is absolutely fantastic! The curry sauce is rich and savory, and the omu egg on top is cooked to perfection, adding a beautiful, fragrant touch. The portion size is generous for the price. This is definitely a must-try for any fan of Japanese curry dishes in Johor Bahru."
              },
              {
                     "username": "Chloe W.",
                     "rating": 5,
                     "comment": "I love the atmosphere! It really feels like walking into an authentic Japanese Izakaya, with its dim lighting and traditional decor. The menu variety is huge, offering everything from noodles and curry to classic set meals. A perfect place to relax and enjoy a slow, satisfying meal with friends."
              },
              {
                     "username": "Ahmad Rasyid",
                     "rating": 5,
                     "comment": "The fresh seafood side dish was the highlight of my meal—the flavor was truly profound and memorable. It’s clear they use quality ingredients. The prices are very reasonable for the high standard of Japanese food you get. High value for money here, I will definitely be back to try more of their specialties!"
              },
              {
                     "username": "Jenny Tan",
                     "rating": 4,
                     "comment": "Ordered the udon noodles paired with the duck breast. While the udon itself was pretty standard, the duck breast was cooked perfectly and had a strong, delicious flavor that complemented the noodles well. Overall, it's solid, basic Japanese food done right, and the friendly service staff were very attentive."
              },
              {
                     "username": "Marcus K.",
                     "rating": 3,
                     "comment": "The food quality is good, I enjoyed my meal and the duck breast was a stand-out. However, the service pacing felt a bit slow, and it took a while to get our order, even though the restaurant wasn't completely full. Good food and ambiance, but they need to speed up service during peak hours."
              },
              {
                     "username": "Siti Nur",
                     "rating": 5,
                     "comment": "A true hidden gem in Taman Mount Austin. The food presentation is neat and the team clearly takes pride in their work. We felt very welcomed, the service was excellent, and the attention to detail in the decor made for a wonderful dining experience. Highly recommend for a relaxed Japanese dinner."
              },
              {
                     "username": "Ben Lee",
                     "rating": 5,
                     "comment": "The sashimi was incredibly fresh and the chawanmushi was served piping hot with plenty of ingredients—a sign of quality. They clearly focus on the freshness of their ingredients. Great portions, great taste, and a very extensive menu that will make you want to come back and try everything!"
              }
       ],
    "average_rating": 4.6,
    "review_count": 7
    },
    {
    "slug": "village_noodle_and_chicken_rice_shop",
    "name": "Village Noodle and Chicken Rice Shop",
    "locale": "Kuala Krai, 18000 Kuala Krai",
    "location": "Kelantan, Malaysia",
    "price_range": "5-25",
    "cuisine": ["Malaysian", "Chicken Rice", "Noodles"],
    "phone_number": "+60 10-813 8338",
    "operation_hour": {
        "monday": [
            {
                "start": "0530","end": "1450"
            }
        ],
        "tuesday": [
            {
                "start": "0530", "end": "1450"
            }
        ],
        "wednesday": [
            {
                "start": "0530", "end": "1450"
            }
        ],
        "thursday": [
            {
                "start": "0530", "end": "1450"
            }
        ],
        "friday": [
            {
                "start": "0530", "end": "1450"
            }
        ],
        "saturday": [
            {
                "start": "0000", "end": "0000","status": "Closed"
            }
        ],
        "sunday": [
            {
                "start": "0530", "end": "1450"
            }
        ]
    },
    "image": "static/img/village_noodle_and_chicken_rice_shop/main.jpg",
    "gallery": [
        "static/img/village_noodle_and_chicken_rice_shop/gallery/1.jpg"
    ],
    "reviews": [
        {
            "username": "Mei Ling",
            "rating": 5,
            "comment": "Best chicken rice in Kuala Krai! The steamed chicken is incredibly tender and juicy, and the rice is fragrant and oily, just the way it should be. A must-try for a simple, satisfying lunch that hits the spot every time. High quality and great value."
        },
        {
            "username": "Khairul Nizam",
            "rating": 4,
            "comment": "I enjoyed the 'Sai To' fish ball noodles. The fish balls were remarkably bouncy and tasted very fresh. Great value for money, but be prepared for a bit of a wait; the place gets quite crowded, especially around noon. Worth the queue!"
        },
        {
            "username": "Diana S.",
            "rating": 4,
            "comment": "A solid local spot for a quick and flavorful breakfast or lunch. Their curry noodles are spicy and have a rich, complex flavor that is truly satisfying. The portion sizes are generous, and the service is surprisingly quick despite the rush."
        },
        {
            "username": "Jacky Lee",
            "rating": 3,
            "comment": "The chicken rice was okay today, but I definitely prefer the roasted chicken to the steamed one, which was a little dry. The complimentary soup was unfortunately quite bland. It's a standard kopitiam experience—nothing too special, but it's a reliable option."
        },
        {
            "username": "Fatimah Z.",
            "rating": 3,
            "comment": "The noodles I ordered were slightly overcooked and soft, which was a bit disappointing. However, the homemade chili sauce saved the dish, it is seriously fantastic and packed with heat! I will give it another try and order the chicken rice next time."
        },
        {
            "username": "Ben Tan",
            "rating": 3,
            "comment": "Very affordable prices, which is a major plus. The ambiance is a typical, simple, non-air-conditioned local shop, so don't expect fine dining. You need to come early as they tend to sell out of popular side dishes and even certain parts of the chicken quickly."
        }
    ],
    "average_rating": 3.7,
    "review_count": 6
    },
    {
    "slug": "shima_selera_kampung",
    "name": "Shima Selera Kampung",
    "locale": "Guchil, 18000 Kuala Krai",
    "location": "Kelantan, Malaysia",
    "price_range": "5-30",
    "cuisine": [
        "Kelantanese",
        "Malay",
        "Nasi Berlauk",
        "Ikan Bakar",
        "Traditional Desserts"
    ],
    "phone_number": "+60 9-960 0776",
    "operation_hour": {
        "monday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ],
        "tuesday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ],
        "wednesday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ],
        "thursday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ],
        "friday": [
            {
                "start": "1600",
                "end": "2000"
            }
        ],
        "saturday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ],
        "sunday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ]
    },
    "image": "static/img/shima_selera_kampung/main.jpg",
    "gallery": [
        "static/img/shima_selera_kampung/gallery/1.jpg",
        "static/img/shima_selera_kampung/gallery/2.jpg",
        "static/img/shima_selera_kampung/gallery/3.jpg"
    ],
    "reviews": [
        {
            "username": "Izzan Khalzani",
            "rating": 5,
            "comment": "Lokasi sangat strategik tepi jalan besar, parking pun senang. Menu nasi berlauk banyak pilihan dan harganya sangat murah! Suasana kedai bersih dan staff sangat mesra. Mee Celup dia memang PADU! Highly recommended."
        },
        {
            "username": "Bagos Yanwar",
            "rating": 5,
            "comment": "Sedap, habis licin! The food here is genuinely good Kelantanese cooking. I tried the Nasi Berlauk Gulai Ikan, and it was rich and flavorful. It’s affordable and satisfying. This place is a gem."
        },
        {
            "username": "Kai Chyi",
            "rating": 5,
            "comment": "Makanan sedap dan harganya sangat berpatutan. Pilihan lauk pauk ada macam-macam, dari ayam percik hingga ulam segar. I came for the variety and was completely satisfied. Highly recommended for a true taste of 'selera kampung'."
        },
        {
            "username": "Naufal Juliansyah",
            "rating": 4,
            "comment": "Many selection of food here. I particularly enjoyed the beef soup (Sup Daging), it was delicious and hearty. They also have great traditional desserts like Laksam and Bubur Pulut Hitam. The price is inexpensive, but parking can be limited during lunchtime."
        },
        {
            "username": "Michelle Jeremya",
            "rating": 4,
            "comment": "Good Malay traditional menu with a large amount of choice for nasi campur. The prices are very reasonable, especially considering the current inflation. You definitely need to try their Ayam Berempah—it’s crispy and packed with flavor. A solid choice for lunch."
        },
        {
            "username": "Azimah Hassan",
            "rating": 4,
            "comment": "The food is fresh and the service is fast, especially considering how busy they are. I recommend the Ikan Bakar (grilled fish) paired with their sambal. The only drawback is the crowd, which can make dining feel a bit rushed, but it's understandable for such a popular spot."
        },
        {
            "username": "Hafiz T.",
            "rating": 3,
            "comment": "It's a decent nasi berlauk spot, but sometimes the selection runs out quickly if you arrive late. The Kerabu Pucuk Paku was a bit too spicy for me. It’s an average, affordable spot for local food, but not always consistent in taste."
        },
        {
            "username": "Farid L.",
            "rating": 3,
            "comment": "I came expecting great things but the Teresek Jantung Pisang was a bit too salty. The service was polite, but they forgot one of our drink orders. It's a standard and budget-friendly option, but there's room for improvement in consistency and order accuracy."
        }
    ],
    "average_rating": 4.1,
    "review_count": 8
},
    {
    "slug": "hakshan_usj_taipan",
    "name": "Hakshan USJ Taipan (客善)",
    "locale": "33, Jalan USJ 10/1g, Taipan Business Centre",
    "location": "47620 Subang Jaya, Selangor, Malaysia",
    "price_range": "15-40",
    "cuisine": [
        "Hakka",
        "Chinese",
        "Traditional Malaysian"
    ],
    "phone_number": "+60 3-5888 5848",
    "operation_hour": {
        "monday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "tuesday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "wednesday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "thursday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "friday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "saturday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "sunday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ]
    },
    "image": "static/img/hakshan_usj_taipan/main.jpg",
    "gallery": [
        "static/img/hakshan_usj_taipan/gallery/1.jpg",
        "static/img/hakshan_usj_taipan/gallery/2.jpg",
        "static/img/hakshan_usj_taipan/gallery/3.jpg",
        "static/img/hakshan_usj_taipan/gallery/4.jpg",
        "static/img/hakshan_usj_taipan/gallery/5.jpg",
        "static/img/hakshan_usj_taipan/gallery/6.jpg"
    ],
    "reviews": [
        {
            "username": "Eunice L.",
            "rating": 5,
            "comment": "The **Hakka Lei Cha** here is a must-try! The Traditional Lei Cha Fried Rice is packed with flavor, and the herbal taste of the Lei Cha is both fresh and authentic. It's great to support a place with a charitable model. Great food and a great cause."
        },
        {
            "username": "Chef Wong",
            "rating": 5,
            "comment": "A standout Hakka experience! I highly recommend the **Pork Trotter in Black Vinegar**. The balance of sweet and sour vinegar was perfectly executed, giving it a savory depth. The pork was tender yet firm, soaking up the rich flavors. A true highlight for any Hakka food lover."
        },
        {
            "username": "Ahmad S.",
            "rating": 5,
            "comment": "The **Steamed Chicken with Scallion** was tasty and full of flavours, just as advertised. Portions are generous, making it excellent value for money. The ambiance is relaxed and comfortable, making it perfect for a family dinner."
        },
        {
            "username": "Ivy Tan",
            "rating": 5,
            "comment": "Fantastic service and a wonderfully warm, inviting atmosphere. The staff are friendly and attentive. We tried the **Crispy Pork Belly** and it was beautifully seasoned and crispy. The traditional **Rice-Wine Soup** was comforting and medicinal—a perfect dish."
        },
        {
            "username": "Jeff K.",
            "rating": 5,
            "comment": "This place has the best **Hakka Trio-Sauce Chicken** I've tasted in Subang Jaya. The sauces are complex and the chicken is cooked perfectly. It's a top choice for authentic Chinese cuisine in Taipan. Always a satisfying meal."
        },
        {
            "username": "Sara M.",
            "rating": 5,
            "comment": "Excellent value for money and a great spot for group dining. Their **Wild Boar Curry** is highly flavourful and a regular hit with my friends. It’s comforting to know that this restaurant also has a philanthropic ethos, making the dining experience feel more meaningful."
        },
        {
            "username": "Marcus C.",
            "rating": 5,
            "comment": "I enjoyed the wide array of traditional dishes. The soups, particularly the **Black Chicken Soup with Black Beans**, were rich and nourishing. The location is convenient, and the overall experience truly delivers cultural authenticity."
        },
        {
            "username": "Lily H.",
            "rating": 3,
            "comment": "A mixed experience. The flavour of the **Abacus Seeds** (Suan Pan Zi) was good, but the texture was unfortunately too soft, which took away from the expected chewiness. However, the Pork Trotter in Black Vinegar was fantastic, so I would return, but perhaps avoid that specific side dish."
        }
    ],
    "average_rating": 4.7,
    "review_count": 8
},
  {
        "slug": "garage_51", // Its like a UUID
        "name": "Garage 51", // Full name of restraunt
        "locale": "Bandar Sunway", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Western","Café", "Dessert", "Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"012-321-6476",
        "operation_hour": {
            "monday":[
                { "start": "1000", "end": "2200" }
            ],
            "tuesday":[
                { "start": "1000", "end": "2200" }
            ],
            "wednesday":[
                { "start": "1000", "end": "2200" }
            ],
            "thursday":[
                { "start": "1000", "end": "2200" }
            ],
            "friday":[
                { "start": "1000", "end": "2200" }
            ],
            "saturday":[
                { "start": "1000", "end": "2200" }
            ],
            "sunday":[
                { "start": "1000", "end": "2200" }
            ],
        },
        "image":"static/img/garage_51/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/garage_51/gallery/1.jpg",
            "static/img/garage_51/gallery/2.jpg",
            "static/img/garage_51/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Lee Kyle Farr",
            "rating": 5, 
            "comment": "Holy moly, it tastes so good, i will suggest it to my mom!!!",
        },
        {
            "username": "Asmongold",
            "rating": 5,
            "comment": "I like the burgers.",
        }
    ],
    "average_rating": 5, 
    "review_count": 2
    },

    {
        "slug": "esquire_kitchen", // Its like a UUID
        "name": "Esquire Kitchen", // Full name of restraunt
        "locale": "Bandar Sunway", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Chinese","Asian", "Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"03-5636-0878",
        "operation_hour": {
            "monday":[
                { "start": "1030", "end": "2130" }
            ],
            "tuesday":[
                { "start": "1030", "end": "2130" }
            ],
            "wednesday":[
                { "start": "1030", "end": "2130" }
            ],
            "thursday":[
                { "start": "1030", "end": "2130" }
            ],
            "friday":[
                { "start": "1030", "end": "2130" }
            ],
            "saturday":[
                { "start": "1030", "end": "2130" }
            ],
            "sunday":[
                { "start": "1030", "end": "2130" }
            ],
        },
        "image":"static/img/esquire_kitchen/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/esquire_kitchen/gallery/1.jpg",
            "static/img/esquire_kitchen/gallery/2.jpg",
            "static/img/esquire_kitchen/gallery/3.jpg",
        ],
        "reviews": [
        {
            "username": "Verinica Pinto",
            "rating": 5, 
            "comment": "Dinner at Esquire on a weekday night was superb. Friendly service. Food served quickly, was tasty n good portion. Not crowded. With fish n drinks, bill came up to about rm50+ per head.",
        },
        {
            "username": "kok sen",
            "rating": 4,
            "comment": "We ordered the Mapo Taufu, fried shanghai dumpling and stir fried chicken with paprika, the dishes are quite big portion even we ordered small size. The Mapo taufu taste just nice, not so spicy or salty. While the stir fried chicken with paprika was a bit salty. The fried shanghai dumpling taste delicious. The environment was very clean, spacious and comfortable",
        },
        {
            "username": "Bayliet",
            "rating": 3,
            "comment": "It is mid.",
        },
        {
            "username": "Buffelo Yamero",
            "rating": 2,
            "comment": "In my opinion, the food quality doesn't match the price, hope to see improvement in future.",
        }
    ],
    "average_rating": 3.5, 
    "review_count": 4
    },

    {
        "slug": "zok_noodle_house", // Its like a UUID
        "name": "Zok Noodle House", // Full name of restraunt
        "locale": "Bandar Sunway", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Asian","Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"016-225-6630",
        "operation_hour": {
            "monday":[
                { "start": "1030", "end": "2130" }
            ],
            "tuesday":[
                { "start": "1030", "end": "2130" }
            ],
            "wednesday":[
                { "start": "1030", "end": "2130" }
            ],
            "thursday":[
                { "start": "1030", "end": "2130" }
            ],
            "friday":[
                { "start": "1030", "end": "2130" }
            ],
            "saturday":[
                { "start": "1030", "end": "2130" }
            ],
            "sunday":[
                { "start": "1030", "end": "2130" }
            ],
        },
        "image":"static/img/zok_noodle_house/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/zok_noodle_house/gallery/1.jpg",
            "static/img/zok_noodle_house/gallery/2.jpg",
            "static/img/zok_noodle_house/gallery/3.jpg",
        ],
        "reviews": [
        {
            "username": "Sun Jin Woo",
            "rating": 5, 
            "comment": "GOAT",
        },
        {
            "username": "Wa Chai",
            "rating": 5,
            "comment": "I love the Dai Bao so much, will come for it again!",
        }
    ],
    "average_rating": 5, 
    "review_count": 2
    },
    {
        "slug": "the_musuem", // Its like a UUID
        "name": "The Musuem", // Full name of restraunt
        "locale": "Ipoh Greentown", // (E.g. Bukit Bintang)
        "location": "Perak", // (E.g. KL, Selangor)
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Chinese", "Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"05-246-0688",
        "operation_hour": {
            "monday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "tuesday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "wednesday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "thursday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "friday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "saturday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
            "sunday":[
                { "start": "1200", "end": "1500" },
                { "start": "1730", "end": "2230" }
            ],
        },
        "image":"static/img/the_musuem/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/the_musuem/gallery/1.jpg",
            "static/img/the_musuem/gallery/2.jpg",
            "static/img/the_musuem/gallery/3.jpg",
        ],
        "reviews": [
        {
            "username": "Mocha Mochi",
            "rating": 5, 
            "comment": "Holy moly I like their seafood so much.",
        },
        {
            "username": "Racso",
            "rating": 4,
            "comment": "The Tor Dei Cha Xiu was a chef-kiss, but now the pork quality they use isn't really good, wish they will change.",
        },
        {
            "username": "Ah Beng",
            "rating": 5, 
            "comment": "Always crowded, had to wait long for it, but worth the time",
        }
    ],
    "average_rating": 4.7, 
    "review_count": 3
    },
    {
        "slug": "sushi_zento", // Its like a UUID
        "name": "Sushi Zento", // Full name of restraunt
        "locale": "Ipoh Garden", // (E.g. Bukit Bintang)
        "location": "Perak", // (E.g. KL, Selangor)
        "price_range": "20-140", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Japanese","Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"016-425-2966",
        "operation_hour": {
            "monday":[
                { "start": "1130", "end": "1415" },
                { "start": "1800", "end": "2145" }
            ],
            "tuesday":[
                { "start": "1130", "end": "1415" },
                { "start": "1800", "end": "2145" }
            ],
            "wednesday":[
                { "start": "1130", "end": "1415" },
                { "start": "1800", "end": "2145" }
            ],
            "thursday":[
                { "start": "1130", "end": "1415" },
                { "start": "1800", "end": "2145" }
            ],
            "friday":[
                { "start": "1130", "end": "2200" }
            ],
            "saturday":[
                { "start": "1130", "end": "2200" }
            ],
            "sunday":[
                { "start": "1130", "end": "2200" }
            ],
        },
        "image":"static/img/sushi_zento/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/sushi_zento/gallery/1.jpg",
            "static/img/sushi_zento/gallery/2.jpg",
            "static/img/sushi_zento/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Chai Peilin",
            "rating": 5, 
            "comment": "Great service, the food came out quickly and was of high quality. Especially my favourite sashimi was very fresh.",
        },
        {
            "username": "Roben",
            "rating": 5,
            "comment": "Overall, a great experience at this restaurant. The food was fresh and tasted great. Especially the sushi and sashimi, which were clearly made with quality ingredients. The atmosphere was amazing and clean, perfect for a casual dinner or catching up with friends. Service was polite and attentive without being intrusive. I’d definitely consider coming back.",
        }
    ],
    "average_rating": 5, 
    "review_count": 2
    },
    {
        "slug": "t_wo_restraunt", // Its like a UUID
        "name": "T-Wo Restaurant", // Full name of restraunt
        "locale": "Ipoh", // (E.g. Bukit Bintang)
        "location": "Perak", // (E.g. KL, Selangor)
        "price_range": "40-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Hotpot","Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"011-5984-5364",
        "operation_hour": {
            "monday":[
                { "start": "1700", "end": "0000" }
            ],
            "tuesday":[
                { "start": "1700", "end": "0000" }
            ],
            "wednesday":[
                { "start": "1700", "end": "0000" }
            ],
            "thursday":[
                { "start": "1700", "end": "0000" }
            ],
            "friday":[
                { "start": "1700", "end": "0000" }
            ],
            "saturday":[
                { "start": "1700", "end": "0000" }
            ],
            "sunday":[
                { "start": "1700", "end": "0000" }
            ],
        },
        "image":"static/img/t_wo_restraunt/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/t_wo_restraunt/gallery/1.jpg",
            "static/img/t_wo_restraunt/gallery/2.jpg",
            "static/img/t_wo_restraunt/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Evelyn Kong",
            "rating": 5, 
            "comment": "There were 9 of us and we had the all you can eat package each. The service was excellent and the waiters and waitresses were really attentive - they came to us within seconds of us ringing the bell in spite of it being a busy day. We were celebrating 2 birthdays on that occasion and they gave us a discount too! The staff came in with 2 little birthday cakes and sang a birthday song to us - extra brownie points for going beyond the call of duty! Thank you. :)",
        },
        {
            "username": "jiamun",
            "rating": 5,
            "comment": "I had a fantastic experience at this hot pot restaurant. The ingredients were fresh, the broth was flavorful, and the portions were generous. The service was friendly and attentive, and the atmosphere was clean and comfortable.",
        }
    ],
    "average_rating": 5, 
    "review_count": 2
    },
    {
        "slug": "the_blossom", // Its like a UUID
        "name": "The Blossom", // Full name of restraunt
        "locale": "Balok Beach", // (E.g. Bukit Bintang)
        "location": "Kuantan", // (E.g. KL, Selangor)
        "price_range": "40-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Asian", "Chinese", "Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"09-544-7333",
        "operation_hour": {
            "monday":[
                { "start": "1130", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "tuesday":[
                { "start": "1130", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "wednesday":[
                { "start": "1130", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "thursday":[
                { "start": "1130", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "friday":[
                { "start": "1130", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "saturday":[
                { "start": "0900", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
            "sunday":[
                { "start": "0900", "end": "1430" },
                { "start": "1830", "end": "2200" }
            ],
        },
        "image":"static/img/the_blossom/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/the_blossom/gallery/1.jpg",
            "static/img/the_blossom/gallery/2.jpg",
            "static/img/the_blossom/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "clyejie",
            "rating": 5, 
            "comment": "My parents went to this restaurant to have lunch, and when they first tried the dim sum, they genuinely thought it was prepared by a Hong Kong chef, it was that good! To their surprise, they later found out the chef is actually Malaysian, Chef Azrul! They were truly impressed. The flavors were incredibly authentic, and every dish was crafted with such delicate skill. Absolutely everything they tried was delicious.",
        },
        {
            "username": "Mira Zakaria",
            "rating": 4,
            "comment": "The dim sum that we ordered is good. So many fresh prawn stuffed in it. The beef szechuan just nice and not too spicy. The bean curd was piping hot sizzling when served and delicious too. The fried rice & fried carrot cake a bit bland taste. The mushroom & crab meat soup was nice. Just to note that it's not real crabmeat.. it's crab filamen.",
        },
        {
            "username": "Be Thankful",
            "rating": 4,
            "comment": "Perhaps one of the best dim sum restaurant in this district. Honestly, it's so hard to find a good dim sum place here in Kuantan. As far as I can remember, everything was good from service to food.. But this time, the 1st time we came back for dim sum after MCO. Waiting time for table is fairly acceptable due to SOP, but serving time is kinda out of star for a hotel level. Management should take initiative as your operating staff is really shorthanded. With 2 staff serving 2 dimsum cart for the whole dining area during peak season. 2 waitress doing cleaning and setting up, and the worst one of them has to run over to cashier for bill settlement. Kudos to their working attitude, still smiling while rushing up down left right. Really can't blame them for the waiting time, but management should take note.",
        },
        {
            "username": "Richardo Cruz",
            "rating": 1,
            "comment": "Came for the seafood grill dinner and we were very disappointed - poor quality food and no seafood - only prawns and calamari - 75 rm each",
        }
    ],
    "average_rating": 4.5, 
    "review_count": 4
    },
    {
        "slug": "beans_factory", // Its like a UUID
        "name": "Beans_Factory_Kuantan", // Full name of restraunt
        "locale": "Pahang", // (E.g. Bukit Bintang)
        "location": "Kuantan", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Dessert","Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"011-2077-3365",
        "operation_hour": {
            "monday":[
                { "start": "1230", "end": "0000" }
            ],
            "tuesday":[
                { "start": "1230", "end": "0000" }
            ],
            "wednesday":[
                { "start": "1230", "end": "0000" }
            ],
            "thursday":[
                { "start": "1230", "end": "0000" }
            ],
            "friday":[
                { "start": "1230", "end": "0000" }
            ],
            "saturday":[
                { "start": "1230", "end": "0000" }
            ],
            "sunday":[
                { "start": "1230", "end": "0000" }
            ],
        },
        "image":"static/img/beans_factory/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/beans_factory/gallery/1.jpg",
            "static/img/beans_factory/gallery/2.jpg",
            "static/img/beans_factory/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Yen Chou",
            "rating": 3, 
            "comment": "Like the design of this dessert shop. A good place to hang out and enjoy cool dessert on a hot day. It’s a typical self service shop where you need to order at the counter and get the food from the counter by yourself. Portion is considered big for me. Too bad the fried chicken was not available on the day of my visit.",
        },
        {
            "username": "Khaleda Nasir",
            "rating": 4,
            "comment": "My fav place to get a dessert at affordable price. I always take away. But every time i come, staff would gather at counter and chit chat that consider loud. Other that this place is recommended. Worth try",
        },
        {
            "username": "Rose.A Majid",
            "rating": 4, 
            "comment": "Simplistic decor, clean & decent.Usually this place is full with crowds..but was lucky enough to find that it was still early and the cafe was empty..Nice bean curd desserts, which is their specialty..Mango Shaved Ice was yummy 🤤..Portions are generous, great for sharing .. reasonable price 👍will come again to try the rest 😉",
        },
    ],
    "average_rating": 3.9, 
    "review_count": 3
    },
    {
        "slug": "farouk_maju_restraunt", // Its like a UUID
        "name": "Farouk Maju Restaurant", // Full name of restraunt
        "locale": "Pahang", // (E.g. Bukit Bintang)
        "location": "Kuantan", // (E.g. KL, Selangor)
        "price_range": "1-20", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Mamak","Halal","Malaysian","Indian"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"",
        "operation_hour": {
            "monday":[
                { "start": "0000", "end": "0000" }
            ],
            "tuesday":[
                { "start": "0000", "end": "0000" }
            ],
            "wednesday":[
                { "start": "0000", "end": "0000" }
            ],
            "thursday":[
                { "start": "0000", "end": "0000" }
            ],
            "friday":[
                { "start": "0000", "end": "0000" }
            ],
            "saturday":[
                { "start": "0000", "end": "0000" }
            ],
            "sunday":[
                { "start": "0000", "end": "0000" }
            ],
        },
        "image":"static/img/farouk_maju_restraunt/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/farouk_maju_restraunt/gallery/1.jpg",
            "static/img/farouk_maju_restraunt/gallery/2.jpg",
            "static/img/farouk_maju_restraunt/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Ashborn Shadow Monarch",
            "rating": 3, 
            "comment": "This Mamak is quite expensive compare to other place. Taste is so so , nothing suprised.",
        },
        {
            "username": "Kaal_601",
            "rating": 3,
            "comment": "SG family on Road Trip to Kuantan during RMCO 26 to 28 June 2020. Normal affordable Indian Muslim food. Service fast and efficient. Staff very friendly and helpful. Great location to chill and relax. Good location for people watching. Ample open space parking lots. Don’t forget to put parking coupon (0.65 cents per hour) from 8am to 6pm except Sundays and Public Holidays. The parking coupons are on sale here.",
        }
    ],
    "average_rating": 3, 
    "review_count": 2
    },
    {
        "slug": "haroo_korean_restraunt", // Its like a UUID
        "name": "Haroo Korean Restaurant", // Full name of restraunt
        "locale": "Langkawi", // (E.g. Bukit Bintang)
        "location": "Kedah", // (E.g. KL, Selangor)
        "price_range": "60-80", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Korean", "Non_Halal", "Seafood", "Vegan","Non-Vegan"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"012-634-4939",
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
            ],
        },
        "image":"static/img/haroo_korean_restraunt/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/haroo_korean_restraunt/gallery/1.jpg",
            "static/img/haroo_korean_restraunt/gallery/2.jpg",
            "static/img/haroo_korean_restraunt/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "niclas",
            "rating": 5, 
            "comment": "First thing that you feel is that the team and especially the chef is loving what they are doing. And so is the food. It’s delicious! We visited Haroos 2 times and if we would not leave tomorrow, likely we would have visited it another time. Excellent food and service. We highly recommend it!",
        },
        {
            "username": "Maria",
            "rating": 5,
            "comment": "The food was prepared very quickly, the service was great - it seems like this place is run by a very efficient Korean lady and she is supervising everything & everyone. We got free ice cream for dessert & plum tea. Very good customer service!",
        },
        {
            "username": "Bob Den Creejen",
            "rating": 5,
            "comment": "We visited Haroo twice during our stay in Langkawi, thats how much we loved it! The chicken bokkeum was especially delicious. The owner is very kind, and at the end of our meal we even got a small ice cream and iced tea on the house. Great food and a warm, welcoming atmosphere. Highly recommended!",
        },
        {
            "username": "Ain Faisal",
            "rating": 5,
            "comment": "I went to Haroo to eat tteokbokki but sadly, takda tteokbokki. Thus, I ordered Bibimbap & Jjigae. Delicious meal! The customer service well done! We were asking if the food is good— three times 🤣 When we're done with our meal, they serve us ice cream & passion tea. I enjoyed there even was a bit shy because they always make sure that you're okay! Worth my money tho 😆",
        }
    ],
    "average_rating": 5, 
    "review_count": 4
    },
    {
        "slug": "shun_fa_bak_kut_teh", // Its like a UUID
        "name": "Restaurant Shun Fa Bak Kut Teh", // Full name of restraunt
        "locale": "Johor Darul Ta'zim", // (E.g. Bukit Bintang)
        "location": "Johor Bahru", // (E.g. KL, Selangor)
        "price_range": "20-40", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Chinese", "Non-Halal"], // (e.g Asian, Chinese, Arabic...)
        "phone_number":"016-752-8408",
        "operation_hour": {
            "monday":[
                { "start": "", "end": "" }
            ],
            "tuesday":[
                { "start": "0800", "end": "2015" }
            ],
            "wednesday":[
                { "start": "0800", "end": "2015" }
            ],
            "thursday":[
                { "start": "0800", "end": "2015" }
            ],
            "friday":[
                { "start": "0800", "end": "2015" }
            ],
            "saturday":[
                { "start": "0800", "end": "2015" }
            ],
            "sunday":[
                { "start": "0800", "end": "2015" }
            ],
        },
        "image":"static/img/shun_fa_bak_kut_teh/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "static/img/shun_fa_bak_kut_teh/gallery/1.jpg",
            "static/img/shun_fa_bak_kut_teh/gallery/2.jpg",
            "static/img/shun_fa_bak_kut_teh/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Jenny A",
            "rating": 2, 
            "comment": "Really disappointed in the bak kut teh. Very bland with no flavour depth. You get 5 pieces of pork, 2 pieces of pork liver and some mushrooms if order one pax. I don't eat organ so request to remove liver but didn't get anything else to replace. After adding toppings, the meal ended up costing RM30 for one pax. Can request to add soup broth for free. Overall this bak kut teh is too bland for my liking. Would not recommend.",
        },
        {
            "username": "Pimalyn",
            "rating": 3,
            "comment": "It's ok. Not bad. If you like plain soup less herbs and not sweet.",
        }
    ],
    "average_rating": 2.5, 
    "review_count": 2
    },
    {
       "slug": "omu_house_japanese_restaurant",
       "name": "OMU HOUSE Japanese Restaurant 欧姆屋日式洋食餐厅",
       "locale": "G-17, Jalan Mutiara Emas 10/19, Taman Mount Austin",
       "location": "Johor Bahru, Johor Darul Ta'zim, Malaysia",
       "price_range": "20-80",
       "cuisine":["Japanese", "Yōshoku", "Curry", "Omu Rice", "Noodles"],
       "phone_number":"+60 10-363 3282",
       "operation_hour": {
              "monday":[
                     { "start": "1130", "end": "2130" }
              ],
              "tuesday":[
                     { "start": "1130", "end": "2130" }
              ],
              "wednesday":[
                     { "start": "1130", "end": "2130" }
              ],
              "thursday":[
                     { "start": "1130", "end": "2130" }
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
              "image":"static/img/omu_house_japanese_restaurant/main.jpg",
              "gallery":[
                     'static/img/omu_house_japanese_restaurant/main.jpg',
                     'static/img/omu_house_japanese_restaurant/gallery/1.jpg',
                     'static/img/omu_house_japanese_restaurant/gallery/2.jpg',
                     'static/img/omu_house_japanese_restaurant/gallery/3.jpg',
              ],
       "reviews": [
              {
                     "username": "Dixon Lim",
                     "rating": 5,
                     "comment": "The Omu Curry Rice here is absolutely fantastic! The curry sauce is rich and savory, and the omu egg on top is cooked to perfection, adding a beautiful, fragrant touch. The portion size is generous for the price. This is definitely a must-try for any fan of Japanese curry dishes in Johor Bahru."
              },
              {
                     "username": "Chloe W.",
                     "rating": 5,
                     "comment": "I love the atmosphere! It really feels like walking into an authentic Japanese Izakaya, with its dim lighting and traditional decor. The menu variety is huge, offering everything from noodles and curry to classic set meals. A perfect place to relax and enjoy a slow, satisfying meal with friends."
              },
              {
                     "username": "Ahmad Rasyid",
                     "rating": 5,
                     "comment": "The fresh seafood side dish was the highlight of my meal—the flavor was truly profound and memorable. It’s clear they use quality ingredients. The prices are very reasonable for the high standard of Japanese food you get. High value for money here, I will definitely be back to try more of their specialties!"
              },
              {
                     "username": "Jenny Tan",
                     "rating": 4,
                     "comment": "Ordered the udon noodles paired with the duck breast. While the udon itself was pretty standard, the duck breast was cooked perfectly and had a strong, delicious flavor that complemented the noodles well. Overall, it's solid, basic Japanese food done right, and the friendly service staff were very attentive."
              },
              {
                     "username": "Marcus K.",
                     "rating": 3,
                     "comment": "The food quality is good, I enjoyed my meal and the duck breast was a stand-out. However, the service pacing felt a bit slow, and it took a while to get our order, even though the restaurant wasn't completely full. Good food and ambiance, but they need to speed up service during peak hours."
              },
              {
                     "username": "Siti Nur",
                     "rating": 5,
                     "comment": "A true hidden gem in Taman Mount Austin. The food presentation is neat and the team clearly takes pride in their work. We felt very welcomed, the service was excellent, and the attention to detail in the decor made for a wonderful dining experience. Highly recommend for a relaxed Japanese dinner."
              },
              {
                     "username": "Ben Lee",
                     "rating": 5,
                     "comment": "The sashimi was incredibly fresh and the chawanmushi was served piping hot with plenty of ingredients—a sign of quality. They clearly focus on the freshness of their ingredients. Great portions, great taste, and a very extensive menu that will make you want to come back and try everything!"
              }
       ],
    "average_rating": 4.6,
    "review_count": 7
    },
    {
    "slug": "village_noodle_and_chicken_rice_shop",
    "name": "Village Noodle and Chicken Rice Shop",
    "locale": "Kuala Krai, 18000 Kuala Krai",
    "location": "Kelantan, Malaysia",
    "price_range": "5-25",
    "cuisine": ["Malaysian", "Chicken Rice", "Noodles"],
    "phone_number": "+60 10-813 8338",
    "operation_hour": {
        "monday": [
            {
                "start": "0530","end": "1450"
            }
        ],
        "tuesday": [
            {
                "start": "0530", "end": "1450"
            }
        ],
        "wednesday": [
            {
                "start": "0530", "end": "1450"
            }
        ],
        "thursday": [
            {
                "start": "0530", "end": "1450"
            }
        ],
        "friday": [
            {
                "start": "0530", "end": "1450"
            }
        ],
        "saturday": [
            {
                "start": "0000", "end": "0000","status": "Closed"
            }
        ],
        "sunday": [
            {
                "start": "0530", "end": "1450"
            }
        ]
    },
    "image": "static/img/village_noodle_and_chicken_rice_shop/main.jpg",
    "gallery": [
        "static/img/village_noodle_and_chicken_rice_shop/gallery/1.jpg"
    ],
    "reviews": [
        {
            "username": "Mei Ling",
            "rating": 5,
            "comment": "Best chicken rice in Kuala Krai! The steamed chicken is incredibly tender and juicy, and the rice is fragrant and oily, just the way it should be. A must-try for a simple, satisfying lunch that hits the spot every time. High quality and great value."
        },
        {
            "username": "Khairul Nizam",
            "rating": 4,
            "comment": "I enjoyed the 'Sai To' fish ball noodles. The fish balls were remarkably bouncy and tasted very fresh. Great value for money, but be prepared for a bit of a wait; the place gets quite crowded, especially around noon. Worth the queue!"
        },
        {
            "username": "Diana S.",
            "rating": 4,
            "comment": "A solid local spot for a quick and flavorful breakfast or lunch. Their curry noodles are spicy and have a rich, complex flavor that is truly satisfying. The portion sizes are generous, and the service is surprisingly quick despite the rush."
        },
        {
            "username": "Jacky Lee",
            "rating": 3,
            "comment": "The chicken rice was okay today, but I definitely prefer the roasted chicken to the steamed one, which was a little dry. The complimentary soup was unfortunately quite bland. It's a standard kopitiam experience—nothing too special, but it's a reliable option."
        },
        {
            "username": "Fatimah Z.",
            "rating": 3,
            "comment": "The noodles I ordered were slightly overcooked and soft, which was a bit disappointing. However, the homemade chili sauce saved the dish, it is seriously fantastic and packed with heat! I will give it another try and order the chicken rice next time."
        },
        {
            "username": "Ben Tan",
            "rating": 3,
            "comment": "Very affordable prices, which is a major plus. The ambiance is a typical, simple, non-air-conditioned local shop, so don't expect fine dining. You need to come early as they tend to sell out of popular side dishes and even certain parts of the chicken quickly."
        }
    ],
    "average_rating": 3.7,
    "review_count": 6
    },
    {
    "slug": "shima_selera_kampung",
    "name": "Shima Selera Kampung",
    "locale": "Guchil, 18000 Kuala Krai",
    "location": "Kelantan, Malaysia",
    "price_range": "5-30",
    "cuisine": [
        "Kelantanese",
        "Malay",
        "Nasi Berlauk",
        "Ikan Bakar",
        "Traditional Desserts"
    ],
    "phone_number": "+60 9-960 0776",
    "operation_hour": {
        "monday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ],
        "tuesday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ],
        "wednesday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ],
        "thursday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ],
        "friday": [
            {
                "start": "1600",
                "end": "2000"
            }
        ],
        "saturday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ],
        "sunday": [
            {
                "start": "0830",
                "end": "2000"
            }
        ]
    },
    "image": "static/img/shima_selera_kampung/main.jpg",
    "gallery": [
        "static/img/shima_selera_kampung/gallery/1.jpg",
        "static/img/shima_selera_kampung/gallery/2.jpg",
        "static/img/shima_selera_kampung/gallery/3.jpg"
    ],
    "reviews": [
        {
            "username": "Izzan Khalzani",
            "rating": 5,
            "comment": "Lokasi sangat strategik tepi jalan besar, parking pun senang. Menu nasi berlauk banyak pilihan dan harganya sangat murah! Suasana kedai bersih dan staff sangat mesra. Mee Celup dia memang PADU! Highly recommended."
        },
        {
            "username": "Bagos Yanwar",
            "rating": 5,
            "comment": "Sedap, habis licin! The food here is genuinely good Kelantanese cooking. I tried the Nasi Berlauk Gulai Ikan, and it was rich and flavorful. It’s affordable and satisfying. This place is a gem."
        },
        {
            "username": "Kai Chyi",
            "rating": 5,
            "comment": "Makanan sedap dan harganya sangat berpatutan. Pilihan lauk pauk ada macam-macam, dari ayam percik hingga ulam segar. I came for the variety and was completely satisfied. Highly recommended for a true taste of 'selera kampung'."
        },
        {
            "username": "Naufal Juliansyah",
            "rating": 4,
            "comment": "Many selection of food here. I particularly enjoyed the beef soup (Sup Daging), it was delicious and hearty. They also have great traditional desserts like Laksam and Bubur Pulut Hitam. The price is inexpensive, but parking can be limited during lunchtime."
        },
        {
            "username": "Michelle Jeremya",
            "rating": 4,
            "comment": "Good Malay traditional menu with a large amount of choice for nasi campur. The prices are very reasonable, especially considering the current inflation. You definitely need to try their Ayam Berempah—it’s crispy and packed with flavor. A solid choice for lunch."
        },
        {
            "username": "Azimah Hassan",
            "rating": 4,
            "comment": "The food is fresh and the service is fast, especially considering how busy they are. I recommend the Ikan Bakar (grilled fish) paired with their sambal. The only drawback is the crowd, which can make dining feel a bit rushed, but it's understandable for such a popular spot."
        },
        {
            "username": "Hafiz T.",
            "rating": 3,
            "comment": "It's a decent nasi berlauk spot, but sometimes the selection runs out quickly if you arrive late. The Kerabu Pucuk Paku was a bit too spicy for me. It’s an average, affordable spot for local food, but not always consistent in taste."
        },
        {
            "username": "Farid L.",
            "rating": 3,
            "comment": "I came expecting great things but the Teresek Jantung Pisang was a bit too salty. The service was polite, but they forgot one of our drink orders. It's a standard and budget-friendly option, but there's room for improvement in consistency and order accuracy."
        }
    ],
    "average_rating": 4.1,
    "review_count": 8
},
    {
    "slug": "hakshan_usj_taipan",
    "name": "Hakshan USJ Taipan (客善)",
    "locale": "33, Jalan USJ 10/1g, Taipan Business Centre",
    "location": "47620 Subang Jaya, Selangor, Malaysia",
    "price_range": "15-40",
    "cuisine": [
        "Hakka",
        "Chinese",
        "Traditional Malaysian"
    ],
    "phone_number": "+60 3-5888 5848",
    "operation_hour": {
        "monday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "tuesday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "wednesday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "thursday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "friday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "saturday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ],
        "sunday": [
            {
                "start": "1100",
                "end": "2145"
            }
        ]
    },
    "image": "static/img/hakshan_usj_taipan/main.jpg",
    "gallery": [
        "static/img/hakshan_usj_taipan/gallery/1.jpg",
        "static/img/hakshan_usj_taipan/gallery/2.jpg",
        "static/img/hakshan_usj_taipan/gallery/3.jpg",
        "static/img/hakshan_usj_taipan/gallery/4.jpg",
        "static/img/hakshan_usj_taipan/gallery/5.jpg",
        "static/img/hakshan_usj_taipan/gallery/6.jpg"
    ],
    "reviews": [
        {
            "username": "Eunice L.",
            "rating": 5,
            "comment": "The **Hakka Lei Cha** here is a must-try! The Traditional Lei Cha Fried Rice is packed with flavor, and the herbal taste of the Lei Cha is both fresh and authentic. It's great to support a place with a charitable model. Great food and a great cause."
        },
        {
            "username": "Chef Wong",
            "rating": 5,
            "comment": "A standout Hakka experience! I highly recommend the **Pork Trotter in Black Vinegar**. The balance of sweet and sour vinegar was perfectly executed, giving it a savory depth. The pork was tender yet firm, soaking up the rich flavors. A true highlight for any Hakka food lover."
        },
        {
            "username": "Ahmad S.",
            "rating": 5,
            "comment": "The **Steamed Chicken with Scallion** was tasty and full of flavours, just as advertised. Portions are generous, making it excellent value for money. The ambiance is relaxed and comfortable, making it perfect for a family dinner."
        },
        {
            "username": "Ivy Tan",
            "rating": 5,
            "comment": "Fantastic service and a wonderfully warm, inviting atmosphere. The staff are friendly and attentive. We tried the **Crispy Pork Belly** and it was beautifully seasoned and crispy. The traditional **Rice-Wine Soup** was comforting and medicinal—a perfect dish."
        },
        {
            "username": "Jeff K.",
            "rating": 5,
            "comment": "This place has the best **Hakka Trio-Sauce Chicken** I've tasted in Subang Jaya. The sauces are complex and the chicken is cooked perfectly. It's a top choice for authentic Chinese cuisine in Taipan. Always a satisfying meal."
        },
        {
            "username": "Sara M.",
            "rating": 5,
            "comment": "Excellent value for money and a great spot for group dining. Their **Wild Boar Curry** is highly flavourful and a regular hit with my friends. It’s comforting to know that this restaurant also has a philanthropic ethos, making the dining experience feel more meaningful."
        },
        {
            "username": "Marcus C.",
            "rating": 5,
            "comment": "I enjoyed the wide array of traditional dishes. The soups, particularly the **Black Chicken Soup with Black Beans**, were rich and nourishing. The location is convenient, and the overall experience truly delivers cultural authenticity."
        },
        {
            "username": "Lily H.",
            "rating": 3,
            "comment": "A mixed experience. The flavour of the **Abacus Seeds** (Suan Pan Zi) was good, but the texture was unfortunately too soft, which took away from the expected chewiness. However, the Pork Trotter in Black Vinegar was fantastic, so I would return, but perhaps avoid that specific side dish."
        }
    ],
    "average_rating": 4.7,
    "review_count": 8
}
    ]