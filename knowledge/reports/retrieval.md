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
| business | en | — | 8/8 |
| business | hi | — | 8/8 |
| business | hinglish | — | 8/8 |
| business | or | — | 8/8 |
| disability | en | 16/26 | 16/26 |
| disability | hi | 7/26 | 6/26 |
| disability | hinglish | 16/26 | 16/26 |
| disability | or | 18/26 | 16/26 |
| education | en | — | 6/6 |
| education | hi | — | 6/6 |
| education | hinglish | — | 6/6 |
| education | or | — | 5/6 |
| food_security | en | — | 9/9 |
| food_security | hi | — | 9/9 |
| food_security | hinglish | — | 9/9 |
| food_security | or | — | 8/9 |
| health | en | — | 14/14 |
| health | hi | — | 14/14 |
| health | hinglish | — | 14/14 |
| health | or | — | 14/14 |
| housing | en | — | 7/7 |
| housing | hi | — | 7/7 |
| housing | hinglish | — | 7/7 |
| housing | or | — | 7/7 |
| labour | en | — | 12/12 |
| labour | hi | — | 12/12 |
| labour | hinglish | — | 12/12 |
| labour | or | — | 12/12 |
| skills_employment | en | — | 10/10 |
| skills_employment | hi | — | 10/10 |
| skills_employment | hinglish | — | 10/10 |
| skills_employment | or | — | 10/10 |
| social_welfare | en | — | 12/16 |
| social_welfare | hi | — | 12/16 |
| social_welfare | hinglish | — | 12/16 |
| social_welfare | or | — | 12/16 |
| utility_sanitation | en | — | 9/11 |
| utility_sanitation | hi | — | 9/11 |
| utility_sanitation | hinglish | — | 9/11 |
| utility_sanitation | or | — | 9/11 |
| women_child | en | — | 10/10 |
| women_child | hi | — | 10/10 |
| women_child | hinglish | — | 10/10 |
| women_child | or | — | 10/10 |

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
- or · ଓଡ଼ିଶା ରାଜ୍ୟ ଛାତ୍ରବୃତ୍ତି ପୋର୍ଟାଲ୍ର ସୁବିଧା କିଏ ପାଇବେ?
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
- social_welfare · en · How can I apply for SMILE social inclusion scheme?
- social_welfare · hi · स्माइल सामाजिक समावेशन योजना के लिए आवेदन कैसे करूँ?
- social_welfare · hinglish · SMILE social inclusion scheme mein apply kaise karu?
- social_welfare · or · ସ୍ମାଇଲ୍ ସାମାଜିକ ଅନ୍ତର୍ଭୁକ୍ତି ଯୋଜନା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- social_welfare · en · How can I apply for Bihar Mukhyamantri Vridhjan Pension?
- social_welfare · hi · बिहार मुख्यमंत्री वृद्धजन पेंशन के लिए आवेदन कैसे करूँ?
- social_welfare · hinglish · Bihar Mukhyamantri Vridhjan Pension mein apply kaise karu?
- social_welfare · or · ବିହାର ମୁଖ୍ୟମନ୍ତ୍ରୀ ବୃଦ୍ଧଜନ ଭତ୍ତା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- social_welfare · en · Who can get help under SMILE social inclusion scheme?
- social_welfare · hi · स्माइल सामाजिक समावेशन योजना का लाभ किसे मिलता है?
- social_welfare · hinglish · SMILE social inclusion scheme ka fayda kise milta hai?
- social_welfare · or · ସ୍ମାଇଲ୍ ସାମାଜିକ ଅନ୍ତର୍ଭୁକ୍ତି ଯୋଜନାର ସୁବିଧା କିଏ ପାଇବେ?
- social_welfare · en · Who can get help under Bihar Mukhyamantri Vridhjan Pension?
- social_welfare · hi · बिहार मुख्यमंत्री वृद्धजन पेंशन का लाभ किसे मिलता है?
- social_welfare · hinglish · Bihar Mukhyamantri Vridhjan Pension ka fayda kise milta hai?
- social_welfare · or · ବିହାର ମୁଖ୍ୟମନ୍ତ୍ରୀ ବୃଦ୍ଧଜନ ଭତ୍ତାର ସୁବିଧା କିଏ ପାଇବେ?
- health · en · How can I apply for Odisha Gopabandhu Jan Arogya Yojana?
- health · hi · ओडिशा गोपबंधु जन आरोग्य योजना के लिए आवेदन कैसे करूँ?
- health · hinglish · Gopabandhu Jan Arogya BSKY card mein apply kaise karu?
- health · or · ଓଡ଼ିଶା ଗୋପବନ୍ଧୁ ଜନ ଆରୋଗ୍ୟ ଯୋଜନା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- health · en · Who can get help under Odisha Gopabandhu Jan Arogya Yojana?
- health · hi · ओडिशा गोपबंधु जन आरोग्य योजना का लाभ किसे मिलता है?
- health · hinglish · Gopabandhu Jan Arogya BSKY card ka fayda kise milta hai?
- health · or · ଓଡ଼ିଶା ଗୋପବନ୍ଧୁ ଜନ ଆରୋଗ୍ୟ ଯୋଜନାର ସୁବିଧା କିଏ ପାଇବେ?
- food_security · en · How can I apply for Odisha State Food Security Scheme?
- food_security · hi · ओडिशा राज्य खाद्य सुरक्षा योजना के लिए आवेदन कैसे करूँ?
- food_security · hinglish · Odisha State Food Security Scheme mein apply kaise karu?
- food_security · or · ଓଡ଼ିଶା ରାଜ୍ୟ ଖାଦ୍ୟ ସୁରକ୍ଷା ଯୋଜନା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- food_security · en · Who can get help under Odisha State Food Security Scheme?
- food_security · hi · ओडिशा राज्य खाद्य सुरक्षा योजना का लाभ किसे मिलता है?
- food_security · hinglish · Odisha State Food Security Scheme ka fayda kise milta hai?
- food_security · or · ଓଡ଼ିଶା ରାଜ୍ୟ ଖାଦ୍ୟ ସୁରକ୍ଷା ଯୋଜନାର ସୁବିଧା କିଏ ପାଇବେ?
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
- women_child · en · How can I apply for Mission Shakti women's support?
- women_child · hi · मिशन शक्ति महिला सहायता के लिए आवेदन कैसे करूँ?
- women_child · hinglish · Mission Shakti women's support mein apply kaise karu?
- women_child · or · ମିଶନ ଶକ୍ତି ମହିଳା ସହାୟତା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- women_child · en · How can I apply for One Stop Centre for women?
- women_child · hi · महिलाओं का वन स्टॉप सेंटर के लिए आवेदन कैसे करूँ?
- women_child · hinglish · One Stop Centre for women mein apply kaise karu?
- women_child · or · ମହିଳାଙ୍କ ୱାନ୍ ଷ୍ଟପ୍ ସେଣ୍ଟର ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- women_child · en · How can I apply for Odisha Subhadra Yojana?
- women_child · hi · ओडिशा सुभद्रा योजना के लिए आवेदन कैसे करूँ?
- women_child · hinglish · Odisha Subhadra yojana mein apply kaise karu?
- women_child · or · ଓଡ଼ିଶା ସୁଭଦ୍ରା ଯୋଜନା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- women_child · en · Who can get help under Mission Shakti women's support?
- women_child · hi · मिशन शक्ति महिला सहायता का लाभ किसे मिलता है?
- women_child · hinglish · Mission Shakti women's support ka fayda kise milta hai?
- women_child · or · ମିଶନ ଶକ୍ତି ମହିଳା ସହାୟତାର ସୁବିଧା କିଏ ପାଇବେ?
- women_child · en · Who can get help under One Stop Centre for women?
- women_child · hi · महिलाओं का वन स्टॉप सेंटर का लाभ किसे मिलता है?
- women_child · hinglish · One Stop Centre for women ka fayda kise milta hai?
- women_child · or · ମହିଳାଙ୍କ ୱାନ୍ ଷ୍ଟପ୍ ସେଣ୍ଟରର ସୁବିଧା କିଏ ପାଇବେ?
- women_child · en · Who can get help under Odisha Subhadra Yojana?
- women_child · hi · ओडिशा सुभद्रा योजना का लाभ किसे मिलता है?
- women_child · hinglish · Odisha Subhadra yojana ka fayda kise milta hai?
- women_child · or · ଓଡ଼ିଶା ସୁଭଦ୍ରା ଯୋଜନାର ସୁବିଧା କିଏ ପାଇବେ?
- education · en · How can I apply for PM YASASVI scholarships?
- education · hi · पीएम यशस्वी छात्रवृत्ति के लिए आवेदन कैसे करूँ?
- education · hinglish · PM YASASVI scholarships mein apply kaise karu?
- education · or · ପିଏମ ଯଶସ୍ୱୀ ଛାତ୍ରବୃତ୍ତି ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- education · en · How can I apply for SC Pre-Matric Scholarship?
- education · hi · अनुसूचित जाति प्री मैट्रिक छात्रवृत्ति के लिए आवेदन कैसे करूँ?
- education · hinglish · SC Pre-Matric Scholarship mein apply kaise karu?
- education · or · ଅନୁସୂଚିତ ଜାତି ପ୍ରାକ୍-ମାଟ୍ରିକ ଛାତ୍ରବୃତ୍ତି ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- education · en · How can I apply for SC Post-Matric Scholarship?
- education · hi · अनुसूचित जाति पोस्ट मैट्रिक छात्रवृत्ति के लिए आवेदन कैसे करूँ?
- education · hinglish · SC Post-Matric Scholarship mein apply kaise karu?
- education · or · ଅନୁସୂଚିତ ଜାତି ପୋଷ୍ଟ-ମାଟ୍ରିକ ଛାତ୍ରବୃତ୍ତି ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- education · en · How can I apply for PM-USP College Scholarship?
- education · hi · पीएम-यूएसपी कॉलेज छात्रवृत्ति के लिए आवेदन कैसे करूँ?
- education · hinglish · PM-USP College Scholarship mein apply kaise karu?
- education · or · ପିଏମ-ୟୁଏସପି କଲେଜ ଛାତ୍ରବୃତ୍ତି ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- education · en · How can I apply for National Means-cum-Merit Scholarship?
- education · hi · राष्ट्रीय साधन सह मेधा छात्रवृत्ति के लिए आवेदन कैसे करूँ?
- education · hinglish · National Means-cum-Merit Scholarship mein apply kaise karu?
- education · or · ଜାତୀୟ ଆର୍ଥିକ ସ୍ଥିତି ଓ ମେଧା ଛାତ୍ରବୃତ୍ତି ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- education · en · How can I apply for Odisha laptop assistance for students?
- education · hi · ओडिशा छात्र लैपटॉप सहायता के लिए आवेदन कैसे करूँ?
- education · hinglish · Odisha laptop assistance for students mein apply kaise karu?
- education · or · ଓଡ଼ିଶା ଛାତ୍ରଛାତ୍ରୀ ଲାପଟପ୍ ସହାୟତା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- education · en · Who can get help under PM YASASVI scholarships?
- education · hi · पीएम यशस्वी छात्रवृत्ति का लाभ किसे मिलता है?
- education · hinglish · PM YASASVI scholarships ka fayda kise milta hai?
- education · or · ପିଏମ ଯଶସ୍ୱୀ ଛାତ୍ରବୃତ୍ତିର ସୁବିଧା କିଏ ପାଇବେ?
- education · en · Who can get help under SC Pre-Matric Scholarship?
- education · hi · अनुसूचित जाति प्री मैट्रिक छात्रवृत्ति का लाभ किसे मिलता है?
- education · hinglish · SC Pre-Matric Scholarship ka fayda kise milta hai?
- education · or · ଅନୁସୂଚିତ ଜାତି ପ୍ରାକ୍-ମାଟ୍ରିକ ଛାତ୍ରବୃତ୍ତିର ସୁବିଧା କିଏ ପାଇବେ?
- education · en · Who can get help under SC Post-Matric Scholarship?
- education · hi · अनुसूचित जाति पोस्ट मैट्रिक छात्रवृत्ति का लाभ किसे मिलता है?
- education · hinglish · SC Post-Matric Scholarship ka fayda kise milta hai?
- education · or · ଅନୁସୂଚିତ ଜାତି ପୋଷ୍ଟ-ମାଟ୍ରିକ ଛାତ୍ରବୃତ୍ତିର ସୁବିଧା କିଏ ପାଇବେ?
- education · en · Who can get help under PM-USP College Scholarship?
- education · hi · पीएम-यूएसपी कॉलेज छात्रवृत्ति का लाभ किसे मिलता है?
- education · hinglish · PM-USP College Scholarship ka fayda kise milta hai?
- education · or · ପିଏମ-ୟୁଏସପି କଲେଜ ଛାତ୍ରବୃତ୍ତିର ସୁବିଧା କିଏ ପାଇବେ?
- education · en · Who can get help under National Means-cum-Merit Scholarship?
- education · hi · राष्ट्रीय साधन सह मेधा छात्रवृत्ति का लाभ किसे मिलता है?
- education · hinglish · National Means-cum-Merit Scholarship ka fayda kise milta hai?
- education · or · ଜାତୀୟ ଆର୍ଥିକ ସ୍ଥିତି ଓ ମେଧା ଛାତ୍ରବୃତ୍ତିର ସୁବିଧା କିଏ ପାଇବେ?
- education · en · Who can get help under Odisha laptop assistance for students?
- education · hi · ओडिशा छात्र लैपटॉप सहायता का लाभ किसे मिलता है?
- education · hinglish · Odisha laptop assistance for students ka fayda kise milta hai?
- education · or · ଓଡ଼ିଶା ଛାତ୍ରଛାତ୍ରୀ ଲାପଟପ୍ ସହାୟତାର ସୁବିଧା କିଏ ପାଇବେ?
- skills_employment · en · How can I apply for National Apprenticeship Promotion Scheme?
- skills_employment · hi · राष्ट्रीय प्रशिक्षुता प्रोत्साहन योजना के लिए आवेदन कैसे करूँ?
- skills_employment · hinglish · National Apprenticeship Promotion Scheme mein apply kaise karu?
- skills_employment · or · ଜାତୀୟ ଶିକ୍ଷାନବିଶ ପ୍ରୋତ୍ସାହନ ଯୋଜନା ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- skills_employment · en · Who can get help under National Apprenticeship Promotion Scheme?
- skills_employment · hi · राष्ट्रीय प्रशिक्षुता प्रोत्साहन योजना का लाभ किसे मिलता है?
- skills_employment · hinglish · National Apprenticeship Promotion Scheme ka fayda kise milta hai?
- skills_employment · or · ଜାତୀୟ ଶିକ୍ଷାନବିଶ ପ୍ରୋତ୍ସାହନ ଯୋଜନାର ସୁବିଧା କିଏ ପାଇବେ?
- business · en · How can I apply for Prime Minister Employment Generation Programme?
- business · hi · प्रधानमंत्री रोजगार सृजन कार्यक्रम के लिए आवेदन कैसे करूँ?
- business · hinglish · Prime Minister Employment Generation Programme mein apply kaise karu?
- business · or · ପ୍ରଧାନମନ୍ତ୍ରୀ ରୋଜଗାର ସୃଷ୍ଟି କାର୍ଯ୍ୟକ୍ରମ ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- business · en · How can I apply for Odisha Mission Shakti Loan?
- business · hi · ओडिशा मिशन शक्ति ऋण के लिए आवेदन कैसे करूँ?
- business · hinglish · Odisha Mission Shakti Loan mein apply kaise karu?
- business · or · ଓଡ଼ିଶା ମିଶନ ଶକ୍ତି ଋଣ ପାଇଁ କେମିତି ଆବେଦନ କରିବି?
- business · en · Who can get help under Prime Minister Employment Generation Programme?
- business · hi · प्रधानमंत्री रोजगार सृजन कार्यक्रम का लाभ किसे मिलता है?
- business · hinglish · Prime Minister Employment Generation Programme ka fayda kise milta hai?
- business · or · ପ୍ରଧାନମନ୍ତ୍ରୀ ରୋଜଗାର ସୃଷ୍ଟି କାର୍ଯ୍ୟକ୍ରମର ସୁବିଧା କିଏ ପାଇବେ?
- business · en · Who can get help under Odisha Mission Shakti Loan?
- business · hi · ओडिशा मिशन शक्ति ऋण का लाभ किसे मिलता है?
- business · hinglish · Odisha Mission Shakti Loan ka fayda kise milta hai?
- business · or · ଓଡ଼ିଶା ମିଶନ ଶକ୍ତି ଋଣର ସୁବିଧା କିଏ ପାଇବେ?
