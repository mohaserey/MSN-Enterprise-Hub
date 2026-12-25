const msnRules = [
            { title: "១. ប្រព័ន្ធគ្រប់គ្រងទិន្នន័យសមាជិកបណ្ដាញ (Member & e-KYC)", desc: "តម្រូវឱ្យមាន e-KYC លេខទូរសព្ទផ្លូវការ និង Sponsor ID ដើម្បីចងភ្ជាប់ដើមឈើបណ្ដាញ។ សមាជិកម្នាក់ៗទទួលបាន Unique Member ID ភ្ជាប់ QR Code។" },
            { title: "២. ប្រព័ន្ធពិន្ទុ (Points Engine)", desc: "រាល់ការចំណាយចាប់ពី ១២,០០០ រៀល = ១ ពិន្ទុ (PV)។ Lock & Confirm លុះត្រាតែវិក្កយបត្របានទូទាត់រួចរាល់។" },
            { title: "៣. លក្ខខណ្ឌការឡើងតំណែង (Rank Promotion)", desc: "ពិន្ទុសរុប (Cumulative PV/TV) ពីភូមិ/ឃុំ → ស្រុក/ខណ្ឌ → ខេត្ត/រាជធានី, ចំនួនស្ដុកតូចសកម្ម និងការឆ្លងកាត់ MSN Academy។" },
            { title: "៤. ការបែងចែកផលតបស្នង (Profit Distribution Engine)", desc: "គណនេយ្យទ្វេភាគ (Double-Entry) កាត់ប្រាក់ចំណេញសុទ្ធតាមរូបមន្តស្នូលទាំង ៦ (40%, 20%, 10%, 10%, 10%, 10%)។" },
            { title: "៥. មូលនិធិអប់រំកុមារ (Education Fund)", desc: "ដកពីមូលនិធិសង្គម (១០%) និង ២%-៥% ចូលគណនីកូនៗ (Lock-up) ដកបានតែសម្រាប់ថ្លៃសិក្សា និងសម្ភារៈសិក្សា។" },
            { title: "៦. ការវិនិយោគ (Investment Pool)", desc: "ភាគហ៊ុនសរុប ២,០០០,០០០ ហ៊ុន ($20/ហ៊ុន)៖ ៦៥% មូលធនបញ្ញា និង ៣៥% មូលនិធិវិនិយោគ។" },
            { title: "៧. ការសន្សំជាកាក់មហាសិរី (MSN-Coin Savings)", desc: "២ ពិន្ទុ = ១ MSN-Coin (៣៦៩ រៀល)។ បំប្លែងរៀងរាល់ ៣ ខែម្ដង។ Max Supply: 369,000,000 Coins។" },
            { title: "៨. ការឡើងតម្លៃភាគហ៊ុនរួម (Collective Valuation)", desc: "វាយតម្លៃប្រចាំឆ្នាំផ្អែកលើ GMV, ប្រាក់ចំណេញសុទ្ធ, ស្ដុកតូចសកម្ម និងសវនកម្ម។" },
            { title: "៩. ការកើនឡើងតម្លៃកាក់ (MSN-Coin Appreciation)", desc: "ភ្ជាប់នឹង Real Utility, Reserve Backing និងយន្តការ Burn / Lock (Staking ១-៣ ឆ្នាំ)។" },
            { title: "១០. ការកើនឡើងតម្លៃភាគហ៊ុនបុគ្គល (Individual Growth)", desc: "តាមរយៈ Vesting & Performance Bonus និង Loyalty Multiplier សម្រាប់ការ Re-invest។" }
        ];

        const LIFE_BRIDGE_24_LESSONS = [
            { no: 1, phase: 1, kh: 'ការស្គាល់ខ្លួនឯង និងតម្លៃរបស់មនុស្ស', en: 'Self-Awareness & Human Values', activity: 'Self-Awareness Map & ពិភាក្សាក្រុម', homework: 'រឿងរ៉ាវជីវិតរបស់ខ្ញុំ (១–២ ទំព័រ)' },
            { no: 2, phase: 1, kh: 'គោលដៅជីវិត និងក្តីសុបិន', en: 'Life Goals & Personal Vision', activity: 'ផែនទីអនាគត ១, ៣, ៥ ឆ្នាំ', homework: 'ផែនការសកម្មភាព ៩០ ថ្ងៃ' },
            { no: 3, phase: 1, kh: 'វិន័យ ការគោរពពេលវេលា និងការទទួលខុសត្រូវ', en: 'Discipline, Time Management & Responsibility', activity: 'កាលវិភាគប្រចាំថ្ងៃ & ទម្លាប់ ៣', homework: 'កត់ត្រាពេលវេលា ៧ ថ្ងៃ' },
            { no: 4, phase: 1, kh: 'សីលធម៌ សុចរិតភាព និងភាពស្មោះត្រង់', en: 'Ethics, Integrity & Honesty', activity: 'ករណីជ្រើសរើសសីលធម៌', homework: 'ប្ដេជ្ញាចិត្តសីលធម៌ ៥ ចំណុច' },
            { no: 5, phase: 1, kh: 'ការគ្រប់គ្រងអារម្មណ៍ និងការរស់នៅជាមួយអ្នកដទៃ', en: 'Emotional Intelligence & Social Relationships', activity: 'ស្តាប់យកចិត្តទុកដាក់ & សម្ដែងតួនាទី', homework: 'កត់ត្រាអារម្មណ៍ ៧ ថ្ងៃ' },
            { no: 6, phase: 1, kh: 'ការសម្រេចចិត្ត និងការដោះស្រាយបញ្ហា', en: 'Decision-Making & Problem Solving', activity: 'ករណីសិក្សាគ្រួសារ ឬអាជីវកម្ម', homework: 'កត់ត្រាការសម្រេចចិត្តសំខាន់' },
            { no: 7, phase: 2, kh: 'ការរៀនសូត្រពេញមួយជីវិត', en: 'Lifelong Learning & Growth Mindset', activity: 'ផែនការជំនាញថ្មី ៣០ ថ្ងៃ', homework: 'រៀនជំនាញមួយ & បង្ហាញលទ្ធផល' },
            { no: 8, phase: 2, kh: 'ការប្រាស្រ័យទាក់ទងប្រកបដោយប្រសិទ្ធភាព', en: 'Effective Communication', activity: 'បង្ហាញគំនិត ៣ នាទីជាគូ', homework: 'សម្ភាសន៍បទពិសោធន៍ជីវិត' },
            { no: 9, phase: 2, kh: 'ការងារជាក្រុម និងការសហការ', en: 'Teamwork & Collaboration', activity: 'គម្រោងក្រុមតូចធនធានកំណត់', homework: 'កត់ត្រាបទពិសោធន៍សហការ' },
            { no: 10, phase: 2, kh: 'ការដឹកនាំខ្លួនឯង និងអ្នកដទៃ', en: 'Self-Leadership & Leadership Skills', activity: 'ប្ដូរវេនដឹកនាំដោះស្រាយបញ្ហា', homework: 'ផែនការអភិវឌ្ឍភាពជាអ្នកដឹកនាំ' },
            { no: 11, phase: 2, kh: 'ការគ្រប់គ្រងពេលវេលា និងធនធាន', en: 'Time & Resource Management', activity: 'ផែនការប្រើធនធានគម្រោងតូច', homework: 'បញ្ជីធនធានផ្ទាល់ខ្លួន និងឱកាស' },
            { no: 12, phase: 2, kh: 'ការដោះស្រាយជម្លោះ និងការកសាងទំនុកចិត្ត', en: 'Conflict Resolution & Trust Building', activity: 'សម្ដែងតួនាទីដោះស្រាយជម្លោះ', homework: 'គោលការណ៍ ៥ ចំណុចកសាងទំនុកចិត្ត' },
            { no: 13, phase: 3, kh: 'ការស្វែងរកឱកាស និងបង្កើតតម្លៃ', en: 'Opportunity Identification & Value Creation', activity: 'បញ្ហា ៣ ក្នុងសហគមន៍ & ដំណោះស្រាយ', homework: 'សម្ភាសន៍អតិថិជនសក្តានុពល ៣ នាក់' },
            { no: 14, phase: 3, kh: 'ចំណេះដឹងហិរញ្ញវត្ថុ និងការសន្សំ', en: 'Financial Literacy & Saving', activity: 'ថវិកាគ្រួសារ ១ ខែ', homework: 'កត់ត្រាចំណូល-ចំណាយ ៣០ ថ្ងៃ' },
            { no: 15, phase: 3, kh: 'ការគ្រប់គ្រងចំណូល ចំណាយ និងបំណុល', en: 'Income, Expense & Debt Management', activity: 'វិភាគករណីបំណុល & ផែនការទូទាត់', homework: 'ផែនការកែលម្អហិរញ្ញវត្ថុ' },
            { no: 16, phase: 3, kh: 'ការចាប់ផ្តើមអាជីវកម្មខ្នាតតូច', en: 'Small Business Startup', activity: 'Business Model Canvas', homework: 'សរសេរគម្រោងអាជីវកម្មខ្នាតតូច' },
            { no: 17, phase: 3, kh: 'ការលក់ ទីផ្សារ និងសេវាកម្ម', en: 'Sales, Marketing & Customer Service', activity: 'សម្ដែងតួនាទីអ្នកលក់-អតិថិជន', homework: 'ផែនការផ្សព្វផ្សាយផលិតផល' },
            { no: 18, phase: 3, kh: 'ការប្រើប្រាស់ជំនាញ និងធនធានដើម្បីបង្កើតការងារ', en: 'Resource Mobilization & Job Creation', activity: 'កំណត់ជំនាញ ទ្រព្យសម្បត្តិ ទីផ្សារ', homework: 'គម្រោងបង្កើតការងារសហគមន៍' },
            { no: 19, phase: 4, kh: 'ការគ្រប់គ្រងគ្រួសារ និងទំនាក់ទំនងសង្គម', en: 'Family Management & Social Relationships', activity: 'ផែនការគ្រួសារ (អប់រំ & ហិរញ្ញវត្ថុ)', homework: 'ពិភាក្សាគោលដៅរួមជាមួយគ្រួសារ' },
            { no: 20, phase: 4, kh: 'សុខុមាលភាព និងតុល្យភាពជីវិត', en: 'Well-being & Life Balance', activity: 'ផែនការសុខុមាលភាពប្រចាំសប្តាហ៍', homework: 'អនុវត្តទម្លាប់សុខុមាលភាព ៧ ថ្ងៃ' },
            { no: 21, phase: 4, kh: 'ការជួយគ្នា និងការចែករំលែកឱកាស', en: 'Mutual Support & Opportunity Sharing', activity: 'គម្រោងជួយក្រុមទទួលបានជំនាញ', homework: 'ចែករំលែកជំនាញទៅមនុស្សម្នាក់' },
            { no: 22, phase: 4, kh: 'ការអភិវឌ្ឍសហគមន៍ និងសេដ្ឋកិច្ចមូលដ្ឋាន', en: 'Community Development & Local Economy', activity: 'ផែនការអភិវឌ្ឍសហគមន៍', homework: 'ប្រមូលព័ត៌មានតម្រូវការសហគមន៍' },
            { no: 23, phase: 4, kh: 'ការអភិរក្សបរិស្ថាន និងការទទួលខុសត្រូវសង្គម', en: 'Environmental Protection & Social Responsibility', activity: 'សកម្មភាពកាត់បន្ថយសំណល់', homework: 'សកម្មភាពបរិស្ថានក្នុងគ្រួសារ' },
            { no: 24, phase: 4, kh: 'ការកសាងអនាគត និងបន្សល់ទុកកេរដំណែលល្អ', en: 'Future Building & Positive Legacy', activity: 'Life Legacy Plan & បង្ហាញគម្រោង', homework: 'លិខិតទៅកាន់ខ្លួនឯង ១០ ឆ្នាំខាងមុខ' }
        ];
