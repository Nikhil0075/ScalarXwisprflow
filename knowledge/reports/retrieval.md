# Retrieval smoke test

A local lexical baseline scored the five highest-ranked chunks after glossary expansion.
Scores measure whether a cited source appears in the top five. They do not measure answer accuracy.

| Domain | Language | Before (source hits / answerable) | After (source hits / answerable) |
| --- | --- | ---: | ---: |
| agriculture | en | — | 20/32 |
| agriculture | hi | — | 12/32 |
| agriculture | hinglish | — | 17/32 |
| agriculture | or | — | 14/32 |
| banking_insurance | en | — | 11/11 |
| banking_insurance | hi | — | 11/11 |
| banking_insurance | hinglish | — | 11/11 |
| banking_insurance | or | — | 11/11 |
| business | en | — | 10/10 |
| business | hi | — | 10/10 |
| business | hinglish | — | 10/10 |
| business | or | — | 10/10 |
| disability | en | 16/26 | 16/26 |
| disability | hi | 7/26 | 6/26 |
| disability | hinglish | 16/26 | 16/26 |
| disability | or | 18/26 | 16/26 |
| education | en | — | 14/18 |
| education | hi | — | 14/18 |
| education | hinglish | — | 14/18 |
| education | or | — | 13/18 |
| food_security | en | — | 11/11 |
| food_security | hi | — | 11/11 |
| food_security | hinglish | — | 11/11 |
| food_security | or | — | 10/11 |
| health | en | — | 16/16 |
| health | hi | — | 16/16 |
| health | hinglish | — | 16/16 |
| health | or | — | 16/16 |
| housing | en | — | 7/7 |
| housing | hi | — | 7/7 |
| housing | hinglish | — | 7/7 |
| housing | or | — | 7/7 |
| labour | en | — | 12/12 |
| labour | hi | — | 12/12 |
| labour | hinglish | — | 12/12 |
| labour | or | — | 12/12 |
| public_safety_justice | en | — | 6/6 |
| public_safety_justice | hi | — | 6/6 |
| public_safety_justice | hinglish | — | 6/6 |
| public_safety_justice | or | — | 6/6 |
| science_it | en | — | 9/9 |
| science_it | hi | — | 9/9 |
| science_it | hinglish | — | 9/9 |
| science_it | or | — | 9/9 |
| skills_employment | en | — | 12/12 |
| skills_employment | hi | — | 12/12 |
| skills_employment | hinglish | — | 12/12 |
| skills_employment | or | — | 12/12 |
| social_welfare | en | — | 14/18 |
| social_welfare | hi | — | 14/18 |
| social_welfare | hinglish | — | 14/18 |
| social_welfare | or | — | 14/18 |
| sports_culture | en | — | 11/11 |
| sports_culture | hi | — | 11/11 |
| sports_culture | hinglish | — | 11/11 |
| sports_culture | or | — | 11/11 |
| tourism | en | — | 8/8 |
| tourism | hi | — | 8/8 |
| tourism | hinglish | — | 8/8 |
| tourism | or | — | 8/8 |
| transport | en | — | 9/9 |
| transport | hi | — | 9/9 |
| transport | hinglish | — | 9/9 |
| transport | or | — | 9/9 |
| utility_sanitation | en | — | 9/11 |
| utility_sanitation | hi | — | 9/11 |
| utility_sanitation | hinglish | — | 9/11 |
| utility_sanitation | or | — | 9/11 |
| women_child | en | — | 12/16 |
| women_child | hi | — | 12/16 |
| women_child | hinglish | — | 12/16 |
| women_child | or | — | 12/16 |

## Answerable queries to improve

