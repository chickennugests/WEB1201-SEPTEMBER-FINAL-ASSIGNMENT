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
    }
]