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
        "image":"../img/restraunts/nasi_kandar_shaaz/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/nasi_kandar_shaaz/main.jpg",
            "../img/restraunts/nasi_kandar_shaaz/gallery/1.jpg",
            "../img/restraunts/nasi_kandar_shaaz/gallery/2.jpg",
            "../img/restraunts/nasi_kandar_shaaz/gallery/3.jpg"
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
        "image":"../img/restraunts/ww_laksa_house/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/ww_laksa_house/main.jpg",
            "../img/restraunts/ww_laksa_house/gallery/1.jpg",
            "../img/restraunts/ww_laksa_house/gallery/2.jpg",
            "../img/restraunts/ww_laksa_house/gallery/3.jpg"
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
        "image":"../img/restraunts/kin_arai_restaurant_jitra/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            '../img/restraunts/kin_arai_restaurant_jitra/main.jpg',
            '../img/restraunts/kin_arai_restaurant_jitra/gallery/1.jpg',
            '../img/restraunts/kin_arai_restaurant_jitra/gallery/2.jpg',
            '../img/restraunts/kin_arai_restaurant_jitra/gallery/3.jpg'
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
        "image":"../img/restraunts/restoran_mee_zdin/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            '../img/restraunts/restoran_mee_zdin/main.jpg',
            '../img/restraunts/restoran_mee_zdin/gallery/1.jpg',
            '../img/restraunts/restoran_mee_zdin/gallery/2.jpg',
            '../img/restraunts/restoran_mee_zdin/gallery/3.jpg'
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
        "image":"../img/restraunts/bvlgavilla_restaurant/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            '../img/restraunts/bvlgavilla_restaurant/main.jpg',
            '../img/restraunts/bvlgavilla_restaurant/gallery/1.jpg',
            '../img/restraunts/bvlgavilla_restaurant/gallery/2.jpg',
            '../img/restraunts/bvlgavilla_restaurant/gallery/3.jpg',
            '../img/restraunts/bvlgavilla_restaurant/gallery/4.jpg'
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
        "image":"../img/restraunts/brew73_degrees_gastropub/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            '../img/restraunts/brew73_degrees_gastropub/main.jpg',
            '../img/restraunts/brew73_degrees_gastropub/gallery/1.jpg',
            '../img/restraunts/brew73_degrees_gastropub/gallery/2.jpg',
            '../img/restraunts/brew73_degrees_gastropub/gallery/3.jpg',
            '../img/restraunts/brew73_degrees_gastropub/gallery/4.jpg',
            '../img/restraunts/brew73_degrees_gastropub/gallery/5.jpg'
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
        "cuisine":["Malaysian", "Kopitiam", "Halal"],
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
        "image":"../img/restraunts/original_paklang_kopitiam/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            '../img/restraunts/original_paklang_kopitiam/main.jpg',
            '../img/restraunts/original_paklang_kopitiam/gallery/1.jpg',
            '../img/restraunts/original_paklang_kopitiam/gallery/2.jpg',
            '../img/restraunts/original_paklang_kopitiam/gallery/3.jpg',
            '../img/restraunts/original_paklang_kopitiam/gallery/4.jpg'
        ],
        "reviews": [
        {
            "username": "Alia S",
            "rating": 5, 
            "comment": "Overall food & drink - just okay. But the must try is the mee kari kerang (curry noodle with cockles) - my parents loved it so much and they gave this dish a 5-star rating. Sipped the broth clean! The kopitiam is located near the sea so if you sit at the right corner (facing the road), whether inside or outside, you will be able to get the sea view. The operator put on nostalgic 1950s songs - gave the vibe of classic Malay P. Ramlee movies. Seemed like a favourite place among the multiracial communities here. Service was fast.",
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
        "image":"../img/restraunts/restoran_chardin_seaview/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            '../img/restraunts/restoran_chardin_seaview/main.jpg',
            '../img/restraunts/restoran_chardin_seaview/gallery/1.jpg',
            '../img/restraunts/restoran_chardin_seaview/gallery/2.jpg',
            '../img/restraunts/restoran_chardin_seaview/gallery/3.jpg',
            '../img/restraunts/restoran_chardin_seaview/gallery/4.jpg',
            '../img/restraunts/restoran_chardin_seaview/gallery/5.jpg',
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
    "cuisine":["Café", "Western", "Fusion", "Dessert", "Latin American"],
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
        "image":"../img/restraunts/capella_eatery_cafe/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            '../img/restraunts/capella_eatery_cafe/main.jpg',
            '../img/restraunts/capella_eatery_cafe/gallery/1.jpg',
            '../img/restraunts/capella_eatery_cafe/gallery/2.jpg',
            '../img/restraunts/capella_eatery_cafe/gallery/3.jpg',
            '../img/restraunts/capella_eatery_cafe/gallery/4.jpg'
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
    "location": "Wilayah Persekutuan Putrajaya",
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
    "image":"../img/restraunts/chakz_1964_ayer8/main.jpg",
    "gallery":[
        "../img/restraunts/chakz_1964_ayer8/main.jpg",
        "../img/restraunts/chakz_1964_ayer8/gallery/1.jpg",
        "../img/restraunts/chakz_1964_ayer8/gallery/2.jpg",
        "../img/restraunts/chakz_1964_ayer8/gallery/3.jpg",
        "../img/restraunts/chakz_1964_ayer8/gallery/4.jpg",
        "../img/restraunts/chakz_1964_ayer8/gallery/5.jpg",
        "../img/restraunts/chakz_1964_ayer8/gallery/6.jpg"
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
    "image":"../img/restraunts/texas_bbq_barn_cyberjaya/main.jpg",
    "gallery":[
        "../img/restraunts/texas_bbq_barn_cyberjaya/main.jpg",
        "../img/restraunts/texas_bbq_barn_cyberjaya/gallery/1.jpg",
        "../img/restraunts/texas_bbq_barn_cyberjaya/gallery/2.jpg",
        "../img/restraunts/texas_bbq_barn_cyberjaya/gallery/3.jpg",
        "../img/restraunts/texas_bbq_barn_cyberjaya/gallery/4.jpg",
        "../img/restraunts/texas_bbq_barn_cyberjaya/gallery/5.jpg",
        "../img/restraunts/texas_bbq_barn_cyberjaya/gallery/6.jpg"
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
    "image":"../img/restraunts/kasbin_putrajaya/main.jpg",
    "gallery":[
        "../img/restraunts/kasbin_putrajaya/main.jpg",
        "../img/restraunts/kasbin_putrajaya/gallery/1.jpg",
        "../img/restraunts/kasbin_putrajaya/gallery/2.jpg",
        "../img/restraunts/kasbin_putrajaya/gallery/3.jpg",
        "../img/restraunts/kasbin_putrajaya/gallery/4.jpg",
        "../img/restraunts/kasbin_putrajaya/gallery/5.jpg"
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
    "cuisine":["English", "Western", "High Tea"],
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
    "image":"../img/restraunts/english_tea_house_restaurant_sandakan/main.jpg",
    "gallery":[
        "../img/restraunts/english_tea_house_restaurant_sandakan/main.jpg",
        "../img/restraunts/english_tea_house_restaurant_sandakan/gallery/1.jpg",
        "../img/restraunts/english_tea_house_restaurant_sandakan/gallery/2.jpg",
        "../img/restraunts/english_tea_house_restaurant_sandakan/gallery/3.jpg",
        "../img/restraunts/english_tea_house_restaurant_sandakan/gallery/4.jpg",
        "../img/restraunts/english_tea_house_restaurant_sandakan/gallery/5.jpg",
        "../img/restraunts/english_tea_house_restaurant_sandakan/gallery/6.jpg"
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
    "cuisine": ["Malaysian", "Chinese", "Western", "Kopitiam", "Café"],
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
    "image": "../img/restraunts/guans_kopitiam_sutera_avenue/main.jpg",
    "gallery": [
        "../img/restraunts/guans_kopitiam_sutera_avenue/main.jpg",
        "../img/restraunts/guans_kopitiam_sutera_avenue/gallery/1.jpg",
        "../img/restraunts/guans_kopitiam_sutera_avenue/gallery/2.jpg",
        "../img/restraunts/guans_kopitiam_sutera_avenue/gallery/3.jpg",
        "../img/restraunts/guans_kopitiam_sutera_avenue/gallery/4.jpg",
        "../img/restraunts/guans_kopitiam_sutera_avenue/gallery/5.jpg",
        "../img/restraunts/guans_kopitiam_sutera_avenue/gallery/6.jpg",
        "../img/restraunts/guans_kopitiam_sutera_avenue/gallery/7.jpg",
        "../img/restraunts/guans_kopitiam_sutera_avenue/gallery/8.jpg"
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
    "image":"../img/restraunts/chubs_kota_kinabalu/main.jpg",
    "gallery":[
        "../img/restraunts/chubs_kota_kinabalu/main.jpg",
        "../img/restraunts/chubs_kota_kinabalu/gallery/1.jpg",
        "../img/restraunts/chubs_kota_kinabalu/gallery/2.jpg",
        "../img/restraunts/chubs_kota_kinabalu/gallery/3.jpg",
        "../img/restraunts/chubs_kota_kinabalu/gallery/4.jpg",
        "../img/restraunts/chubs_kota_kinabalu/gallery/5.jpg",
        "../img/restraunts/chubs_kota_kinabalu/gallery/6.jpg"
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
    },
    {
        "slug": "garage_51", // Its like a UUID
        "name": "Garage 51", // Full name of restraunt
        "locale": "Bandar Sunway", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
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
        "image":"../img/restraunts/garage_51/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/garage_51/gallery/1.jpg",
            "../img/restraunts/garage_51/gallery/2.jpg",
            "../img/restraunts/garage_51/gallery/3.jpg"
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
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Chinese","Asian"], // (e.g Asian, Chinese, Arabic...)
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
        "image":"../img/restraunts/esquire_kitchen/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/esquire_kitchen/gallery/1.jpg",
            "../img/restraunts/esquire_kitchen/gallery/2.jpg",
            "../img/restraunts/esquire_kitchen/gallery/3.jpg",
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
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Asian", "Chinese"], // (e.g Asian, Chinese, Arabic...)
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
        "image":"../img/restraunts/zok_noodle_house/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/zok_noodle_house/gallery/1.jpg",
            "../img/restraunts/zok_noodle_house/gallery/2.jpg",
            "../img/restraunts/zok_noodle_house/gallery/3.jpg",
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
        "location": "Negeri Sembilan", // (E.g. KL, Selangor)
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Western"], // (e.g Asian, Chinese, Arabic...)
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
        "image":"../img/restraunts/the_musuem/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/the_musuem/gallery/1.jpg",
            "../img/restraunts/the_musuem/gallery/2.jpg",
            "../img/restraunts/the_musuem/gallery/3.jpg",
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
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Japanese"], // (e.g Asian, Chinese, Arabic...)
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
        "image":"../img/restraunts/sushi_zento/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/sushi_zento/gallery/1.jpg",
            "../img/restraunts/sushi_zento/gallery/2.jpg",
            "../img/restraunts/sushi_zento/gallery/3.jpg"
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
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Hotpot"], // (e.g Asian, Chinese, Arabic...)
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
        "image":"../img/restraunts/t_wo_restraunt/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/t_wo_restraunt/gallery/1.jpg",
            "../img/restraunts/t_wo_restraunt/gallery/2.jpg",
            "../img/restraunts/t_wo_restraunt/gallery/3.jpg"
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
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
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
        "image":"../img/restraunts/the_blossom/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/the_blossom/gallery/1.jpg",
            "../img/restraunts/the_blossom/gallery/2.jpg",
            "../img/restraunts/the_blossom/gallery/3.jpg"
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
        "name": "Beans Factory Kuantan", // Full name of restraunt
        "locale": "Pahang", // (E.g. Bukit Bintang)
        "location": "Kuantan", // (E.g. KL, Selangor)
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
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
        "image":"../img/restraunts/beans_factory/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/beans_factory/gallery/1.jpg",
            "../img/restraunts/beans_factory/gallery/2.jpg",
            "../img/restraunts/beans_factory/gallery/3.jpg"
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
        "image":"../img/restraunts/farouk_maju_restraunt/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/farouk_maju_restraunt/gallery/1.jpg",
            "../img/restraunts/farouk_maju_restraunt/gallery/2.jpg",
            "../img/restraunts/farouk_maju_restraunt/gallery/3.jpg"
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
        "price_range": "60-100", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Korean", "Seafood"], // (e.g Asian, Chinese, Arabic...)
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
        "image":"../img/restraunts/haroo_korean_restraunt/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/haroo_korean_restraunt/gallery/1.jpg",
            "../img/restraunts/haroo_korean_restraunt/gallery/2.jpg",
            "../img/restraunts/haroo_korean_restraunt/gallery/3.jpg"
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
        "location": "Johor", // (E.g. KL, Selangor)
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-100, 100-140, 140>)
        "cuisine":["Chinese", "Asian"], // (e.g Asian, Chinese, Arabic...)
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
        "image":"../img/restraunts/shun_fa_bak_kut_teh/main.jpg", // Main FOOTER image of Restraunt
        "gallery":[ // Additional image of Restraunt
            "../img/restraunts/shun_fa_bak_kut_teh/gallery/1.jpg",
            "../img/restraunts/shun_fa_bak_kut_teh/gallery/2.jpg",
            "../img/restraunts/shun_fa_bak_kut_teh/gallery/3.jpg"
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
       "locale": "Taman Mount Austin",
       "location": "Johor",
       "price_range": "20-60",
       "cuisine":["Asian", "Japanese", "Curry", "Omu Rice", "Noodles"],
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
              "image":"../img/restraunts/omu_house_japanese_restaurant/main.jpg",
              "gallery":[
                     '../img/restraunts/omu_house_japanese_restaurant/main.jpg',
                     '../img/restraunts/omu_house_japanese_restaurant/gallery/1.jpg',
                     '../img/restraunts/omu_house_japanese_restaurant/gallery/2.jpg',
                     '../img/restraunts/omu_house_japanese_restaurant/gallery/3.jpg',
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
    "locale": "Kuala Krai",
    "location": "Kelantan",
    "price_range": "1-20",
    "cuisine": ["Chinese", "Asian", "Malaysian", "Chicken Rice", "Noodles"],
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
    "image": "../img/restraunts/village_noodle_and_chicken_rice_shop/main.jpg",
    "gallery": [
        "../img/restraunts/village_noodle_and_chicken_rice_shop/gallery/1.jpg"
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
    "location": "Kelantan",
    "price_range": "1-20",
    "cuisine": [
        "Kelantanese",
        "Malay",
        "Nasi Berlauk",
        "Ikan Bakar",
        "Traditional Desserts",
        "Halal",
        "Asian"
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
    "image": "../img/restraunts/shima_selera_kampung/main.jpg",
    "gallery": [
        "../img/restraunts/shima_selera_kampung/gallery/1.jpg",
        "../img/restraunts/shima_selera_kampung/gallery/2.jpg",
        "../img/restraunts/shima_selera_kampung/gallery/3.jpg"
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
    "location": "Selangor",
    "price_range": "20-60",
    "cuisine": [
        "Hakka",
        "Chinese",
        "Asian"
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
    "image": "../img/restraunts/hakshan_usj_taipan/main.jpg",
    "gallery": [
        "../img/restraunts/hakshan_usj_taipan/gallery/1.jpg",
        "../img/restraunts/hakshan_usj_taipan/gallery/2.jpg",
        "../img/restraunts/hakshan_usj_taipan/gallery/3.jpg",
        "../img/restraunts/hakshan_usj_taipan/gallery/4.jpg",
        "../img/restraunts/hakshan_usj_taipan/gallery/5.jpg",
        "../img/restraunts/hakshan_usj_taipan/gallery/6.jpg"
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
        "slug": "restoran_xi_gong_seafood", 
        "name": "Restoran Xi Gong Seafood", 
        "locale": "Taman Seri Kepong Baru", 
        "location": "Wilayah Persekutuan Kuala Lumpur",
        "price_range": "20-60", 
        "cuisine":["Malaysian", "Chinese","Seafood", "Asian"],
        "phone_number":"03-6273 2242",
        "operation_hour": {
            "monday":[
                { "start": "", "end": "" }
            ],
            "tuesday":[
                { "start": "1030", "end": "1030" }
            ],
            "wednesday":[
                { "start": "1030", "end": "1030" }
            ],
            "thursday":[
                { "start": "1030", "end": "1030" }
            ],
            "friday":[
                { "start": "1030", "end": "1030" }
            ],
            "saturday":[
                { "start": "1030", "end": "1030" }
            ],
            "sunday":[
                { "start": "1030", "end": "1030" }
            ],
        },
        "image":"../img/restraunts/restoran_xi_gong_seafood/main.jpg", 
        "gallery":[ 
            "../img/restraunts/restoran_xi_gong_seafood/main.jpg",
            "../img/restraunts/restoran_xi_gong_seafood/gallery/1.jpg",
            "../img/restraunts/restoran_xi_gong_seafood/gallery/2.jpg",
            "../img/restraunts/restoran_xi_gong_seafood/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Gavin Chai",
            "rating": 4, 
            "comment": "A very old neighborhood restaurant that served the Kepong community for at least 30 years? Often fully booked and limited dining time unless you don't mind outdoor seating. Food wise, they maintained certain standards in terms of quality but I do notice the difference in output sometimes, probably depends on who is holding the wok behind. Service could be better as I do get some impatient vibe from the captain upstairs. Price is slightly higher than other Kepong restaurants but still very affordable.",
        },
        {
            "username": "E Wong",
            "rating": 4,
            "comment": "Service is pleasant and they don't chase us eventhonwe say to chat after the meal. Food is great as it was laden with msg or excessive flavouring masking the food taste. Only catch was the half fish was a very large fish making the flesh a little tougher than we like it to be.",
        }
    ],
    "average_rating": 4,
    "review_count": 2
    },
    {
        "slug": "qing_he_gu_korean_restaurant", 
        "name": "Qing He Gu Korean Restaurant", 
        "locale": "Damansara Utama", 
        "location": "Selangor", 
        "price_range": "20-60", 
        "cuisine":["Korean", "Asian"],
        "phone_number":"03-7732 6655",
        "operation_hour": {
            "monday":[
                { "start": "1130", "end": "1300" }
            ],
            "tuesday":[
                { "start": "1130", "end": "1300" }
            ],
            "wednesday":[
                { "start": "1130", "end": "1300" }
            ],
            "thursday":[
                { "start": "1130", "end": "1300" }
            ],
            "friday":[
                { "start": "1130", "end": "1300" }
            ],
            "saturday":[
                { "start": "1130", "end": "1300" }
            ],
            "sunday":[
                { "start": "1130", "end": "1300" }
            ],
        },
        "image":"../img/restraunts/qing_he_gu_korean_restaurant/main.jpg", 
        "gallery":[ 
            "../img/restraunts/qing_he_gu_korean_restaurant/main.jpg",
            "../img/restraunts/qing_he_gu_korean_restaurant/gallery/1.jpg",
            "../img/restraunts/qing_he_gu_korean_restaurant/gallery/2.jpg",
            "../img/restraunts/qing_he_gu_korean_restaurant/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Ian Chew",
            "rating": 5, 
            "comment": "We had a really good experience dining here with Manik as our server and he cooked for us. His attention and politeness was amazing. Really set the standards for others to follow",
        },
        {
            "username": "Shi Min Lee",
            "rating": 5,
            "comment": "Had such a yummy meal here, the meat selection is yum, and the side dishes are bomb, especially the pumpkin! Kimchi and radish kimchi are also damn good. We were served by Amdad (I hope I got this right!), super attentive and nice, on point with the side dishes refill and even brought us sikhye and icecream!! Really recommend this spot, make sure to book!",
        },
        {
            "username": "jassming2012",
            "rating": 3,
            "comment": "Walk pass by few time and finally decided to have a try. I am Korean food lover and have been tried dishes from all around. TBH, their service is good and friendly. Side dishes portion is a lot more than others. However, the taste quality does not match the usual standard; some side dishes were a bit bland, while others were over seasoned, either too salty or too sour. It is still great value if your are not that particular on ordinary taste",
        }
    ],
    "average_rating": 4.5, 
    "review_count": 3
    },
        {
        "slug": "hing_kee_bak_kut_teh_rhb_branch",
        "name": "Hing Kee Bakutteh RHB Branch",
        "locale": "Kepong",
        "location": "Wilayah Persekutuan Kuala Lumpur",
        "price_range": "20-60",
        "cuisine":["Asian", "Chinese"],
        "phone_number":"010-215 9733",
        "operation_hour": {
            "monday":[
                { "start": "1030", "end": "1230" }
            ],
            "tuesday":[
                { "start": "1030", "end": "1230" }
            ],
            "wednesday":[
                { "start": "1030", "end": "0200" }
            ],
            "thursday":[
                { "start": "1030", "end": "1230" }
            ],
            "friday":[
                { "start": "1030", "end": "1230" }
            ],
            "saturday":[
                { "start": "1030", "end": "1230" }
            ],
            "sunday":[
                { "start": "1030", "end": "1230" }
            ],
        },
        "image":"../img/restraunts/hing_kee_bak_kut_teh_rhb_branch/main.jpg", 
        "gallery":[ 
            "../img/restraunts/hing_kee_bak_kut_teh_rhb_branch/main.jpg",
            "../img/restraunts/hing_kee_bak_kut_teh_rhb_branch/gallery/1.jpg",
            "../img/restraunts/hing_kee_bak_kut_teh_rhb_branch/gallery/2.jpg",
            "../img/restraunts/hing_kee_bak_kut_teh_rhb_branch/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Jackie",
            "rating": 5, 
            "comment": "So much has been said about this Michelin-Gourmand place, suffice to say, me adding on to it probably affects little to its great popularity and demand from customers craving for Bak Kut Teh from brunch to supper.",
        },
        {
            "username": "Eliza.T",
            "rating": 5,
            "comment": "It was overcrowded but still efficient. They will give you a number for queue and despite it being a busy weekend evening, we we're seated in less than 15 minutes. The parking was quite a nightmare though so I would recommend to come early otherwise you'd have to go round in circles looking for one at least 5 times (unless if you're lucky of course). Menu is simple, they serve needless to say Bak Kut Teh. Just pick the meat portion you want. Definitely recommend to get the dry version as well and some vegetables to cleanse it off. Shallot rice (they call it oil rice) is a must. Paired with the BKT soup it's heavenly – especially on a rainy day. Taste wise, it's rather light but you still get the herbal afternote and a hinge of sweetness from the pork. The dry version pairs well with the soup as well. Both meats are tenders and easily enjoyable. The waiters are quick on their feet to get you everything you need. They're on high alert each time and very friendly. Cleaned up the place immediately after we left for the next person. There's also so many fans and portable airconds around eventhough it's partial outdoor, you don't feel hot at all. Just that the place is rather cramp since there's so many people so just be careful where you're walking.",
        },
        {
            "username": "Jie Lin Ng",
            "rating": 5,
            "comment": "First time go KL. Happen to Google about food cuisine see the menu and review from Google are not bad. It really not bad when we travelled all the way from Bukit Bintang to try this. We placed dried BKT, soup BKT and wine chicken soup. Impressive and really nice. Wine chicken soup was really powerful. Must share can't one pax finish it. Soup BKT just nice not so herbal or pepperish. Dried BKT we choosen half lean half fat. It balance it. If I come KL again I surely will have it again. I will recommend it",
        },
        {
            "username": "Winnie Maybank",
            "rating": 5,
            "comment": "Food is goood, broth is thick but If can thicker herbal soup base then perfect. Given Michelin for 3 consecutive years, the price is very reasonable. 2 pax RM73 with one BKT soup, one dry BKT and a veg",
        },
        {
            "username": "Yan Lin",
            "rating": 5,
            "comment": "A Michelin-recommended Bak Kut Teh restaurant. The food was absolutely delicious! The pork ribs in both the soup and stir-fried Bak Kut Teh were incredibly tender and flavorful. The ginger chicken was especially amazing! The chicken pieces were tender and cooked with ginger and rice wine. The pork tripe and salt and pepper soup was one of the best I've ever had. I highly recommend everyone try it. The food was delicious, and surprisingly, I didn't feel thirsty afterward. This suggests that they used relatively little MSG. The restaurant is usually quite busy during peak hours, but their takeout service is very efficient. Parking is very limited nearby, so I recommend parking in the parking spaces further away in front of the shop. I will definitely visit again.",
        }
    ],
    "average_rating": 5, 
    "review_count": 5
    },
    {
        "slug": "restoran_li_cheong",
        "name": "Restoran Li Cheong",
        "locale": "Rawang",
        "location": "Selangor",
        "price_range": "20-60",
        "cuisine":["Malaysian", "Chinese", "Asian"],
        "phone_number":"011-3339 5438",
        "operation_hour": {
            "monday":[
                { "start": "0700", "end": "1500" }
            ],
            "tuesday":[
                { "start": "0700", "end": "1500" }
            ],
            "wednesday":[
                { "start": "", "end": "" }
            ],
            "thursday":[
                { "start": "0700", "end": "1500" }
            ],
            "friday":[
                { "start": "0700", "end": "1500" }
            ],
            "saturday":[
                { "start": "0700", "end": "1500" }
            ],
            "sunday":[
                { "start": "1000", "end": "1500" }
            ]
        },
        "image":"../img/restraunts/restoran_li_cheong/main.jpg", 
        "gallery":[ 
            "../img/restraunts/restoran_li_cheong/main.jpg",
            "../img/restraunts/restoran_li_cheong/gallery/1.jpg",
            "../img/restraunts/restoran_li_cheong/gallery/2.jpg",
            "../img/restraunts/restoran_li_cheong/gallery/3.jpg"
        ],
        "reviews": [
        {
            "username": "Madeleine",
            "rating": 5, 
            "comment": "This is a hidden gem. The most concentrated yellow wine chicken we ever had . And they had really delicious fermented lime juice, fried wonton and housemade yong tau fu ! It taste like home cook food",
        },
        {
            "username": "Yean Liew",
            "rating": 5,
            "comment": "Brought by a friend here. Not having high hopes but Surprisingly good yellow wine chicken. 10 out of 10. Best that I ever had."
        },
        {
            "username": "Melissa Hee",
            "rating": 5,
            "comment": "Restaurant Li Cheong, Bukit Beruntung — A Hidden Gem for Yong Tau Foo Lovers We discovered Restaurant Li Cheong through Google reviews and decided to give it a try — and we’re glad we did. Tucked away in Bukit Beruntung, this clean and simple eatery turned out to be a pleasant surprise. We visited on a Saturday during off-peak lunch hours, so the place wasn’t crowded. The owner greeted us warmly and was quick to recommend a few signature dishes. We ordered: - 20 pieces of Yong Tau Foo – freshly made to order, each piece generously filled with 100% homemade fish paste. The freshness and texture were excellent. - Ginger fried rice – aromatic and well-balanced, a satisfying plate that paired well with the other dishes. - Deep-fried wontons – crispy and light, great for sharing. - Spring onion ginger pork – flavourful and tender, a comforting classic done well. One unexpected highlight was their homemade pickled calamansi drink – refreshing, tangy, and just the right balance of sweet and sour. Perfect to complement the meal. Although we skipped the ginger wine chicken this round as we’re not fans of sweet rice wine, it seems to be a local favourite and we’re tempted to give it a try on our next visit. A friendly spot with honest, home-style cooking that’s definitely worth the detour. Highly recommended, especially for those who appreciate traditional Yong Tau Foo done right.",
        },
        {
            "username": "Yuan Jun Mok",
            "rating": 5,
            "comment": "Owner is friendly and cheerful. Environment is clean and windy. Food selection not a lot, however sufficient. Drinks are so-so. what's famous here apparently ginger wine chicken, however didn't manage to try it. Ordered ginger wah tan hor. Love it! Wouldn't mind coming back in future.",
        }
    ],
    "average_rating": 5, 
    "review_count": 4
    },
    {
        "slug": "wtf_restaurant",
        "name": "WTF Restaurant",
        "locale": "Bangsar",
        "location": "Wilayah Persekutuan Kuala Lumpur",
        "price_range": "140>",
        "cuisine": ["Vegetarian", "Indian-Fusion", "Asian", "Bread", "Pasta", "Indian"],
        "phone_number":"019-261 7070",
        "operation_hour": {
            "monday": [
                {
                    "start": "1100",
                    "end": "2130"
                }
            ],
            "tuesday": [
                {
                    "start": "1100",
                    "end": "2230"
                }
            ],
            "wednesday": [
                {
                    "start": "1100",
                    "end": "2230"
                }
            ],
            "thursday": [
                {
                    "start": "1100",
                    "end": "2230"
                }
            ],
            "friday": [
                {
                    "start": "1100",
                    "end": "2300"
                }
            ],
            "saturday": [
                {
                    "start": "1100",
                    "end": "2300"
                }
            ],
            "sunday": [
                {
                    "start": "1100",
                    "end": "2300"
                }
            ]
        },
        "image":"../img/restraunts/wtf_restaurant/main.jpg", 
        "gallery":[ 
            '../img/restraunts/wtf_restaurant/main.jpg',
            '../img/restraunts/wtf_restaurant/gallery/1.jpg',
            '../img/restraunts/wtf_restaurant/gallery/2.jpg',
            '../img/restraunts/wtf_restaurant/gallery/3.jpg',
        ],
        "reviews": [
        {
            "username": "Ankit Rihal",
            "rating": 4, 
            "comment": "We went for a family dinner. We ordered the Paneer Spicy, which was listed as the chef's special on the menu, along with a Kachumber Salad, Butter Naan, Pasta, Dahi ke Sholay, Mango Lassi, and a bottle of cold water. The ambiance is average, and the seating on the sofa was a bit tight. However, the service was good: the staff was professional and well-trained, and the delivery times were not long. We found the Kachumber Salad, Butter Naan, and Dahi ke Sholay to be nice, but the rest of the dishes were very average. For dessert, we had the Gulab Jamun Cake (or a similar dish). It was also average—essentially a normal cake with a chilled gulab jamun on top. Overall, it is an okay place. The pricing is on the higher side, and we know of other places in this price range within the area that offer a better ambiance.",
        },
        {
            "username": "Honest Review Guy",
            "rating": 4,
            "comment": "Food is really good. The pani puri shell is soft & crunchy. The fillings were tasty as well and not too much or less, the right amount. Paired well with the chutney sauce and the tamarind sauce. Highly recommended. The vada pav was tasty as well. The bun is soft, the vada had a balanced and rich taste and made me want to eat it more with every bite. Paired well with the deep fried chilli. Highly recommended. The aloo samosa was okay. Most of the samosa is the flour part and doesn't balance out with the filling which is a very very small portion of the potato mix. not so good. the first Rasmalai i had was very good. it was really tasty. the texture was spongy, and could taste the richess in flavor. However, 2nd batch we got cause of the hype was a huge disappointment as it was not soaked overnight and was very chewy. Overall, food is very good. I've been here a couple of times over the past 6 years. Consistency is there. Cozy place in Bangsar.",
        },
        {
            "username": "Dianshan Ee",
            "rating": 5,
            "comment": "One of the best vada pav outside of Mumbai. We ate there for 3 nights and never failed to order vada pav each time. Also the mirchi curry was delicious and for us first time trying it. The spice level was pretty authentic and the flavours were really good. Masala lassi was also delicious. Also is pricey but quality is good"
        },
        {
            "username": "Jessie Lim",
            "rating": 5,
            "comment": "Delicious food and amazing service! Ms. Preeti was incredibly friendly and accommodating — she truly understood our dietary needs. The kitchen was able to prepare everything without garlic and onion, and the flavors were still rich, authentic, and satisfying."
        },
        {
            "username": "Kang Pheng Chia",
            "rating": 5,
            "comment": "A delightful experience! This North Indian vegetarian restaurant serves incredibly tasty food—rich flavors, perfectly spiced, and freshly made. The environment is also very clean and welcoming, which adds to the overall enjoyment. Highly recommended for anyone craving authentic North Indian cuisine!"
        },
        
    ],
    "average_rating": 4.6, 
    "review_count": 5
    },
    {
        "slug": "siam_road_charcoal_char_kuey_teow",
        "name": "Siam Road Charcoal Char Kuey Teow",
        "locale": "George Town",
        "location": "Penang",
        "price_range": "1-20",
        "cuisine":["Chinese", "Asian"],
        "phone_number":"",
        "operation_hour": {
            "monday":[
                { "start": "", "end": "" }
            ],
            "tuesday":[
                { "start": "1200", "end": "1800" }
            ],
            "wednesday":[
                { "start": "1200", "end": "1800" }
            ],
            "thursday":[
                { "start": "1200", "end": "1800" }
            ],
            "friday":[
                { "start": "1200", "end": "1800" }
            ],
            "saturday":[
                { "start": "1000", "end": "1800" }
            ],
            "sunday":[
                { "start": "", "end": "" }
            ]
        },
        "image":"../img/restraunts/siam_road_charcoal_char_kuey_teow/main.jpg", 
        "gallery":[ 
            '../img/restraunts/siam_road_charcoal_char_kuey_teow/main.jpg',
            '../img/restraunts/siam_road_charcoal_char_kuey_teow/gallery/1.jpg',
            '../img/restraunts/siam_road_charcoal_char_kuey_teow/gallery/2.jpg',
            '../img/restraunts/siam_road_charcoal_char_kuey_teow/gallery/3.jpg',
            '../img/restraunts/siam_road_charcoal_char_kuey_teow/gallery/4.jpg',
            '../img/restraunts/siam_road_charcoal_char_kuey_teow/gallery/5.jpg'
        ],
        "reviews": [
        {
            "username": "Will Noble",
            "rating": 5, 
            "comment": "The best CKT I had in Penang! The owners work so hard and the man cooking it is constantly working for hours on end. The food they produce is delicious and the atmosphere of queueing up whilst people get seated is a real experience. I loved this place and would definitely go back.",
        },
        {
            "username": "Edward Foo",
            "rating": 5,
            "comment": "Perhaps the most famous CKT spot in all of Penang. Be prepared for a long wait if you wish to try it. Waited almost an hour to get my plate and I think it was worth it. Costs Rm9 for small plate and Rm12 for large both with egg. The prawns are fresh and plump. While the noodles have the perfect amount of wok hei, thought the eggs were stir fried just nice as well. Definitely recommend",
        },
        {
            "username": "Daryl Chiew",
            "rating": 5,
            "comment": "Probably the most well known Michelin recognised charcoal Char Kuey Teow in Penang and well deserved, it's in my top 3 for sure. Went there at 12:15pm and I was the fifth table, queued for probably 30-40 minutes before I got my plate. Ordered one with chilli and one without and I can say the chilli one is well worth the wait with juicy plump prawns, definitely one of the best char kuey teow I've tried if not the best. Highly recommended!"
        },
        {
            "username": "Tim Seeto",
            "rating": 3,
            "comment": "Many Penangites believe Siam Rd Char Kuey Teow is in the Top 2 in town. They have Michellin 🌟 for the last 2 years so my host insisted we try lah. Like any place that has gained a coveted 🌟, they also come with more popularity and a long queue. Do I rate the CKT ? Yes, a solid 9/10. Would I come back and wait an hr in the queue, definitely a big NO ! My suggestion if you are coming here with more than one other person, have them order the fried chicken wings whilst you wait in line."
        }
        
    ],
    "average_rating": 4.5, 
    "review_count": 4
    },
    {
        "slug": "along_ikan_baung_surau_panjang",
        "name": "Along Ikan Baung - Surau Panjang",
        "locale": "Kampung Surau Panjang",
        "location": "Sarawak",
        "price_range": "1-20",
        "cuisine":["Malaysian", "Restaurant", "Halal"],
        "phone_number":"014-524 4730",
        "operation_hour": {
            "monday":[
                { "start": "1030", "end": "1600" }
            ],
            "tuesday":[
                { "start": "1030", "end": "1600" }
            ],
            "wednesday":[
                { "start": "1030", "end": "1600" }
            ],
            "thursday":[
                { "start": "1030", "end": "1600" }
            ],
            "friday":[
                { "start": "1030", "end": "1600" }
            ],
            "saturday":[
                { "start": "1030", "end": "1600" }
            ],
            "sunday":[
                { "start": "1030", "end": "1600" }
            ]
        },
        "image":"../img/restraunts/along_ikan_baung_surau_panjang/main.jpg", 
        "gallery":[ 
            '../img/restraunts/along_ikan_baung_surau_panjang/main.jpg',
            '../img/restraunts/along_ikan_baung_surau_panjang/gallery/1.jpg',
            '../img/restraunts/along_ikan_baung_surau_panjang/gallery/2.jpg',
            '../img/restraunts/along_ikan_baung_surau_panjang/gallery/3.jpg',
            '../img/restraunts/along_ikan_baung_surau_panjang/gallery/4.jpg'
        ],
        "reviews": [
        {
            "username": "Aminuddin Jaafar",
            "rating": 5, 
            "comment": "Definitely my Go To eating outlet in Terengganu, for Now at least. My 2nd time here. A lot of choices. Taste - Delicious 👍🏻👍🏻 Atmosphere very kampung like, which I like.. A lot of parking spaces. Toilets clean. Surau available 👍🏻👍🏻 Price is cheaper here than in Kuantan, my hometown. 5 adults = RM58 inclusive of drinks. Oh ya..air kosong is FREE. Refill as u wish. Highly recommend their lemak bakar. Sedap hingga menjilat jari. Baung tempoyak taste is acceptable lah. Spicy but a bit sugary sweet, which is not to my liking, but still deserves the 5 star rating. HIGHLY RECOMMENDED 👍🏻👍🏻✌🏻",
        },
        {
            "username": "Ryan",
            "rating": 5,
            "comment": "WOW! The food here is next level, super delicious with so many choices! 🤩 Prices are cheap but the quality is amazing. Huge space, plenty of seats, parking everywhere, even a bus stop spot 🚍. Honestly, EVERYTHING is perfect. Easy 5/5 ⭐⭐ Will 100% come back again!!",
        },
        {
            "username": "Azhan Apandi",
            "rating": 5,
            "comment": "Many parking places, very clean toilet, surau is available. Huge fan, doesn't feel hot on a hot day. They played music as background. Many choices of dishes. Fast table cleaning service. Definitely I will return."
        },
        {
            "username": "Wfi",
            "rating": 5,
            "comment": "The food here really delicious, recommend to eat here."
        }
        
    ],
    "average_rating": 5, 
    "review_count": 4
    },
    {
    "slug": "cowan_street_chicken_by_ann_xin",
    "name": "Cowan Street Chicken by Ann Xin",
    "locale": "Kampung Jawa",
    "location": "Perak",
    "price_range": "1-20",
    "cuisine":["Asian","Chinese"],
    "phone_number":"011-1502 2800",
    "operation_hour": {
        "monday":[
            { "start": "1130", "end": "2100" }
        ],
        "tuesday":[
            { "start": "1130", "end": "2100" }
        ],
        "wednesday":[
            { "start": "1130", "end": "2100" }
        ],
        "thursday":[
            { "start": "", "end": "" }
        ],
        "friday":[
            { "start": "1130", "end": "2100" }
        ],
        "saturday":[
            { "start": "1130", "end": "2100" }
        ],
        "sunday":[
            { "start": "1130", "end": "2100" }
        ]
    },
        "image":"../img/restraunts/cowan_street_chicken_by_ann_xin/main.jpg", 
        "gallery":[ 
            '../img/restraunts/cowan_street_chicken_by_ann_xin/main.jpg',
            '../img/restraunts/cowan_street_chicken_by_ann_xin/gallery/1.jpg',
            '../img/restraunts/cowan_street_chicken_by_ann_xin/gallery/2.jpg',
            '../img/restraunts/cowan_street_chicken_by_ann_xin/gallery/3.jpg',
            '../img/restraunts/cowan_street_chicken_by_ann_xin/gallery/4.jpg',
            '../img/restraunts/cowan_street_chicken_by_ann_xin/gallery/5.jpg',
        ],
        "reviews": [
        {
            "username": "Samantha Chen",
            "rating": 5, 
            "comment": "Excellent place to enjoy your food. Coffee (coffee shop own speciality) has body and aroma. Best to drink it hot. Chicken is smooth and delicious. Other dishes also quite good. Parking is roadside parking. Highly recommended due to its home based atmosphere (not commercialised). :)",
        },
        {
            "username": "Chee Leong Ang",
            "rating": 5,
            "comment": "We were the first customers on a Sunday 11.30am. Service staff were warm and kind. Prevented us from over ordering. She said no enough, then order again. Can't say that for many other food establishments. Chicken was decent. Rice was fragrant. Highlight still the service!",
        },
        {
            "username": "tsn WONDER",
            "rating": 4,
            "comment": "Ann Xin Chicken Rice Restaurant is a great place for a hearty and satisfying meal. The restaurant is clean, well-kept and most importantly, has air-conditioning, which makes dining here much more comfortable, especially on a hot day. The food is definitely the highlight. Their smooth and tender chicken is well-prepared, juicy and flavorful. The taugeh (bean sprouts) are fresh, crunchy and naturally sweet, making it the perfect side dish. I also tried the salted plum drink, which was refreshing and balanced the meal really well. Overall, it’s a pleasant spot with delicious food and a comfortable environment. I’d happily come back again. Giving it 4 stars only because there’s still room for small improvements, but it’s definitely worth a visit if you’re around the area."
        },
        {
            "username": "JW Yeap",
            "rating": 5,
            "comment": "This is a nice spot to try Ipoh’s Hainanese chicken! We also got octopus too. It was delicious :) the servers were friendly and the place was comfortable! I loved their white coffee and caramel pudding as treats too hehe"
        }
        
    ],
    "average_rating": 4.75, 
    "review_count": 4
    },
    {
    "slug": "am_green_world_vegetarian_restaurant",
    "name": "AM Green World Vegetarian Restaurant 青の世代 素食餐厅",
    "locale": "Eco Galleria",
    "location": "Johor",
    "price_range": "1-20",
    "cuisine":["Asian", "Chinese", "Vegetarian"],
    "phone_number":"07-585 9604",
    "operation_hour": {
        "monday":[
            { "start": "0900", "end": "2000" }
        ],
        "tuesday":[
            { "start": "0900", "end": "2000" }
        ],
        "wednesday":[
            { "start": "0900", "end": "2000" }
        ],
        "thursday":[
            { "start": "0900", "end": "2000" }
        ],
        "friday":[
            { "start": "0900", "end": "2000" }
        ],
        "saturday":[
            { "start": "0900", "end": "2000" }
        ],
        "sunday":[
            { "start": "0900", "end": "2000" }
        ]
    },
        "image":"../img/restraunts/am_green_world_vegetarian_restaurant/main.jpg", 
        "gallery":[ 
            '../img/restraunts/am_green_world_vegetarian_restaurant/main.jpg',
            '../img/restraunts/am_green_world_vegetarian_restaurant/gallery/1.jpg',
            '../img/restraunts/am_green_world_vegetarian_restaurant/gallery/2.jpg',
            '../img/restraunts/am_green_world_vegetarian_restaurant/gallery/3.jpg',
            '../img/restraunts/am_green_world_vegetarian_restaurant/gallery/4.jpg',
            '../img/restraunts/am_green_world_vegetarian_restaurant/gallery/5.jpg'
        ],
    "reviews": [
        {
            "username": "John Choo",
            "rating": 5,
            "comment": "A nice cozy and bright restaurant, we were welcomed by the friendly staff and got a table for 4 pax. One auntie came over to introduce their recommended dishes and drinks. And I am happy to know that their satays are made from Lions Mane Mushroom, not those mock mutton meats. Highly recommend the satay, my friends and I were impressed by the generous gravy... it's the best vegetarian version so far. My friend who ordered the Singapore Hiananse Roasted Chicken rice finished the whole plate within 5 minutes. 😄 He said very delicious and smelled great. 🤤 Also, the herbal soup noodles are a must-eat, if you are the type that likes soup-based noodles. The herbal is just right, not that strong and most importantly is that we won't feel thirsty after the meals. 🤗 It's a great restaurant for vegetarians, as well as those non-vegetarians too. Do give it a try if you are around the area."
        },
        {
            "username": "Eileen Tan",
            "rating": 5,
            "comment": "We chance upon this restaurant on Google and decided to give a try and the food was good. The service was excellent and staffs are helpful and friendly. We will definitely go back again."
        },
        {
            "username": "Lya Ang",
            "rating": 5,
            "comment": "AM Green World VR has great variety of food selection, however gotta watch out for menu with egg. Limited dim sum selection. Has complimentary car park in Eco Galleria. A bit lost at first, however with the AM Green banner stand with arrow greatly help us to find the restaurant at B207 with 2 entrances into restaurant."
        },
        {
            "username": "Jovell Gan",
            "rating": 5,
            "comment": "A nice vegetarian restaurant in Eco Galleria Shopping Mall, located on Level 2. The food is delicious, the staff is very friendly, and we especially love the nasi lemak and handmade dumplings. The space is bright and comfortable overall."
        },
        {
            "username": "Vike Esmeralda",
            "rating": 5,
            "comment": "Great ambience and service to remember! We ordered a gula melaka kopi, and it was out of this world. They soya milk tasted super fresh and light. The nasi lemak is a must-try! The nasi lemak tasted SUPERB. The taste of the chicken rice was moderate, hoping the rice would be more flavourful the next time. Staff service was great, and they were attentive."
        },
        {
            "username": "Xiao Xiao Chan",
            "rating": 5,
            "comment": "Great vegetarian food place! Staff are so friendly 🥰🥰🥰 Tried the leicha and the shacha mushroom rice, loved it. It’s on the second floor of the building and the interior design of the shop was perfect! Great atmosphere."
        },
        {
            "username": "Lorenzo Ang",
            "rating": 5,
            "comment": "Impressed by the delicious vegetarian food options, super friendly, warmly welcomed and served with heart by the Manager Yue Jie. 🙏☺️🙏"
        }
    ],
    "average_rating": 5, 
    "review_count": 7
    },
    {
    "slug": "arjanphon_free_vege",
    "name": "Arjanphon Free Vege",
    "locale": "Taman JP Perdana",
    "location": "Johor",
    "price_range": "1-20",
    "cuisine":["Asian", "Chinese", "Vegetarian"],
    "phone_number":"012-556 9928",
    "operation_hour": {
        "monday":[
            { "start": "1100", "end": "1930" }
        ],
        "tuesday":[
            { "start": "1100", "end": "1930" }
        ],
        "wednesday":[
            { "start": "1100", "end": "1930" }
        ],
        "thursday":[
            { "start": "1100", "end": "1930" }
        ],
        "friday":[
            { "start": "1100", "end": "1930" }
        ],
        "saturday":[
            { "start": "1100", "end": "1930" }
        ],
        "sunday":[
            { "start": "", "end": "" }
        ]
    },
    "image":"../img/restraunts/arjanphon_free_vege/main.jpg",
    "gallery":[
        "../img/restraunts/arjanphon_free_vege/main.jpg",
        "../img/restraunts/arjanphon_free_vege/gallery/1.jpg",
        "../img/restraunts/arjanphon_free_vege/gallery/2.jpg",
        "../img/restraunts/arjanphon_free_vege/gallery/3.jpg",
        "../img/restraunts/arjanphon_free_vege/gallery/4.jpg",
        "../img/restraunts/arjanphon_free_vege/gallery/5.jpg",
        "../img/restraunts/arjanphon_free_vege/gallery/6.jpg"
    ],
    "reviews": [
        {
            "username": "Jackson Chun",
            "rating": 5,
            "comment": ""
        },
        {
            "username": "Meng Swee Lim",
            "rating": 5,
            "comment": ""
        },
        {
            "username": "Edmund Lim",
            "rating": 5,
            "comment": ""
        },
        {
            "username": "Kate Chia",
            "rating": 5,
            "comment": "The food was delicious, and the environment was pleasant. Everyone was very conscientious in clearing their plates and wiping the table, leaving a clean spot for the next user. At first, I thought I could pay for my meal, but it turned out to be free. If you'd like to donate, there's a donation box nearby."
        },
        {
            "username": "Li Yong Tew",
            "rating": 5,
            "comment": "Thank you so much to this kindhearted person for giving so many people the opportunity to try vegetarian food. They thoughtfully prepared a variety of dishes. They were delicious 😋 and there were also soups and teas. The environment was clean. Everyone cleared their own dishes and wiped the table after eating. So happy 🙏🙏🙏 There was also a small donation box. If you'd like to donate after eating, feel free to do so. 🙏🙏🙏"
        },
        {
            "username": "Yee Zhe Cheng",
            "rating": 4,
            "comment": ""
        },
        {
            "username": "Jia Xuan Tan",
            "rating": 5,
            "comment": "Thank you Master for the free vegetarian food 🥳🥳🥳 Thank you Master 🥳🥳🙏🙏"
        }
    ],
    "average_rating": 4.9,
    "review_count": 7
    },
    {
    "slug": "the_green_reaper_vegetarian_eatery_botanical_gallery",
    "name": "The Green Reaper Vegetarian Eatery & Botanical Gallery",
    "locale": "Kampung Jawa",
    "location": "Melaka",
    "price_range": "140>",
    "cuisine":["Western", "Vegetarian"],
    "phone_number":"011-6360 9126",
    "operation_hour": {
        "monday":[
            { "start": "1300", "end": "2100" }
        ],
        "tuesday":[
            { "start": "1300", "end": "2100" }
        ],
        "wednesday":[
            { "start": "1300", "end": "2100" }
        ],
        "thursday":[
            { "start": "1300", "end": "2100" }
        ],
        "friday":[
            { "start": "1300", "end": "2100" }
        ],
        "saturday":[
            { "start": "1300", "end": "2100" }
        ],
        "sunday":[
            { "start": "1300", "end": "2100" }
        ]
    },
    "image":"../img/restraunts/the_green_reaper_vegetarian_eatery_botanical_gallery/main.jpg",
    "gallery":[
        "../img/restraunts/the_green_reaper_vegetarian_eatery_botanical_gallery/main.jpg",
        "../img/restraunts/the_green_reaper_vegetarian_eatery_botanical_gallery/gallery/1.jpg",
        "../img/restraunts/the_green_reaper_vegetarian_eatery_botanical_gallery/gallery/2.jpg",
        "../img/restraunts/the_green_reaper_vegetarian_eatery_botanical_gallery/gallery/3.jpg",
        "../img/restraunts/the_green_reaper_vegetarian_eatery_botanical_gallery/gallery/4.jpg",
        "../img/restraunts/the_green_reaper_vegetarian_eatery_botanical_gallery/gallery/5.jpg",
        "../img/restraunts/the_green_reaper_vegetarian_eatery_botanical_gallery/gallery/6.jpg",
        "../img/restraunts/the_green_reaper_vegetarian_eatery_botanical_gallery/gallery/7.jpg",
    ],
    "reviews": [
        {
            "username": "jas min",
            "rating": 5,
            "comment": "A magical dinner experience set in a serene, foresty-inspired setting, serving the most divine vegetarian dishes 🌿✨ A perfecto and the most memorable engagement dinner gift I would say, a heartfelt thank you to Danni and Christ ❤️ All 5 + 2 bonus courses were beautifully crafted, served with love (extra crafty love for us :p), and introduced with such thoughtful explanations that made each bite feel like a story. On top of all, Live music, soulful singing, and nature all around… a feast not just for the taste buds, but for the soul. 🌸💛 Highly recommended for experience! with friends, family, or your special ones!"
        },
        {
            "username": "Vikash Gupta",
            "rating": 5,
            "comment": "What an amazing experience. One of a kind in Melaka. The setting is pretty inviting at the outset, the hosts Dani and Christian are very warm and thoroughly entertaining. The food is top notch, excellent blend of taste and creativity but what really stands out is the heart both Dani and Christian put into it. They are all in. They even asked Gaffar to come and play the saxophone specially for us and Christian was kind enough to hum a couple songs as well on his guitar. It was such a pleasure. Hot Tip: Book in advance."
        },
        {
            "username": "Vera Anthony",
            "rating": 5,
            "comment": "Had a wonderful night indulging in a beautifully crafted 5-course vegetarian dinner by Danni from The Green Reaper Vegetarian Eatery & Botanical Gallery, tucked away along Jalan Bendahara, Melaka. Every dish was a delightful surprise — thoughtfully prepared, flavorful, and deeply satisfying. The serene, calming ambiance made the experience even more special. What truly stood out was the heartfelt hospitality from Christian and Danni — their warmth and passion elevated the entire evening. If you haven't met these two or visited this hidden gem, you're seriously missing out."
        },
        {
            "username": "Anni H",
            "rating": 5,
            "comment": "We had such a memorable evening with Danni & Christian, what a beautiful experience! 🌸 Their home is absolutely gorgeous, and you can truly feel the love and passion they put into everything, from the food to the atmosphere. Every detail was thoughtful and heartfelt. Thank you both for such a special night! We’ll definitely be back if we ever find ourselves in Melaka again. 💫 Highly recommend! 💌"
        },
        {
            "username": "MusiqueFantasy",
            "rating": 5,
            "comment": "The Green Reaper is a truly special private dining experience. The five-course meal is not only delicious but also so thoughtfully crafted, with every dish showing incredible attention to detail. The chef is an artist in every sense—her creativity shines through both in her paintings and in the way she brings flavors together so beautifully. What makes the experience even more memorable is the warm and welcoming atmosphere. Her husband is a fantastic host, with a wonderful voice and a real talent for music, which adds such a lovely touch to the evening. The whole space has a unique charm, and the adorable cats make it even more endearing. While there’s no air conditioning, which can make it a little warm, the overall experience more than makes up for it. Between the amazing food, the cozy vibe, and the genuine passion behind it all, The Green Reaper is a hidden gem in Malacca that’s well worth experiencing."
        },
        {
            "username": "R Meijer",
            "rating": 5,
            "comment": "This was an evening we won't forget for a long time! What an amazing experience; private dining in between of the plants, cats and salsa music at the lovely home of Christian and Danni. The menu was Italian and it was not only delicious but also beautifully plated, like art! Christian served us with a big smile and a delicious mocktail, flavoured water and tea. Thank you both for this surprising culinary night & the good conversations afterwards. Wishing you all the luck with the Green Reaper!"
        },
        {
            "username": "Karen Rito",
            "rating": 5,
            "comment": "As a long-term vegetarian, I always get very excited when I find full veggie places and/or many options. During my second stay in Malacca, I found The Green Reaper on the map by chance. The reviews were excellent, so I didn't hesitate. It is true that you have to call/message and book in advance. I tried to find the place first, and I couldn't. (It is just the door to the left of 7eleven. The place exists! Just message them first.) We booked dinner for 2 and paid 50% in advance. They were doing the 5-course Middle Eastern menu that week. All dishes were carefully prepared and beautifully presented. Everything was superb! I had no suggestions for improvements. From welcome drink to tea and dessert. The pssible changes that my husband and I speculated about were based on our own preferences as opposed to the quality of the food. Both Christian and Danni hosted us dearly, and even though the experience of private dining sounded intense and a bit weird at first, I would do it all again. Apparently, Danni is working on a new menu, and it is among the reasons why I already want to go back to Malacca. I would give them a whole extra star if I could just because they are not really fully vegetarians and have created and served such an impeccable veggie menu! Atmosphere and place: very intimate Service: excellent - attentive, respectful, and friendly Price: 150RM well spent per person Couple's favourite: zaatar and dip I also LOVED how beautiful the salad was presented and the honey cake, especially."
        }
    ],
    "average_rating": 5,
    "review_count": 7
    },
    {
    "slug": "lvc_vege_restaurant",
    "name": "LVC Vege Restaurant",
    "locale": "Taman Kota Syahbandar",
    "location": "Melaka",
    "price_range": "20-60",
    "cuisine":["Chinese", "Asian", "Vegetarian"],
    "phone_number":"010-243 2737",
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
    "image":"../img/restraunts/lvc_vege_restaurant/main.jpg",
    "gallery":[
        "../img/restraunts/lvc_vege_restaurant/main.jpg",
        "../img/restraunts/lvc_vege_restaurant/gallery/1.jpg",
        "../img/restraunts/lvc_vege_restaurant/gallery/2.jpg",
        "../img/restraunts/lvc_vege_restaurant/gallery/3.jpg",
        "../img/restraunts/lvc_vege_restaurant/gallery/4.jpg",
        "../img/restraunts/lvc_vege_restaurant/gallery/5.jpg"
    ],
    "reviews": [
        {
            "username": "l_y",
            "rating": 4,
            "comment": "The food here is really good. The vegetarian dishes are really good, the taste is just right, the dishes are also good, and the environment is relatively clean. The waiter may be too busy and the reaction is a little slow. I found that the food in Melaka is really not too strong, not too salty, not too sweet."
        },
        {
            "username": "xaxxolonch",
            "rating": 5,
            "comment": "Good food with cheap prices, love their fried marmite lotus root, sweet and crispy. Their vegetarian three cup chicken was also super delicious flavourful enough all their fried stuff was good. Their dessert wasn’t very sweet too perfect ! Just the dessert portion was a bit too small."
        },
        {
            "username": "SKY",
            "rating": 5,
            "comment": "Food was still good but some improvement needed for fried lotus root as it was quite dry n sticking together. Expected a little improvement. Other items ordered was good. Very nice n tasty with real vegetarian dishes. Use a lot of mushroom in their dish. Totally enjoyed the meal. I believe they are the best you can get for a real good vegetarian food. Fine dining is also available. Would definitely make this place one of my must go place in melaka. Price does not include pictures from my fine dining experience previously. Superb food!"
        },
        {
            "username": "Devaraj Raj",
            "rating": 5,
            "comment": "Had a great vegetarian dinner in this restaurant and the food we ordered were delicious and the curry was top notch. The ambience of the restaurant was nice and overall the price was reasonable. Highly recommended for vegetarian lovers."
        },
        {
            "username": "Kelley Chiew",
            "rating": 5,
            "comment": "Our favorite place for vegetarian food so far, ensure you call and pre order for the dishes."
        }
    ],
    "average_rating": 4.8,
    "review_count": 5
},
{
    "slug": "istanbul_turkish_cuisine",
    "name": "Istanbul Turkish Cuisine",
    "locale": "Iskanda Puteri",
    "location": "Johor",
    "price_range": "60-100",
    "cuisine":["Turkish", "Middle-Eastern", "Halal"],
    "phone_number":"",
    "operation_hour": {
        "monday":[
            { "start": "1200", "end": "0000" }
        ],
        "tuesday":[
            { "start": "", "end": "" }
        ],
        "wednesday":[
            { "start": "1200", "end": "0000" }
        ],
        "thursday":[
            { "start": "1200", "end": "0000" }
        ],
        "friday":[
            { "start": "1200", "end": "0000" }
        ],
        "saturday":[
            { "start": "1200", "end": "0000" }
        ],
        "sunday":[
            { "start": "1200", "end": "0000" }
        ]
    },
    "image":"../img/restraunts/istanbul_turkish_cuisine/main.jpg",
    "gallery":[
        "../img/restraunts/istanbul_turkish_cuisine/main.jpg",
        "../img/restraunts/istanbul_turkish_cuisine/gallery/1.jpg",
        "../img/restraunts/istanbul_turkish_cuisine/gallery/2.jpg",
        "../img/restraunts/istanbul_turkish_cuisine/gallery/3.jpg",
        "../img/restraunts/istanbul_turkish_cuisine/gallery/4.jpg",
        "../img/restraunts/istanbul_turkish_cuisine/gallery/5.jpg",
        "../img/restraunts/istanbul_turkish_cuisine/gallery/6.jpg"
    ],
    "reviews": [
        {
            "username": "Peng Wan Choo",
            "rating": 5,
            "comment": "Great place for a delightful dining experience with authentic Turkish cuisine. The food is rich in flavor especially the kebabs and lambs. Service is warm, attentive, and efficient, making guests feel genuinely welcomed. The staff are knowledgeable and helpful when recommending dishes, and the portions are generous. The ambiance is cozy and suitable for both families and casual meetups. Definitely a go-to spot in the area for quality food and great service."
        },
        {
            "username": "ONG NN",
            "rating": 4,
            "comment": "Thursday evening, 6pm: The restaurant was about half full, nicely decorated with a unique Turkish lamp, and dimly lit. Guests are required to remove their shoes before entering. The food was quite good, though on the pricier side, and the service was excellent. We especially enjoyed the bread.total bill rm480, included a 16% tax."
        },
        {
            "username": "Alhidir Syah Akim",
            "rating": 5,
            "comment": "Stepping into this place truly feels like being transported straight to Turkey. From the warm ambience to the decor, everything sets the perfect mood before the food even arrives. The dishes are simply marvelous – rich, flavorful, and absolutely authentic. Every bite bursts with spices and textures that remind you why Turkish cuisine is world-renowned. The kebabs are juicy and perfectly grilled, the bread soft and fragrant, and the dips creamy with just the right balance. The flavors carry that unmistakable touch of tradition, as though they were prepared in the heart of Istanbul itself. It’s rare to find food this genuine outside of Turkey, but here in JB, this restaurant delivers it beautifully. A must-visit for anyone who loves authentic flavors and wants to savor a little piece of Turkey without hopping on a plane."
        },
        {
            "username": "Siew Pheng Foo",
            "rating": 5,
            "comment": "We were looking for a new place different from the usuals to celebrate a birthday. Not disappointed. Once you walked through the door, you are transported to Ottoman Turkey. Lush carpets and wall to wall luxurious decor. We started with bread plus Mangal Salata followed by lamb Bayram Pilav and Urfa Kebab. Finished off with Baklava and a birthday cheese cake. Drinks were Turkish Mint Tea and Airan. Food was very good, flavour not overpowering. Service was excellent. We were so stuffed, almost needed to be rolled out the door."
        },
        {
            "username": "Lim",
            "rating": 5,
            "comment": "Most excellent. This is haute cuisine (at least to my plebian taste) . Haven't tried anything I did not like. The service and the ambience is a perfect complement to the cooking. I don't recommend food often but to stay silent on this is criminal."
        },
        {
            "username": "Sow Chun Leong",
            "rating": 5,
            "comment": "This is our first time here. We simply did a search for Turkish food on google maps. Saw about 600 folks gave pretty good reviews. So, we took our chance. At the door, we were greeted by Taha. We had to remove our shoes and place them in a cupboard. Stepping into the dining hall is magical. Dim lighting. Soft music. Beautifully laid out tables. Taha patiently guided us through the appetizers, main course and desserts. We enjoyed the whole experience. We will be back. 👍"
        }
    ],
    "average_rating": 4.8,
    "review_count": 6
},
{
    "slug": "sungei_road_laksa",
    "name": "Sungei Road Laksa",
    "locale": "Jalan Berseh",
    "location": "Perak",
    "price_range": "1-20",
    "cuisine": ["Asian", "Chinese"],
    "phone_number": "",
    "operation_hour": {
        "monday": [
            {
                "start": "0930",
                "end": "1600"
            }
        ],
        "tuesday": [
            {
                "start": "0930",
                "end": "1600"
            }
        ],
        "wednesday": [
            {
                "start": "",
                "end": ""
            }
        ],
        "thursday": [
            {
                "start": "0930",
                "end": "1600"
            }
        ],
        "friday": [
            {
                "start": "0930",
                "end": "1600"
            }
        ],
        "saturday": [
            {
                "start": "0930",
                "end": "1600"
            }
        ],
        "sunday": [
            {
                "start": "0930",
                "end": "1600"
            }
        ]
    },
    "image": "../img/restraunts/sungei_road_laksa/main.jpg",
    "gallery": [
        "../img/restraunts/sungei_road_laksa/main.jpg",
        "../img/restraunts/sungei_road_laksa/gallery/1.jpg",
        "../img/restraunts/sungei_road_laksa/gallery/2.jpg",
        "../img/restraunts/sungei_road_laksa/gallery/3.jpg",
        "../img/restraunts/sungei_road_laksa/gallery/4.jpg",
        "../img/restraunts/sungei_road_laksa/gallery/5.jpg",
        "../img/restraunts/sungei_road_laksa/gallery/6.jpg",
        "../img/restraunts/sungei_road_laksa/gallery/7.jpg",
        "../img/restraunts/sungei_road_laksa/gallery/8.jpg"
    ],
    "reviews": [
        {
            "username": "Derrick Koh",
            "rating": 4,
            "comment": "There was a long queue upon reaching. Took about 30mins - 45mins to reach my turn. We added extra cockles at a dollar each, and I must say that the cockles was the highlight as it very surprisingly fresh and decent in size. The laksa itself tasted flavorful and it's quite light. Not those heavy coconut cream kind of laksa. Overall, I'd come back again for it. But if you're in a rush then perhaps it may not be the best options."
        },
        {
            "username": "Nexus Chief",
            "rating": 4,
            "comment": "This place need to queue for half an hour for a small bowl of laksa even after lunch hour. The taste is not bad, very home style made, traditional old cooking using charcoal fire and the cockles are fresh. But to wait over half hour really not for those who are busy. Surprisingly the next door curry puff is very nice and make up for this little portion of laksa that is hardly enough for a guy, ladies may like this small bowl instead."
        },
        {
            "username": "Aloy N",
            "rating": 4,
            "comment": "Had to eat 2 bowls to satisfy my hunger as the portion was rather small for $4. The gravy wasn’t really to my liking, not thick enough, though still quite tasty overall. What really stood out were the cockles. Fresh, succulent, and definitely the highlight of the bowl! That said, if you’re not a fan of cockles and usually skip them in your laksa, I wouldn’t say it’s worth making a special trip just for this. Queue was short when I arrived around 10:30am, which was a plus. If you happen to be nearby, it’s worth a try."
        },
        {
            "username": "Shirlyn Ee",
            "rating": 2,
            "comment": "Personally I don find their laksa nice at all. It's my first time trying it cos when u Google laksa, dis comes out as 4.2*. E gravy is rather thin n not lemak as Jangut or 328 laksa. At $4 a bowl sounds reasonable but do keep inind that it's a small bowl."
        },
        {
            "username": "Kim Soon Chye",
            "rating": 3,
            "comment": "Taste is good but the portion is small for $4 per bowl. You need to pay additional $1 for extra cockles or fish cake. We started queuing at 9:30am but still need to wait for 25min."
        },
        {
            "username": "Gregory Goh",
            "rating": 5,
            "comment": "I am happy to find this Laksa stall still operating. Many years since my last visit. Their Laksa has long history, you will find that traditional taste in 60s,70s. I was surprised that they still use charcoal to cook the laksa, that why it takes longer time to prepare one. Ipribably the slow cooking that make the special taste."
        },
        {
            "username": "Jia Yi",
            "rating": 5,
            "comment": "i remember eating this as a kid (when it was at its old outlet) and comparing every laksa i've had after that to this. revisiting it now that i've grown up, i think the standards have slightly declined (as many others have commented), but i still really enjoyed the dish. you'd love this too if you like cockles, which were big and fresh! was a little torn on whether to give this four or five stars, but decided to go with five since its still one of the best, if not the best laksa stall in Perak, despite its minor flaws"
        },
        {
            "username": "Jack Ang",
            "rating": 5,
            "comment": "Dun think this stall need anymore review over taste. Still remain one of my top two laksa to go for. Have not been back for quite long time. Last I had it, it’s still $3. Now already raise to $4 One bowl not enough, so go for two 🤣"
        }
    ],
    "average_rating": 4,
    "review_count": 8
}, 
{
    "slug": "al-kawthar_restaurant_kuantan",
    "name": "Al-Kawthar Restaurant Kuantan",
    "locale": "Bandar Indera Mahkota",
    "location": "Kuantan",
    "price_range": "20-60",
    "cuisine":["Middle-Eastern", "Halal"],
    "phone_number":"011-1988 4080",
    "operation_hour": {
        "monday":[
            { "start": "1100", "end": "2200" }
        ],
        "tuesday":[
            { "start": "1100", "end": "2200" }
        ],
        "wednesday":[
            { "start": "1100", "end": "2200" }
        ],
        "thursday":[
            { "start": "1100", "end": "2200" }
        ],
        "friday":[
            { "start": "1100", "end": "2200" }
        ],
        "saturday":[
            { "start": "1100", "end": "2200" }
        ],
        "sunday":[
            { "start": "1100", "end": "2200" }
        ]
    },
    "image":"../img/restraunts/al-kawthar_restaurant_kuantan/main.jpg",
    "gallery":[
        "../img/restraunts/al-kawthar_restaurant_kuantan/main.jpg",
        "../img/restraunts/al-kawthar_restaurant_kuantan/gallery/1.jpg",
        "../img/restraunts/al-kawthar_restaurant_kuantan/gallery/2.jpg",
        "../img/restraunts/al-kawthar_restaurant_kuantan/gallery/3.jpg",
        "../img/restraunts/al-kawthar_restaurant_kuantan/gallery/4.jpg",
        "../img/restraunts/al-kawthar_restaurant_kuantan/gallery/5.jpg",
        "../img/restraunts/al-kawthar_restaurant_kuantan/gallery/6.jpg"
    ],
    "reviews": [
        {
            "username": "Ummu ahmad",
            "rating": 5,
            "comment": "Al-Kawthar serves delicious Shawarma and their Mutabbal is a must-try—it's served with hot, soft mulawwah bread, which is much better than regular bread!The place has a nice ambience, comfortable, and offers easy parking. The prices are also very reasonable. But The Adani Tea is too sweet, and the portion is quite large not to our liking"
        },
        {
            "username": "Mun Hana",
            "rating": 5,
            "comment": "The food are so good even there are so many people in restaurant. Service is so fast and clean. Will repeat every month."
        },
        {
            "username": "Jurutera Peradaban",
            "rating": 5,
            "comment": "The best of THE KINGDOM OF ARABIAN FOOD. Thanks a lot for being a main sponsor for the Jersey ISMA Rajawali FC Dungun. - Piala Presiden ISMA 2025"
        },
        {
            "username": "Aaron Ang Shen Jen",
            "rating": 5,
            "comment": "A simply, no frill arabic restaurant. Ambiance was decent, but the food was great. Ordered their Lamb Haneeth with Madghout rice and Arabic tea, both were delicious. The lamb was soft and tender whereas the tea was was really my cup of tea(pun intended). The best part is the price. As an avid fan of Arabic food, I have patronised various Arabic restaurants throughout Malaysia and I have got to say, this is one of the most affordable I have come across, though I’m not sure if the price of food in Kuantan are just cheaper in general. Overall a very pleasant dining experience."
        },
        {
            "username": "izzah zafirah03",
            "rating": 5,
            "comment": "Very good service by the waiter mahdi, food delicious for mandy lamb and beef shawarma"
        },
        {
            "username": "mus mohd",
            "rating": 5,
            "comment": "Several repeat delivery orders from this restaurant. The Chicken Mandy Rice and Chicken Makhlpba Rice are very delicious. The portions are generous, and the prices are reasonable."
        },
        {
            "username": "Nur Lailatul Mursyida",
            "rating": 5,
            "comment": "Love the kunafah cheese here. Already ate here for few times. Their shawarma also delicious. Today trying out their chicken pizza. Not bad. Will come again. Tq"
        },
        {
            "username": "Siti Aisyah",
            "rating": 5,
            "comment": "The food tasted delicious with a huge portion and reasonable price. There are also student prices menus available. The waiters were helpful and the service was fast and efficient."
        },
        {
            "username": "Khairin Nissa",
            "rating": 5,
            "comment": "Semua sedap sangat. Always my go to place to eat nasi arab."
        }
    ],
    "average_rating": 5,
    "review_count": 9
    },
    {
        "slug": "2013_seafood_restaurant_bukit_raja", // Its like a UUID
        "name": "2013 Seafood Restaurant - Bukit Raja", // Full name of restraunt
        "locale": "Bandar Bukit Raja", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "140>", // (E.g. RM1–20, 20-60, 60-115, 115-140, 140>)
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
        "image": "../img/restraunts/2013_seafood_restaurant_bukit_raja/main.jpg", // Main FOOTER image of Restraunt
        "gallery": [ // Additional image of Restraunt
            "../img/restraunts/2013_seafood_restaurant_bukit_raja/main.jpg",
            "../img/restraunts/2013_seafood_restaurant_bukit_raja/gallery/1.jpg",
            "../img/restraunts/2013_seafood_restaurant_bukit_raja/gallery/2.jpg",
            "../img/restraunts/2013_seafood_restaurant_bukit_raja/gallery/3.jpg"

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
                "username": "JohnDoe",
                "rating": 5,
                "comment": "环境不错，服务也很好，食物也好吃，价格合理"
            },
            {
                "username": "Jason Tan",
                "rating": 5,
                "comment": "一如既往的好吃，服务也很好，推荐给大家"
            },
            {
                "username": "Walaueh256215",
                "rating": 4,
                "comment": "食物新鲜美味，环境舒适，是个聚餐的好地方"
            }

        ],
        "average_rating": 4.9,
        "review_count": 5
    },
    {
        "slug": "my_burgerlab_sunwayuni", // Its like a UUID
        "name": "My BurgerLab-Sunway Uni", // Full name of restraunt
        "locale": "Bandar Sunway", // (E.g. Bukit Bintang)
        "location": "Selangor", // (E.g. KL, Selangor)
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-115, 115-140, 140>)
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
        "image": "../img/restraunts/my_burgerlab_sunwayuni/main.jpg", // Main FOOTER image of Restraunt
        "gallery": [ // Additional image of Restraunt
            "../img/restraunts/my_burgerlab_sunwayuni/main.jpg",
            "../img/restraunts/my_burgerlab_sunwayuni/gallery/1.jpg",
            "../img/restraunts/my_burgerlab_sunwayuni/gallery/2.jpg",
            "../img/restraunts/my_burgerlab_sunwayuni/gallery/3.jpg"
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
        "price_range": "20-60", // (E.g. RM1–20, 20-60, 60-115, 115-140, 140>)
        "cuisine": ["Asian", "Chinese", "Asian"],
        "phone_number": "01241511651",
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
        "image": "../img/restraunts/ipoh_tuck_kee/main.jpg", // Main FOOTER image of Restraunt
        "gallery": [ // Additional image of Restraunt
            "../img/restraunts/ipoh_tuck_kee/main.jpg",
            "../img/restraunts/ipoh_tuck_kee/gallery/1.jpg",
            "../img/restraunts/ipoh_tuck_kee/gallery/2.jpg",
            "../img/restraunts/ipoh_tuck_kee/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "PT",
                "rating": 5,
                "comment": "Great cook on the noodles. Al-dante, nice char the way it should be ."
            },
            {
                "username": "Antoinette Emmanuel",
                "rating": 5,
                "comment": "This was our first time at Ipoh Tuck  Kee. We were welcomed warmly by the staff... We asked for recommendations, we went with them and we were not disappointed"
            },
            {
                "username": "紀ケネス",
                "rating": 2,
                "comment": "Used to visit this place before covid and always highly regarded their noodles. Ordered Wat Dan Hor and Yee-Mee this time"
            },
            {
                "username": "Ignatius K",
                "rating": 5,
                "comment": "Ah, Ipoh Tuck Kee where I used to always come since I was a child!"
            },
            {
                "username": "daniel kiruben",
                "rating": 3,
                "comment": "RM28 for a medium noodle. Meat are very thin. Noodles very thick and quite dry. They’ll put a lot of msg inside to make the noodles. Won’t go again but worth a try if you’re around the area"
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
        "image": "../img/restraunts/wheelers_penang/main.jpg",
        "gallery": [
            "../img/restraunts/wheelers_penang/main.jpg",
            "../img/restraunts/wheelers_penang/gallery/1.jpg",
            "../img/restraunts/wheelers_penang/gallery/2.jpg",
            "../img/restraunts/wheelers_penang/gallery/3.jpg"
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
        "location": "Wilayah Persekutuan Kuala Lumpur",
        "price_range": "20-60",
        "cuisine": ["Malaysian", "Asian", "Chinese", "Non-Halal"],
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
        "image": "../img/restraunts/heun_kee_claypot_chicken_rice/main.jpg",
        "gallery": [
            "../img/restraunts/heun_kee_claypot_chicken_rice/main.jpg",
            "../img/restraunts/heun_kee_claypot_chicken_rice/gallery/1.jpg",
            "../img/restraunts/heun_kee_claypot_chicken_rice/gallery/2.jpg",
            "../img/restraunts/heun_kee_claypot_chicken_rice/gallery/3.jpg"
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
        "location": "Wilayah Persekutuan Kuala Lumpur",
        "price_range": "20-60",
        "cuisine": ["Café", "Coffee", "Western"],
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
        "image": "../img/restraunts/pulp_cafe_bangsar/main.jpg",
        "gallery": [
            "../img/restraunts/pulp_cafe_bangsar/main.jpg",
            "../img/restraunts/pulp_cafe_bangsar/gallery/1.jpg",
            "../img/restraunts/pulp_cafe_bangsar/gallery/2.jpg",
            "../img/restraunts/pulp_cafe_bangsar/gallery/3.jpg"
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
        "price_range": "1-20",
        "cuisine": ["Indian", "South Indian", "Halal", "Asian"],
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
        "image": "../img/restraunts/sri_nirwana_maju/main.jpg",
        "gallery": [
            "../img/restraunts/sri_nirwana_maju/main.jpg",
            "../img/restraunts/sri_nirwana_maju/gallery/1.jpg",
            "../img/restraunts/sri_nirwana_maju/gallery/2.jpg",
            "../img/restraunts/sri_nirwana_maju/gallery/3.jpg"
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
        "price_range": "20-60",
        "cuisine": ["Indian", "North Indian", "Asian", "Halal"],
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
        "image": "../img/restraunts/restoran_kapitan_penang/main.jpg",
        "gallery": [
            "../img/restraunts/restoran_kapitan_penang/main.jpg",
            "../img/restraunts/restoran_kapitan_penang/gallery/1.jpg",
            "../img/restraunts/restoran_kapitan_penang/gallery/2.jpg",
            "../img/restraunts/restoran_kapitan_penang/gallery/3.jpg"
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
        "cuisine": ["Indian", "Asian", "North Indian"],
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
        "image": "../img/restraunts/chakra_restaurant_jb/main.jpg",
        "gallery": [
            "../img/restraunts/chakra_restaurant_jb/main.jpg",
            "../img/restraunts/chakra_restaurant_jb/gallery/1.jpg",
            "../img/restraunts/chakra_restaurant_jb/gallery/2.jpg",
            "../img/restraunts/chakra_restaurant_jb/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "JB_1666Indian",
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
        "image": "../img/restraunts/miga_korean_bbq_penang/main.jpg",
        "gallery": [
            "../img/restraunts/miga_korean_bbq_penang/main.jpg",
            "../img/restraunts/miga_korean_bbq_penang/gallery/1.jpg",
            "../img/restraunts/miga_korean_bbq_penang/gallery/2.jpg",
            "../img/restraunts/miga_korean_bbq_penang/gallery/3.jpg"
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
        "review_count": 6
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
        "image": "../img/restraunts/nam_moon_korean_bbq_jb/main.jpg",
        "gallery": [
            "../img/restraunts/nam_moon_korean_bbq_jb/main.jpg",
            "../img/restraunts/nam_moon_korean_bbq_jb/gallery/1.jpg",
            "../img/restraunts/nam_moon_korean_bbq_jb/gallery/2.jpg",
            "../img/restraunts/nam_moon_korean_bbq_jb/gallery/3.jpg"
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
        "price_range": "20-60",
        "cuisine": ["Vegan", "Western", "Bakery", "Café"],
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
        "image": "../img/restraunts/kneading_peace_cafe_melaka/main.jpg",
        "gallery": [
            "../img/restraunts/kneading_peace_cafe_melaka/main.jpg",
            "../img/restraunts/kneading_peace_cafe_melaka/gallery/1.jpg",
            "../img/restraunts/kneading_peace_cafe_melaka/gallery/2.jpg",
            "../img/restraunts/kneading_peace_cafe_melaka/gallery/3.jpg"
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
        "review_count": 6
    },
    {
        "slug": "living_seed_vegetarian_kk",
        "name": "Living Seed Vegetarian Restaurant",
        "locale": "Suria Sabah Mall",
        "location": "Sabah",
        "price_range": "20-60",
        "cuisine": ["Vegetarian",, "Chinese", "Malaysian"],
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
        "image": "../img/restraunts/living_seed_vegetarian_kk/main.jpg",
        "gallery": [
            "../img/restraunts/living_seed_vegetarian_kk/main.jpg",
            "../img/restraunts/living_seed_vegetarian_kk/gallery/1.jpg",
            "../img/restraunts/living_seed_vegetarian_kk/gallery/2.jpg",
            "../img/restraunts/living_seed_vegetarian_kk/gallery/3.jpg"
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
        "cuisine": ["Italian"],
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
        "image": "../img/restraunts/al_dente_melaka/main.jpg",
        "gallery": [
            "../img/restraunts/al_dente_melaka/main.jpg",
            "../img/restraunts/al_dente_melaka/gallery/1.jpg",
            "../img/restraunts/al_dente_melaka/gallery/2.jpg",
            "../img/restraunts/al_dente_melaka/gallery/3.jpg"
        ],
        "reviews": [
            {
                "username": "MelakaFoodie",
                "rating": 5,
                "comment": "Fantastic Italian breakfast platter here, very generous portion sizes and everything is fresh. The bread is superb."
            },
            {
                "username": "KebabHunter",
                "rating": 4,
                "comment": "Ordered the Chicken Set set and it was delicious and juicy. They offer good lunch sets which are great value."
            },
            {
                "username": "TouristSpot",
                "rating": 4,
                "comment": "A reliable place for Halal Eastern Italian food in Melaka. The staff are friendly and the atmosphere is relaxed."
            },
            {
                "username": "DessertFan",
                "rating": 5,
                "comment": "The Italian coffee and *Orecchiette* are authentic and a must-try combination to end the meal."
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
        "price_range": "20-60",
        "cuisine": ["Turkish", "Persian", "Halal", "Middle-Eastern"],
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
        "image": "../img/restraunts/hadramout_paradise_restaurant/main.jpg",
        "gallery": [
            "../img/restraunts/hadramout_paradise_restaurant/main.jpg",
            "../img/restraunts/hadramout_paradise_restaurant/gallery/1.jpg",
            "../img/restraunts/hadramout_paradise_restaurant/gallery/2.jpg",
            "../img/restraunts/hadramout_paradise_restaurant/gallery/3.jpg"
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

// These const are for the buttons (Assumes these elements exist in the HTML)
const listElement = document.getElementById('restaurant-list');
const locationFilter = document.getElementById('location-filter');
const priceFilter = document.getElementById('price-filter');
const cuisineFilter = document.getElementById('cuisine-filter');
const applyButton = document.getElementById('apply-button');

function populateFilters() {
    // Helper to hide or show the entire filter group based on options availability
    const checkAndToggleVisibility = (options, select) => {
        if (!select) return;

        // Use .closest() to find the parent div with class 'filter-group'
        const filterGroup = select.closest('.filter-group');
        if (!filterGroup) return;

        if (options.length === 0) {
            // Hide the entire filter group if there are no options
            filterGroup.style.display = 'none';
        } else {
            // Ensure the filter group is visible 
            filterGroup.style.display = 'flex'; 
        }
    };

    // 1. Filter out null, undefined, and whitespace-only location strings
    const locations = [...new Set(restraunts
        .map(r => r.location)
        // **FILTERS OUT EMPTY STRINGS/NULL VALUES**
        .filter(loc => loc && String(loc).trim() !== '') 
    )].sort();

    // 2. Filter out null, undefined, and whitespace-only price range strings
    const prices = [...new Set(restraunts
        .map(r => r.price_range)
        // **FILTERS OUT EMPTY STRINGS/NULL VALUES**
        .filter(price => price && String(price).trim() !== '')
    )].sort();

    // 3. Filter out null, undefined, and whitespace-only cuisine strings 
    const cuisines = [...new Set(restraunts
        .flatMap(r => r.cuisine)
        // **FILTERS OUT EMPTY STRINGS/NULL VALUES**
        .filter(cuisine => cuisine && String(cuisine).trim() !== '')
    )].sort();

    // Check and toggle visibility (hides if no valid options exist)
    checkAndToggleVisibility(locations, locationFilter);
    checkAndToggleVisibility(prices, priceFilter);
    checkAndToggleVisibility(cuisines, cuisineFilter);
    
    const addOption = (select, value) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = value;
        select.appendChild(option);
    };

    // Prepare dropdowns with the "All" option
    [locationFilter, priceFilter, cuisineFilter].forEach(select => {
        if (select) { // Safety check
            select.innerHTML = '';
            const allOption = document.createElement('option');
            allOption.value = '';
            allOption.textContent = 'All';
            select.appendChild(allOption);
        }
    });

    locations.forEach(loc => addOption(locationFilter, loc));
    prices.forEach(price => addOption(priceFilter, price));
    cuisines.forEach(cuisine => addOption(cuisineFilter, cuisine));
}

/**
 * Reads URL parameters, sets the filter dropdowns, and triggers rendering.
 */
function loadFiltersFromURL() {
    const params = new URLSearchParams(window.location.search);
    const location = params.get('location') || '';
    const price = params.get('price') || '';
    const cuisine = params.get('cuisine') || '';

    if (locationFilter) locationFilter.value = location;
    if (priceFilter) priceFilter.value = price;
    if (cuisineFilter) cuisineFilter.value = cuisine;

    renderRestaurants(location, price, cuisine);
}

/**
 * Updates URL parameters and re-renders the list based on current filter values.
 */
window.applyFilters = function() {
    const location = locationFilter ? locationFilter.value : '';
    const price = priceFilter ? priceFilter.value : '';
    const cuisine = cuisineFilter ? cuisineFilter.value : '';

    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (price) params.set('price', price);
    if (cuisine) params.set('cuisine', cuisine);

    const newURL = window.location.pathname + '?' + params.toString();
    window.history.pushState({ path: newURL }, '', newURL);

    renderRestaurants(location, price, cuisine);
}

/**
 * Filters the restaurants and renders them to the DOM with links to restraunt_detail.html.
 */
function renderRestaurants(location, price, cuisine) {
    if (!listElement || typeof restraunts === 'undefined') {
        return; 
    }

    let filteredList = restraunts.filter(restaurant => {
        // Exclude the empty template from rendering a card if it has no name
        if (!restaurant.name && !restaurant.slug) return false;
        
        const restaurantLocation = restaurant.location || '';
        const restaurantPrice = restaurant.price_range || '';
        const restaurantCuisines = restaurant.cuisine || [];

        const locationMatch = !location || restaurantLocation === location;
        const priceMatch = !price || restaurantPrice === price;
        const cuisineMatch = !cuisine || restaurantCuisines.includes(cuisine); 
        
        return locationMatch && priceMatch && cuisineMatch;
    });

    listElement.innerHTML = ''; 

    if (filteredList.length === 0) {
        listElement.innerHTML = '<p>No restaurants found matching your criteria. Try different filters.</p>';
        return;
    }

    filteredList.forEach(restaurant => {
        // Link targets the correct detail page
        const link = document.createElement('a');
        link.href = `restraunt_detail.html?slug=${restaurant.slug}`;
        link.style.textDecoration = 'none';
        link.style.color = 'inherit';

        const card = document.createElement('div');
        card.className = 'restaurant-card';
        
        const localeDisplay = restaurant.locale && String(restaurant.locale).trim() !== '' ? restaurant.locale : 'N/A';
        const cuisineTags = (restaurant.cuisine || [])
            .map(c => `<span class="cuisine-tag">${c}</span>`)
            .join('');
        
        card.innerHTML = `
            <h3>${restaurant.name || 'N/A'}</h3>
            <p>📍 Locale: ${localeDisplay} (${restaurant.location || 'Unknown'})</p>
            <p>💰 Price: RM${restaurant.price_range || 'N/A'}</p>
            <p>⭐️ Rating: ${restaurant.average_rating || 'N/A'} (${restaurant.review_count || 0} reviews)</p>
            <p>🥙 Cuisines: ${cuisineTags}</p>
        `;

        link.appendChild(card);
        listElement.appendChild(link);
    });
}

// Functions for reset filters button
window.resetFilters = function() {
    // 1. Resetting the filter fields
    if (locationFilter) locationFilter.value = '';
    if (priceFilter) priceFilter.value = '';
    if (cuisineFilter) cuisineFilter.value = '';

    // 2. Clear all parameters from the URL history state
    const newURL = window.location.pathname;
    window.history.pushState({ path: newURL }, '', newURL);

    // 3. Re-render the list with no filters applied (empty strings)
    renderRestaurants('', '', '');
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    // Check if the list element is present (i.e., we are on the listing page)
    if (document.getElementById('restaurant-list')) {
        populateFilters();
        loadFiltersFromURL();
        
        // Explicitly attach event listener to the apply button
        if (applyButton) {
            applyButton.addEventListener('click', window.applyFilters);
        }
    }
});