- en · My son can't walk. How do we get his disability card?
- hi · मेरा बेटा चल नहीं पाता। उसका दिव्यांग कार्ड कैसे बनेगा?
- en · Which papers should I take for the disability certificate?
- or · ଦିବ୍ୟାଙ୍ଗ ପ୍ରମାଣପତ୍ର ପାଇଁ କେଉଁ କାଗଜ ନେବି?
- en · I applied for UDID. Where do I check the status?
- hinglish · UDID apply kiya tha, status kaise dekhun?
- hi · दिव्यांग कार्ड की तारीख निकल गई। नया कैसे कराऊँ?
- hi · मेरा दिव्यांग कार्ड आवेदन खारिज हुआ। अब क्या करूँ?
- hinglish · Card ka form reject ho gaya, ab kya karun?
- en · They said my disability is under forty percent. Can I still get a card?
- hi · मेरी दिव्यांगता चालीस प्रतिशत से कम है। कार्ड बन सकता है?
- hinglish · Chalis percent se kam hai, phir bhi UDID milega kya?
- or · ମୋର ଅକ୍ଷମତା ଚାଳିଶ ପ୍ରତିଶତରୁ କମ୍। ତଥାପି କାର୍ଡ ହେବ କି?
- hi · दिव्यांग कार्ड के लिए आधार की जाँच कैसे होती है?
- or · ଦିବ୍ୟାଙ୍ଗ କାର୍ଡ ପାଇଁ ଆଧାର ଯାଞ୍ଚ କଣ?
- en · My mother needs a wheelchair. Where can we ask for help?
- hi · मेरी माँ को व्हीलचेयर चाहिए। मदद कहाँ मिलेगी?
- hinglish · Mummy ke liye wheelchair chahiye, kahan jana hai?
- en · Does my family's income affect help with the wheelchair?
- hi · क्या घर की कमाई से व्हीलचेयर की मदद पर असर पड़ेगा?
- hinglish · Ghar ki kamai se wheelchair ki help badalti hai kya?
- en · What papers do I need before applying for an assistive device?
- hi · सहायक उपकरण के लिए आवेदन से पहले कौन से कागज़ चाहिए?
- hinglish · ADIP device apply karne se pehle kaunse documents ready rakhu?
- hi · बैटरी वाली तिपहिया साइकिल के लिए पूछ सकता हूँ?
- or · ବ୍ୟାଟେରୀ ଚାଳିତ ତିନିଚକିଆ ସାଇକେଲ୍ ପାଇଁ କେମିତି କହିବି?
- or · ପେନସନ ପାଇଁ ବିପିଏଲ୍‌ର ପ୍ରମାଣ ଦରକାର କି?
- hinglish · Nayi divyang pension approve hui, lagu bhi hui kya?
- hi · केंद्र की दिव्यांग पेंशन महीने में कितनी मिलती है?
- hi · मेरी बेटी नौवीं में है। कौन सी दिव्यांग छात्रवृत्ति देखूँ?
- hi · बच्चे के लिए प्री-मैट्रिक का मतलब क्या है?
- hi · स्कूल की छात्रवृत्ति का फॉर्म भरने में कौन मदद करेगा?
- hinglish · School scholarship ka form bharne me help kahan milegi?
- or · ସ୍କୁଲ ଛାତ୍ରବୃତ୍ତି ଫର୍ମ ଭରିବାରେ କିଏ ସାହାଯ୍ୟ କରିବ?
- hi · मैं ग्यारहवीं में हूँ। मेरे लिए कोई दिव्यांग छात्रवृत्ति है?
- en · Can I check the disability scholarship for college?
- hi · कॉलेज के लिए दिव्यांग छात्रवृत्ति कैसे देखूँ?
- hinglish · College ki disability scholarship kaise check karun?
- hi · अगर मैं हॉस्टल में रहता हूँ तो छात्रवृत्ति की रकम अलग है?
- hi · मैं ओडिशा में हूँ। मधु बाबू दिव्यांग पेंशन कहाँ देखूँ?
- or · ମୁଁ ଓଡ଼ିଶାରେ ରହେ। ମଧୁ ବାବୁ ଦିବ୍ୟାଙ୍ଗ ପେନସନ କେଉଁଠି ଦେଖିବି?
- hi · ओडिशा में बाणीश्री छात्रवृत्ति का आवेदन कैसे करूँ?
- or · ଓଡ଼ିଶାର ବାଣୀଶ୍ରୀ ଛାତ୍ରବୃତ୍ତି ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- en · Where can I complain if a disability office does not help me?
- hi · दिव्यांग कार्यालय में मदद न मिले तो शिकायत कहाँ करूँ?
- or · ଦିବ୍ୟାଙ୍ଗ କାର୍ଯ୍ୟାଳୟରେ ସାହାଯ୍ୟ ନମିଳିଲେ କେଉଁଠି ଅଭିଯୋଗ କରିବି?
- en · Can I ask my college to make classes accessible?
- hi · क्या मैं कॉलेज से कक्षा में पहुँच की सुविधा माँग सकता हूँ?
- hinglish · College me accessible class ke liye bol sakta hu?
- or · କଲେଜରେ ଶ୍ରେଣୀକକ୍ଷକୁ ସୁଗମ କରିବାକୁ ମୁଁ କହିପାରିବି କି?
- en · The status says land seeding is incomplete. What can I do?
- hinglish · Land seeding no bol raha, ab kya karun?
- or · ଜମି ରେକର୍ଡ ଯାଞ୍ଚ ବାକି ଦେଖାଉଛି। କଣ କରିବି?
- en · How do I check if my bank linked Aadhaar?
- hinglish · Bank mein Aadhaar link hua kaise pata chale?
- or · ବ୍ୟାଙ୍କରେ ଆଧାର ଲିଙ୍କ ହୋଇଛି କି କେମିତି ଜାଣିବି?
- en · Who can I complain to about a failed payment?
- hi · भुगतान फेल हुआ है। शिकायत कहाँ करूँ?
- hinglish · Payment fail hai, shikayat kahan karun?
- or · ଟଙ୍କା ଆସିଲାନି। କେଉଁଠି ଅଭିଯୋଗ କରିବି?
- en · My details are wrong in PM-KISAN. Where do I ask for help?
- hinglish · PM Kisan details galat hain, kahan sudhar karu?
- or · ପିଏମ୍ କିଷାନରେ ମୋ ତଥ୍ୟ ଭୁଲ୍। କେଉଁଠି ସୁଧାରିବି?
- en · How can I check whether my crop claim has moved?
- hi · फसल बीमा दावे की स्थिति कैसे देखूँ?
- hinglish · Fasal bima claim status kaise dekhu?
- en · My Odisha farmer payment stopped. Where do I check?
- hi · ओडिशा किसान योजना की किस्त रुकी। कहाँ देखें?
- or · ମୁଁ ଭଡ଼ା ଜମିରେ ଚାଷ କରେ। ପିଏମ୍ କିଷାନ ପାଇଁ ଯୋଗ୍ୟତା କଣ?
- hi · आयकर देने वाले को पीएम-किसान मिलता है?
- or · ଆୟକର ଦେଉଥିବା ଲୋକ ପିଏମ୍ କିଷାନ ପାଇପାରିବେ କି?
- hi · पीएम-किसान का पैसा कितनी बार मिलता है?
- or · ପିଏମ୍ କିଷାନ ଟଙ୍କା କେତେ ଥର ଆସେ?
- hi · दूसरे की ज़मीन पर धान उगाता हूँ। बीमा करा सकता हूँ?
- hinglish · Bataidar hun, dhan ka bima karwa sakta hun?
- hinglish · Barish ne bima wali fasal kharab ki, kisko bataun?
- hi · फसल का नुकसान कितनी जल्दी बताना है?
- hinglish · Fasal loss kitne time mein report karna hai?
- en · Do I have to buy crop insurance if I borrow from a bank?
- hi · बैंक से कर्ज लिया है। फसल बीमा ज़रूरी है क्या?
- hinglish · Bank loan liya hai, fasal bima compulsory hai kya?
- hi · इस मौसम में कौन सी फसल बीमा में है, कहाँ देखूँ?
- hinglish · Is season kaunsi fasal cover hai, kahan dekhu?
- or · ଏହି ଋତୁରେ କେଉଁ ଫସଲର ବୀମା ହେଉଛି, କେଉଁଠି ଦେଖିବି?
- en · What part of the premium does the farmer pay?
- hi · किसान कितना बीमा प्रीमियम देता है?
- hi · किसान क्रेडिट कार्ड के लिए बैंक को कौन से कागज़ दूँ?
- hinglish · KCC ke liye bank mein kaunse kagaz doon?
- or · କିଷାନ କ୍ରେଡିଟ୍ କାର୍ଡ ପାଇଁ ବ୍ୟାଙ୍କକୁ କେଉଁ କାଗଜ ଦେବି?
- en · I keep cows. Can I look into KCC?
- hi · मैं गाय पालता हूँ। क्या मैं केसीसी के लिए पूछ सकता हूँ?
- or · ମୁଁ ଗାଈ ପାଳେ। କେସିସି ପାଇଁ ପଚାରିପାରିବି କି?
- en · What is the interest benefit if I repay on time?
- hi · समय पर कर्ज चुकाऊँ तो ब्याज में क्या फायदा है?
- hinglish · Time pe loan chukau to byaj mein kya fayda?
- or · ସମୟରେ ଋଣ ଶୋଧିଲେ ସୁଧରେ କଣ ଲାଭ ଅଛି?
- hi · हमारे समूह ने तालाब पट्टे पर लिया है। केसीसी के लिए पूछें?
- hinglish · Group ka talab lease par hai, KCC ke liye puche?
- or · ଆମ ଦଳ ପୋଖରୀ ଲିଜ୍ ନେଇଛି। କେସିସି ପାଇଁ ପଚାରିବୁ କି?
- hi · किस उम्र में किसान मानधन में नाम लिखवा सकता हूँ?
- or · କେଉଁ ବୟସରେ କିଷାନ ମାନଧନରେ ଯୋଗ ଦେଇପାରିବି?
- hinglish · Kisan pension mein kitna jama karna hai?
- hi · ओडिशा में कालिया का नाम अब सीएम-किसान है?
- or · ଓଡ଼ିଶାରେ କାଳିଆକୁ ଏବେ ସିଏମ୍ କିଷାନ କୁହନ୍ତି କି?
- hi · ओडिशा में बिना जमीन वाला खेती का परिवार आवेदन कर सकता है?
- or · ଓଡ଼ିଶାର ଭୂମିହୀନ ଚାଷୀ ପରିବାର ଆବେଦନ କରିପାରିବ କି?
- hi · खेत की मिट्टी की जाँच कैसे कराऊँ?
- or · ମୋ ଜମିର ମାଟି ପରୀକ୍ଷା କେମିତି କରିବି?
- en · Where can I find help to buy farm equipment?
- hi · खेती के यंत्र लेने में मदद कहाँ मिलेगी?
- hinglish · Kheti ki machine kharidne mein sahayata kahan milegi?
- or · ଚାଷ ଯନ୍ତ୍ର କିଣିବା ପାଇଁ ସହାୟତା କେଉଁଠି ମିଳିବ?
- en · Flood ruined my field. Where can I read about relief?
- hi · बाढ़ में खेत खराब हुआ। राहत की जानकारी कहाँ मिलेगी?
- or · ବନ୍ୟାରେ ଫସଲ ନଷ୍ଟ। ରିଲିଫ ବିଷୟରେ କେଉଁଠି ଜାଣିବି?
- en · How can I apply for Odisha Madhu Babu Pension Yojana?
- hi · ओडिशा मधु बाबू पेंशन योजना के लिए आवेदन कैसे करूँ?
- hinglish · Odisha Madhu Babu Pension Yojana mein apply kaise karu?
- or · ଓଡ଼ିଶା ମଧୁ ବାବୁ ପେନସନ ଯୋଜନା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- en · How can I apply for Odisha ABADANA senior citizen support?
- hi · ओडिशा अबदाना वरिष्ठ नागरिक सहायता के लिए आवेदन कैसे करूँ?
- hinglish · Odisha ABADANA senior citizen support mein apply kaise karu?
- or · ଓଡ଼ିଶା ଅବଦାନ ବରିଷ୍ଠ ନାଗରିକ ସହାୟତା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- en · Who can get help under Odisha Madhu Babu Pension Yojana?
- hi · ओडिशा मधु बाबू पेंशन योजना का लाभ किसे मिलता है?
- hinglish · Odisha Madhu Babu Pension Yojana ka fayda kise milta hai?
- or · ଓଡ଼ିଶା ମଧୁ ବାବୁ ପେନସନ ଯୋଜନାର ସୁବିଧା କିଏ ପାଇବେ?
- en · Who can get help under Odisha ABADANA senior citizen support?
- hi · ओडिशा अबदाना वरिष्ठ नागरिक सहायता का लाभ किसे मिलता है?
- hinglish · Odisha ABADANA senior citizen support ka fayda kise milta hai?
- or · ଓଡ଼ିଶା ଅବଦାନ ବରିଷ୍ଠ ନାଗରିକ ସହାୟତାର ସୁବିଧା କିଏ ପାଇବେ?
- or · ଅନ୍ତ୍ୟୋଦୟ ଅନ୍ନ ଯୋଜନାର ସୁବିଧା କିଏ ପାଇବେ?
- en · How can I apply for Mission Shakti women's support?
- hi · मिशन शक्ति महिला सहायता के लिए आवेदन कैसे करूँ?
- hinglish · Mission Shakti women's support mein apply kaise karu?
- or · ମିଶନ ଶକ୍ତି ମହିଳା ସହାୟତା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- en · How can I apply for One Stop Centre for women?
- hi · महिलाओं का वन स्टॉप सेंटर के लिए आवेदन कैसे करूँ?
- hinglish · One Stop Centre for women mein apply kaise karu?
- or · ମହିଳାଙ୍କ ୱାନ୍ ଷ୍ଟପ୍ ସେଣ୍ଟର ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- en · Who can get help under Mission Shakti women's support?
- hi · मिशन शक्ति महिला सहायता का लाभ किसे मिलता है?
- hinglish · Mission Shakti women's support ka fayda kise milta hai?
- or · ମିଶନ ଶକ୍ତି ମହିଳା ସହାୟତାର ସୁବିଧା କିଏ ପାଇବେ?
- en · Who can get help under One Stop Centre for women?
- hi · महिलाओं का वन स्टॉप सेंटर का लाभ किसे मिलता है?
- hinglish · One Stop Centre for women ka fayda kise milta hai?
- or · ମହିଳାଙ୍କ ୱାନ୍ ଷ୍ଟପ୍ ସେଣ୍ଟରର ସୁବିଧା କିଏ ପାଇବେ?
- en · How can I apply for PM YASASVI scholarships?
- hi · पीएम यशस्वी छात्रवृत्ति के लिए आवेदन कैसे करूँ?
- hinglish · PM YASASVI scholarships mein apply kaise karu?
- or · ପିଏମ ଯଶସ୍ୱୀ ଛାତ୍ରବୃତ୍ତି ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- en · How can I apply for Odisha laptop assistance for students?
- hi · ओडिशा छात्र लैपटॉप सहायता के लिए आवेदन कैसे करूँ?
- hinglish · Odisha laptop assistance for students mein apply kaise karu?
- or · ଓଡ଼ିଶା ଛାତ୍ରଛାତ୍ରୀ ଲାପଟପ୍ ସହାୟତା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- en · Who can get help under PM YASASVI scholarships?
- hi · पीएम यशस्वी छात्रवृत्ति का लाभ किसे मिलता है?
- hinglish · PM YASASVI scholarships ka fayda kise milta hai?
- or · ପିଏମ ଯଶସ୍ୱୀ ଛାତ୍ରବୃତ୍ତିର ସୁବିଧା କିଏ ପାଇବେ?
- or · ଓଡ଼ିଶା ରାଜ୍ୟ ଛାତ୍ରବୃତ୍ତି ପୋର୍ଟାଲ୍ର ସୁବିଧା କିଏ ପାଇବେ?
- en · Who can get help under Odisha laptop assistance for students?
- hi · ओडिशा छात्र लैपटॉप सहायता का लाभ किसे मिलता है?
- hinglish · Odisha laptop assistance for students ka fayda kise milta hai?
- or · ଓଡ଼ିଶା ଛାତ୍ରଛାତ୍ରୀ ଲାପଟପ୍ ସହାୟତାର ସୁବିଧା କିଏ ପାଇବେ?
- en · How can I apply for Jal Jeevan Mission 2.0?
- hi · जल जीवन मिशन 2.0 के लिए आवेदन कैसे करूँ?
- hinglish · Jal Jeevan Mission 2.0 mein apply kaise karu?
- or · ଜଳ ଜୀବନ ମିଶନ ୨.୦ ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- en · Who can get help under Jal Jeevan Mission 2.0?
- hi · जल जीवन मिशन 2.0 का लाभ किसे मिलता है?
- hinglish · Jal Jeevan Mission 2.0 ka fayda kise milta hai?
- or · ଜଳ ଜୀବନ ମିଶନ ୨.୦ର ସୁବିଧା କିଏ ପାଇବେ?

