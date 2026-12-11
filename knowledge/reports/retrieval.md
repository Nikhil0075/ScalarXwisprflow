# Retrieval smoke test

A local lexical baseline scored the five highest-ranked chunks after glossary expansion.
Scores measure whether a cited source appears in the top five. They do not measure answer accuracy.

| Domain | Language | Before (source hits / answerable) | After (source hits / answerable) |
| --- | --- | ---: | ---: |
| agriculture | en | — | 20/32 |
| agriculture | hi | — | 12/32 |
| agriculture | hinglish | — | 17/32 |
| agriculture | or | — | 14/32 |
| banking_insurance | en | — | 9/9 |
| banking_insurance | hi | — | 7/9 |
| banking_insurance | hinglish | — | 9/9 |
| banking_insurance | or | — | 9/9 |
| business | en | — | 9/9 |
| business | hi | — | 8/9 |
| business | hinglish | — | 9/9 |
| business | or | — | 8/9 |
| disability | en | 16/26 | 16/26 |
| disability | hi | 7/26 | 6/26 |
| disability | hinglish | 16/26 | 16/26 |
| disability | or | 18/26 | 16/26 |
| education | en | — | 9/9 |
| education | hi | — | 9/9 |
| education | hinglish | — | 9/9 |
| education | or | — | 9/9 |
| food_security | en | — | 8/9 |
| food_security | hi | — | 5/9 |
| food_security | hinglish | — | 9/9 |
| food_security | or | — | 8/9 |
| health | en | — | 9/9 |
| health | hi | — | 9/9 |
| health | hinglish | — | 9/9 |
| health | or | — | 9/9 |
| housing | en | — | 9/9 |
| housing | hi | — | 5/9 |
| housing | hinglish | — | 8/8 |
| housing | or | — | 5/8 |
| labour | en | — | 9/9 |
| labour | hi | — | 3/9 |
| labour | hinglish | — | 8/9 |
| labour | or | — | 7/9 |
| public_safety_justice | en | — | 9/9 |
| public_safety_justice | hi | — | 9/9 |
| public_safety_justice | hinglish | — | 9/9 |
| public_safety_justice | or | — | 8/9 |
| science_it | en | — | 9/9 |
| science_it | hi | — | 9/9 |
| science_it | hinglish | — | 8/9 |
| science_it | or | — | 8/9 |
| skills_employment | en | — | 9/9 |
| skills_employment | hi | — | 7/9 |
| skills_employment | hinglish | — | 9/9 |
| skills_employment | or | — | 8/9 |
| social_welfare | en | — | 9/9 |
| social_welfare | hi | — | 8/9 |
| social_welfare | hinglish | — | 8/8 |
| social_welfare | or | — | 8/9 |
| sports_culture | en | — | 9/9 |
| sports_culture | hi | — | 9/9 |
| sports_culture | hinglish | — | 9/9 |
| sports_culture | or | — | 9/9 |
| tourism | en | — | 8/8 |
| tourism | hi | — | 8/8 |
| tourism | hinglish | — | 8/8 |
| tourism | or | — | 9/9 |
| transport | en | — | 8/8 |
| transport | hi | — | 8/8 |
| transport | hinglish | — | 9/9 |
| transport | or | — | 9/9 |
| utility_sanitation | en | — | 8/9 |
| utility_sanitation | hi | — | 7/9 |
| utility_sanitation | hinglish | — | 9/9 |
| utility_sanitation | or | — | 7/9 |
| women_child | en | — | 9/9 |
| women_child | hi | — | 7/9 |
| women_child | hinglish | — | 8/9 |
| women_child | or | — | 8/9 |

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
- hi · जिसकी कमाई से घर चलता था, उनका देहांत हो गया। परिवार लाभ योजना में किसे मदद मिलती है?
- or · ମଧୁ ବାବୁ ଭତ୍ତା ପାଇଁ ବୟସ ପ୍ରମାଣ କେଉଁଟା ଦେବି?
- en · We have no steady income and my father is elderly. What’s the Antyodaya category meant for?
- hi · मुफ्त अनाज वाली गरीब कल्याण योजना क्या एनएफएसए कार्ड वालों के लिए है?
- hi · अंत्योदय राशन की श्रेणी बदलवाने के लिए किस दफ्तर में पूछना चाहिए?
- hi · दुकानदार कह रहा है अनाज उठा लिया है, हमें मिला नहीं। शिकायत का नंबर कहाँ है?
- hi · भुवनेश्वर के आहार केंद्र में पका भोजन लेने के लिए कोई कार्ड दिखाना पड़ता है क्या?
- or · ଦୋକାନୀ ଚାଉଳ ଦେଲେନି, ରାସନ ଅଭିଯୋଗ ପାଇଁ କାହାକୁ ଫୋନ କରିବି?
- hi · शहर में किराये पर रहते हैं और परिवार के पास पक्का मकान नहीं है। शहरी आवास योजना में पात्र हो सकते हैं?
- hi · पीएम जनमन का मकान सभी अनुसूचित जनजातियों को मिलता है या चिन्हित जनजातीय समूहों को?
- hi · अपनी जमीन पर मकान बनाना है। पीएम आवास शहरी में जमीन का कागज़ किस घटक में चाहिए?
- hi · पीएम आवास शहरी का आवेदन करने के लिए सरकारी पोर्टल कौन-सा है?
- or · ସହରରେ ଭଡ଼ା ଘରେ ରହୁଛୁ ଆଉ ପକ୍କା ଘର ନାହିଁ। ପିଏମ୍ ଆବାସ ସହରୀ ପାଇଁ ଯୋଗ୍ୟ କି?
- or · ନିଜ ଜମିରେ ଘର କରିବାକୁ ପିଏମ୍ ଆବାସ ସହରୀରେ ଜମି କାଗଜ ଦରକାର କି?
- or · ସହରୀ ଆବାସର ଫର୍ମ ଦେଇଛି। ପିଏମ୍ ଆବାସ ପୋର୍ଟାଲରେ ତା ସ୍ଥିତି ଦେଖିପାରିବି କି?
- hi · मैं घरों में काम करती हूँ। ई-श्रम कार्ड असंगठित कामगारों के लिए है क्या?
- hi · निर्माण मज़दूर बोर्ड में नाम लिखाने के लिए साल भर में कितने दिन काम किया होना चाहिए?
- hi · ई-श्रम पंजीकरण में आधार देना है। फ़ोन आधार से जुड़ा न हो तो कहाँ जाऊँ?
- hi · मानधन के लिए बैंक की कौन-सी जानकारी लेकर सेवा केंद्र जाना चाहिए?
- hi · ओडिशा में पंजीकृत निर्माण मज़दूर की मृत्यु के बाद परिवार दावा कहाँ जमा करे?
- hi · ई-श्रम पोर्टल बार-बार लॉगिन पर अटक रहा है। मदद का नंबर कौन-सा है?
- hinglish · construction site pe contractor badal gaya tha, BOCW registration ke liye 90 din ka kaam kaise count karte hain?
- or · ଆଧାରରେ ମୋବାଇଲ ନମ୍ବର ଯୋଡ଼ା ନାହିଁ। ଇ-ଶ୍ରମ ପାଇଁ କେଉଁ କେନ୍ଦ୍ରକୁ ଯିବି?
- or · ଇ-ଶ୍ରମ ପୋର୍ଟାଲରେ ଲଗଇନ ହେଉନି। କେଉଁ ହେଲ୍ପଡେସ୍କ ସହ କଥା ହେବି?
- hi · पहली बार खाता खोल रहा हूँ। जन धन खाते में न्यूनतम पैसे रखना अनिवार्य है?
- hi · नया अटल पेंशन खाता खोलने के लिए उम्र और आयकर की शर्त क्या है?
- hi · मिशन शक्ति सिर्फ आश्रय गृह चलाती है या काम करने वाली महिलाओं के लिए भी सेवाएँ हैं?
- hi · संकट में किसी बच्चे के लिए मिशन वात्सल्य की चाइल्ड हेल्पलाइन कहाँ मिलेगी?
- hinglish · mera toddler anganwadi nahi gaya tha, Poshan 2 me chhote bachche ka nutrition cover hai?
- or · ପିଲାର ପୋଷଣ ପାଇଁ ସକ୍ଷମ ଅଙ୍ଗନବାଡ଼ିରେ କାହାକୁ ପଚାରିବି?
- hi · गाँव में मजदूरी चाहिए। नई विकसित भारत रोजगार गारंटी में किस परिवार को काम माँगने का अधिकार है?
- hi · मैं ग्रामीण परिवार से हूँ। दीनदयाल ग्रामीण कौशल्य योजना की उम्र की शर्त क्या है?
- or · କୋରାପୁଟରେ କାମ ମାଗିବାକୁ ପଞ୍ଚାୟତରେ ଦରଖାସ୍ତ ଦେବି କି?
- hi · विश्वकर्मा के लिए आधार के अलावा राशन कार्ड या परिवार का विवरण भी चाहिए?
- or · ସ୍ୱନିଧିର ଆବେଦନ ଅନଲାଇନରେ ନ ପାରିଲେ ପୌର କାର୍ଯ୍ୟାଳୟକୁ ଯିବି କି?
- en · Where can a Ujjwala consumer in Madhya Pradesh find the state’s separate refill subsidy conditions?
- hi · गाँव के घर में शौचालय नहीं है। स्वच्छ भारत ग्रामीण में पात्रता किसे मिलती है?
- hi · ग्रामीण शौचालय की सहायता के लिए आवेदन पंचायत में दूँ या अलग पोर्टल है?
- or · ଗାଁର ଛୋଟ ପଡ଼ାର ଘରକୁ ମଧ୍ୟ ଜଳ ଜୀବନ ମିଶନରେ ନଳ ଆସିବ କି?
- or · ହର ଘର ଜଳ ନଳରେ ପାଣି ଆସୁନି। କେଉଁଠି ଅଭିଯୋଗ କରିବି?
- or · ନାଲସାରେ ଦରଖାସ୍ତ ଦେଇଛି, ଉତ୍ତର ଆସିନି। ସରକାରୀ ହେଲ୍ପଲାଇନ କେଉଁଟା?
- hinglish · Odisha ke block me CSC location official tareeke se kaise check karu?
- or · ପିଏମଜିଦିଶା ତାଲିମର ପ୍ରମାଣପତ୍ର ମିଳିନି। ସରକାରୀ ରେକର୍ଡଟା କେଉଁଠି ଦେଖିବି?

## Unanswerable in-scope queries

- disability · en · Where can I ask about my pension application?
- disability · hi · पेंशन के आवेदन के बारे में कहाँ पूछूँ?
- disability · hinglish · Pension ka application puchhne kahan jaun?
- disability · or · ପେନସନ ଆବେଦନ ବିଷୟରେ କେଉଁଠି ପଚାରିବି?
- social_welfare · hinglish · Bihar me vridhjan pension ke naye registration mein voter ID bhi verify karna padega?
- housing · hinglish · Odisha me antyodaya gruha yojana ke original eligibility rules kahan milenge?
- housing · or · ଓଡ଼ିଶାର ନିର୍ମାଣ ଶ୍ରମିକ ପକ୍କା ଘର ପାଇଁ ଶ୍ରମିକ କାର୍ଡ ଦରକାର କି?
- transport · en · Is there a DTC student bus concession in Delhi and where do I find its rules?
- transport · hi · दिल्ली में डीटीसी छात्र पास की शर्तें किस सरकारी साइट पर हैं?
- tourism · en · What age condition applies to MP’s Mukhyamantri Tirth Darshan?
- tourism · hi · मध्य प्रदेश मुख्यमंत्री तीर्थ दर्शन का आवेदन कहाँ मिलता है?
- tourism · hinglish · MP tirth darshan mein Sehore ke resident ka form kahan jama hota hai?