## Unanswerable in-scope queries

- disability · en · Where can I ask about my pension application?
- disability · hi · पेंशन के आवेदन के बारे में कहाँ पूछूँ?
- disability · hinglish · Pension ka application puchhne kahan jaun?
- disability · or · ପେନସନ ଆବେଦନ ବିଷୟରେ କେଉଁଠି ପଚାରିବି?
- social_welfare · en · How can I apply for Bihar Mukhyamantri Vridhjan Pension?
- social_welfare · hi · बिहार मुख्यमंत्री वृद्धजन पेंशन के लिए आवेदन कैसे करूँ?
- social_welfare · hinglish · Bihar Mukhyamantri Vridhjan Pension mein apply kaise karu?
- social_welfare · or · ବିହାର ମୁଖ୍ୟମନ୍ତ୍ରୀ ବୃଦ୍ଧଜନ ଭତ୍ତା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- social_welfare · en · Who can get help under Bihar Mukhyamantri Vridhjan Pension?
- social_welfare · hi · बिहार मुख्यमंत्री वृद्धजन पेंशन का लाभ किसे मिलता है?
- social_welfare · hinglish · Bihar Mukhyamantri Vridhjan Pension ka fayda kise milta hai?
- social_welfare · or · ବିହାର ମୁଖ୍ୟମନ୍ତ୍ରୀ ବୃଦ୍ଧଜନ ଭତ୍ତାର ସୁବିଧା କିଏ ପାଇବେ?
- housing · en · How can I apply for Odisha Antyodaya Gruha Yojana?
- housing · hi · ओडिशा अंत्योदय गृह योजना के लिए आवेदन कैसे करूँ?
- housing · hinglish · Odisha Antyodaya Gruha Yojana mein apply kaise karu?
- housing · or · ଓଡ଼ିଶା ଅନ୍ତ୍ୟୋଦୟ ଗୃହ ଯୋଜନା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- housing · en · How can I apply for Odisha Nirman Shramik Pucca Ghar?
- housing · hi · ओडिशा निर्माण श्रमिक पक्का घर के लिए आवेदन कैसे करूँ?
- housing · hinglish · Odisha Nirman Shramik Pucca Ghar mein apply kaise karu?
- housing · or · ଓଡ଼ିଶା ନିର୍ମାଣ ଶ୍ରମିକ ପକ୍କା ଘର ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- housing · en · Who can get help under Odisha Antyodaya Gruha Yojana?
- housing · hi · ओडिशा अंत्योदय गृह योजना का लाभ किसे मिलता है?
- housing · hinglish · Odisha Antyodaya Gruha Yojana ka fayda kise milta hai?
- housing · or · ଓଡ଼ିଶା ଅନ୍ତ୍ୟୋଦୟ ଗୃହ ଯୋଜନାର ସୁବିଧା କିଏ ପାଇବେ?
- housing · en · Who can get help under Odisha Nirman Shramik Pucca Ghar?
- housing · hi · ओडिशा निर्माण श्रमिक पक्का घर का लाभ किसे मिलता है?
- housing · hinglish · Odisha Nirman Shramik Pucca Ghar ka fayda kise milta hai?
- housing · or · ଓଡ଼ିଶା ନିର୍ମାଣ ଶ୍ରମିକ ପକ୍କା ଘରର ସୁବିଧା କିଏ ପାଇବେ?
- labour · en · How can I apply for Bonded labour rehabilitation?
- labour · hi · बंधुआ मज़दूर पुनर्वास के लिए आवेदन कैसे करूँ?
- labour · hinglish · Bonded labour rehabilitation mein apply kaise karu?
- labour · or · ବନ୍ଧୁଆ ଶ୍ରମିକ ପୁନର୍ବାସ ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- labour · en · Who can get help under Bonded labour rehabilitation?
- labour · hi · बंधुआ मज़दूर पुनर्वास का लाभ किसे मिलता है?
- labour · hinglish · Bonded labour rehabilitation ka fayda kise milta hai?
- labour · or · ବନ୍ଧୁଆ ଶ୍ରମିକ ପୁନର୍ବାସର ସୁବିଧା କିଏ ପାଇବେ?
- business · en · How can I apply for Odisha Mission Shakti Loan?
- business · hi · ओडिशा मिशन शक्ति ऋण के लिए आवेदन कैसे करूँ?
- business · hinglish · Odisha Mission Shakti Loan mein apply kaise karu?
- business · or · ଓଡ଼ିଶା ମିଶନ ଶକ୍ତି ଋଣ ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- business · en · Who can get help under Odisha Mission Shakti Loan?
- business · hi · ओडिशा मिशन शक्ति ऋण का लाभ किसे मिलता है?
- business · hinglish · Odisha Mission Shakti Loan ka fayda kise milta hai?
- business · or · ଓଡ଼ିଶା ମିଶନ ଶକ୍ତି ଋଣର ସୁବିଧା କିଏ ପାଇବେ?
- public_safety_justice · en · How can I apply for Tele-Law legal advice?
- public_safety_justice · hi · टेली लॉ कानूनी सलाह के लिए आवेदन कैसे करूँ?
- public_safety_justice · hinglish · Tele-Law legal advice mein apply kaise karu?
- public_safety_justice · or · ଟେଲି ଲ ଆଇନ ପରାମର୍ଶ ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- public_safety_justice · en · How can I apply for Nyaya Bandhu pro bono legal services?
- public_safety_justice · hi · न्याय बंधु निःशुल्क विधिक सेवा के लिए आवेदन कैसे करूँ?
- public_safety_justice · hinglish · Nyaya Bandhu pro bono legal services mein apply kaise karu?
- public_safety_justice · or · ନ୍ୟାୟ ବନ୍ଧୁ ମାଗଣା ଆଇନ ସେବା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- public_safety_justice · en · How can I apply for Odisha State Legal Services assistance?
- public_safety_justice · hi · ओडिशा राज्य विधिक सेवा सहायता के लिए आवेदन कैसे करूँ?
- public_safety_justice · hinglish · Odisha State Legal Services assistance mein apply kaise karu?
- public_safety_justice · or · ଓଡ଼ିଶା ରାଜ୍ୟ ଆଇନ ସେବା ସହାୟତା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- public_safety_justice · en · Who can get help under Tele-Law legal advice?
- public_safety_justice · hi · टेली लॉ कानूनी सलाह का लाभ किसे मिलता है?
- public_safety_justice · hinglish · Tele-Law legal advice ka fayda kise milta hai?
- public_safety_justice · or · ଟେଲି ଲ ଆଇନ ପରାମର୍ଶର ସୁବିଧା କିଏ ପାଇବେ?
- public_safety_justice · en · Who can get help under Nyaya Bandhu pro bono legal services?
- public_safety_justice · hi · न्याय बंधु निःशुल्क विधिक सेवा का लाभ किसे मिलता है?
- public_safety_justice · hinglish · Nyaya Bandhu pro bono legal services ka fayda kise milta hai?
- public_safety_justice · or · ନ୍ୟାୟ ବନ୍ଧୁ ମାଗଣା ଆଇନ ସେବାର ସୁବିଧା କିଏ ପାଇବେ?
- public_safety_justice · en · Who can get help under Odisha State Legal Services assistance?
- public_safety_justice · hi · ओडिशा राज्य विधिक सेवा सहायता का लाभ किसे मिलता है?
- public_safety_justice · hinglish · Odisha State Legal Services assistance ka fayda kise milta hai?
- public_safety_justice · or · ଓଡ଼ିଶା ରାଜ୍ୟ ଆଇନ ସେବା ସହାୟତାର ସୁବିଧା କିଏ ପାଇବେ?
- transport · en · How can I apply for Delhi DTC bus pass?
- transport · hi · दिल्ली डीटीसी बस पास के लिए आवेदन कैसे करूँ?
- transport · hinglish · Delhi DTC bus pass mein apply kaise karu?
- transport · or · ଦିଲ୍ଲୀ ଡିଟିସି ବସ୍ ପାସ୍ ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- transport · en · Who can get help under Delhi DTC bus pass?
- transport · hi · दिल्ली डीटीसी बस पास का लाभ किसे मिलता है?
- transport · hinglish · Delhi DTC bus pass ka fayda kise milta hai?
- transport · or · ଦିଲ୍ଲୀ ଡିଟିସି ବସ୍ ପାସ୍ର ସୁବିଧା କିଏ ପାଇବେ?
- science_it · en · How can I apply for National Academic Depository?
- science_it · hi · राष्ट्रीय शैक्षणिक डिपॉजिटरी के लिए आवेदन कैसे करूँ?
- science_it · hinglish · National Academic Depository mein apply kaise karu?
- science_it · or · ଜାତୀୟ ଶିକ୍ଷାଗତ ଦଲିଲ ଭଣ୍ଡାର ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- science_it · en · Who can get help under National Academic Depository?
- science_it · hi · राष्ट्रीय शैक्षणिक डिपॉजिटरी का लाभ किसे मिलता है?
- science_it · hinglish · National Academic Depository ka fayda kise milta hai?
- science_it · or · ଜାତୀୟ ଶିକ୍ଷାଗତ ଦଲିଲ ଭଣ୍ଡାରର ସୁବିଧା କିଏ ପାଇବେ?
- tourism · en · How can I apply for Madhya Pradesh Mukhyamantri Tirth Darshan?
- tourism · hi · मध्य प्रदेश मुख्यमंत्री तीर्थ दर्शन के लिए आवेदन कैसे करूँ?
- tourism · hinglish · Madhya Pradesh Mukhyamantri Tirth Darshan mein apply kaise karu?
- tourism · or · ମଧ୍ୟପ୍ରଦେଶ ମୁଖ୍ୟମନ୍ତ୍ରୀ ତୀର୍ଥ ଦର୍ଶନ ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- tourism · en · Who can get help under Madhya Pradesh Mukhyamantri Tirth Darshan?
- tourism · hi · मध्य प्रदेश मुख्यमंत्री तीर्थ दर्शन का लाभ किसे मिलता है?
- tourism · hinglish · Madhya Pradesh Mukhyamantri Tirth Darshan ka fayda kise milta hai?
- tourism · or · ମଧ୍ୟପ୍ରଦେଶ ମୁଖ୍ୟମନ୍ତ୍ରୀ ତୀର୍ଥ ଦର୍ଶନର ସୁବିଧା କିଏ ପାଇବେ?
- tourism · en · Which papers are needed for Madhya Pradesh Mukhyamantri Tirth Darshan?
- tourism · hi · मध्य प्रदेश मुख्यमंत्री तीर्थ दर्शन के लिए कौन से कागज़ चाहिए?
- tourism · hinglish · Madhya Pradesh Mukhyamantri Tirth Darshan ke liye kya kagaz lagenge?
- tourism · or · ମଧ୍ୟପ୍ରଦେଶ ମୁଖ୍ୟମନ୍ତ୍ରୀ ତୀର୍ଥ ଦର୍ଶନ ପାଇଁ କେଉଁ କାଗଜ ଦରକାର?
