/* Everything for situations.html in ONE file: first the content (SETS), then the logic below it.
   Content:
   - SETS: one entry per side tab (?set=home | school | surroundings)
       label     the tab / card title in English, Hindi, Gujarati
       folder    assets/videos/<folder>/N<ext> (question) and N.1<ext> (result)
       media     "video" (.mp4) or "image" (.jpeg) - what the slider shows for this set
       ext       file extension of those files
       endLink   optional { href, label {en,hi,gu} }: an arrow with that label appears next to the next
                 button on the LAST slide and opens href
       count     number of slides (situations) in that set
       situations[]  one entry per slide, in order; null = text not provided yet
         question / wrong / correct   each { en, hi, gu }
         wrong = the grey cloud (left), correct = the white cloud (right)
   Hindi and Gujarati were written by Claude from the English text - please have a native speaker check them. */

var SETS = {
  home: {
    label: { en: "AT HOME", hi: "घर पर", gu: "ઘરે" },
    folder: "home",
    media: "video",
    ext: ".mp4",
    count: 7,
    situations: [
      {
        question: {
          en: "Question : If you are watching TV and someone knocks at the door, what would you do ?",
          hi: "अगर आप टीवी देख रहे हैं और कोई दरवाज़ा खटखटाए तो आप क्या करेंगे ?",
          gu: "જો તમે ટી.વી. જોઈ રહ્યા હો અને કોઈ દરવાજો ખખડાવ, તો તમે શું કરશો ?",
        },
        wrong: {
          en: "I don't need to bother to open the door. Mom will do it.",
          hi: "मुझे दरवाज़ा खोलने की ज़हमत उठाने की ज़रूरत नहीं है। माँ खोल देंगी।",
          gu: "મારે દરવાજો ખોલવાની તસ્દી લેવાની જરૂર નથી. મમ્મી ખોલી દેશે.",
        },
        correct: {
          en: "Mom does so much work already. I will open the door.",
          hi: "माँ पहले ही इतना सारा काम करती हैं। मैं दरवाज़ा खोल दूँगा।",
          gu: "મમ્મી પહેલેથી જ ઘણું બધું કામ કરે છે. હું દરવાજો ખોલી દઈશ.",
        },
      },

      {
        question: {
          en: "Question : While Playing, your Sister asks you to share your toy with her. What would you do ?",
          hi: "खेलते समय आपकी बहन आपसे आपका खिलौना उसके साथ बाँटने के लिए कहती है, तो आप क्या करेंगे?",
          gu: "રમત રમતી વખતે તમારી બહેન તમને તમારું રમકડું તેની સાથે વહેંચવા કહે, તો તમે શું કરશો?",
        },
        wrong: {
          en: "This toy is mine. Why should I share it?",
          hi: "यह खिलौना मेरा है। मैं इसे क्यों बाँटूँ?",
          gu: "આ રમકડું તો મારું છે. હું તેને શા માટે વહેંચું?",
        },
        correct: {
          en: "All that is mine belongs to my Sister too. I’ll share it.",
          hi: "जो कुछ मेरा है, वह मेरी बहन का भी है। मैं उसे भी दे दूँगा।",
          gu: "જે કંઈ મારું છે, તે મારી બહેનનું પણ છે. હું તે તેની સાથે વહેંચીશ.",
        },
      },

      {
        question: {
          en: "Question : If you are watching TV and Dad (on phone - image) asks you to lower the volume, what \nwould you do ?",
          hi: "यदि आप टीवी देख रहे हैं और पिताजी (फ़ोन पर - छवि में) आपसे आवाज़ कम करने के लिए कहते हैं, तो आप क्या करेंगे ?",
          gu: "જો તમે ટી.વી. જોઈ રહ્યા હો અને કોઈ દરવાજો ખખડાવે, તો તમે શું કરશો?",
        },
        wrong: {
          en: "I won’t lower the volume, else I’ll miss this fun.",
          hi: "मैं आवाज़ कम नहीं करूँगा, वरना यह मज़ेदार भाग छूट जाएगा।",
          gu: "હું અવાજ ધીમો નહીં કરું, નહીં તો કાર્યક્રમનો આ મજેદાર ભાગ હું ચૂકી જઈશ.",
        },
        correct: {
          en: "I should listen to Dad and lower the TV volume.",
          hi: "मुझे पिताजी की बात मानकर टीवी की आवाज़ कम करनी चाहिए।",
          gu: "મારે પપ્પાની વાત માનીને ટી.વી.નો અવાજ ધીમો કરવો જોઈએ.",
        },
      },

      {
        question: {
          en: "Question : If you are sitting idle or playing a game on your mobile and your grandparents ask for a glass of water, what would you do?",
          hi: "यदि आप खाली बैठे हैं या मोबाइल पर गेम खेल रहे हैं और दादा-दादी एक गिलास पानी माँगें, तो आप क्या करेंगे?",
          gu: "જો તમે ખાલી બેઠા હો અથવા મોબાઇલ પર ગેમ રમી રહ્યા હો અને તમારા દાદા-દાદી એક ગ્લાસ પાણી માંગે, તો તમે શું કરશો?",
        },
        wrong: {
          en: "Everyone keeps ordering me around. Why should I obey them?",
          hi: "हर कोई मुझे बार-बार कुछ न कुछ करने का आदेश देता रहता है। मैं उनकी बात क्यों मानूँ?",
          gu: "દરેક જણ મને કંઈક ને કંઈક હુકમ કરે છે. હું શા માટે તેમની વાત માનું?",
        },
        correct: {
          en: "I should care for my grandparents as they care for me.",
          hi: "मुझे अपने दादा-दादी का ध्यान रखना चाहिए, जैसे वे मेरा ध्यान रखते हैं।",
          gu: "મારે દાદા-દાદીનું ધ્યાન રાખવું જોઈએ, જેમ તેઓ મારું ધ્યાન રાખે છે.",
        },
      },

      {
        question: {
          en: "Question : If your room is untidy and unorganised, what would you do ?",
          hi: "यदि आपका कमरा गन्दा और अस्त - व्यस्त है, तो आप क्या करेंगे ?",
          gu: "જો તમારો રૂમ ગંદો અને અસ્તવ્યસ્ત છે, તો તમે શું કરશો ?",
        },
        wrong: {
          en: "It is a mother’s job to keep everything clean.",
          hi: "सब कुछ साफ़-सुथरा रखना तो माँ का काम है।",
          gu: "બધું સ્વચ્છ રાખવાની ફરજ તો મમ્મીની છે.",
        },
        correct: {
          en: "I will be responsible and keep my room clean.",
          hi: "मैं जिम्मेदारी निभाकर अपने कमरे को साफ़ रखूँगा।",
          gu: "હું જવાબદારી નિભાવીને મારો રૂમ સાફ રાખીશ.",
        },
      },

      {
        question: {
          en: "Question : If you are studying and Mom asks to help her with dinner, what would you do ?",
          hi: "यदि आप पढ़ाई कर रहे हैं और आपकी माँ डिनर बनाने में आपसे मदद माँगती हैं, तो आप क्या करेंगे?",
          gu: "તમે ભણી રહ્યા છો અને મમ્મી રસોઈકામમાં તમારી મદદ માગે તો તમે શું કરશો ?",
        },
        wrong: {
          en: "I am studying, so I don’t need to do anything else.",
          hi: "मैं पढ़ाई कर रहा हूँ, इसलिए मुझे और कुछ करने की ज़रूरत नहीं है।",
          gu: "હું ભણું છું, એટલે મારે બીજું કંઈ કરવાની જરૂર નથી.",
        },
        correct: {
          en: "I should help my mom first and then continue studying.",
          hi: "मुझे पहले अपनी माँ की मदद करनी चाहिए और फिर पढ़ाई जारी रखनी चाहिए।",
          gu: "મારે પહેલાં મમ્મીની મદદ કરવી જોઈએ અને પછી ભણવાનું ચાલુ રાખવું જોઈએ.",
        },
      },

      {
        question: {
          en: "Question : If your brother / sister is unwell and resting but you are bored, should you watch TV or use mobile loudly ?",
          hi: "यदि आपके भाई या बहन बीमार हैं और आराम कर रहे हैं, लेकिन आप बोर हो रहे हैं, तो क्या आपको तेज़ आवाज़ में टीवी देखना या मोबाइल चलाना चाहिए?",
          gu: "જો તમારા ભાઈ કે બહેન માંદા હોય અને આરામ કરી રહ્યા હોય, પરંતુ તમને કંટાળો આવતો હોય, તો શું તમારે ટી.વી. જોવું કે મોબાઈલ મોટા અવાજે વાપરવો જોઈએ?",
        },
        wrong: {
          en: "I’m bored and want to watch TV. I don’t care.",
          hi: "मैं ऊब गया हूँ और टीवी देखना चाहता हूँ। मुझे किसी की परवाह नहीं है।",
          gu: "હું કંટાળી ગયો છું અને ટી.વી. જોવા માગું છું. મને કોઈની પરવા નથી.",
        },
        correct: {
          en: "I should take care of my sister and should not disturb her.",
          hi: "मुझे अपनी बहन का ध्यान रखना चाहिए और उसे परेशान नहीं करना चाहिए.",
          gu: "મારે મારી બહેનનું ધ્યાન રાખવું જોઈએ અને તેને પરેશાન ન કરવી જોઈએ.",
        },
      },
    ],
  },
  school: {
    label: { en: "AT SCHOOL", hi: "स्कूल में", gu: "શાળામાં" },
    folder: "school",
    media: "video",
    ext: ".mp4",
    count: 4,
    situations: [
      {
        question: {
          en: "Question : If your friend(in school - image) has some doubt and asks for help, what would you do ?",
          hi: "अगर आपके दोस्त (स्कूल में - चित्र) को कुछ समझ में नहीं आ रहा है और वह मदद माँगता है, तो आप क्या करेंगे?",
          gu: "જો તમારા મિત્ર (સ્કૂલમાં - ચિત્ર)ને કંઈક સમજવામાં મૂંઝવણ થાય અને તે તમારી મદદ માગે, તો તમે શું કરશો?",
        },
        wrong: {
          en: "He never helps me, so why should I help him?",
          hi: "वह कभी मेरी मदद नहीं करता, तो मैं उसकी मदद क्यों करूँ?",
          gu: "તે મને ક્યારેય મદદ કરતો નથી, તો હું તેની મદદ શા માટે કરું?",
        },
        correct: {
          en: "I should take some time out and help my friend.",
          hi: "मुझे कुछ समय निकालकर अपने दोस्त की मदद करनी चाहिए।",
          gu: "મારે થોડો સમય કાઢીને મારા મિત્રની મદદ કરવી જોઈએ.",
        },
      },

      {
        question: {
          en: "Question : If you see trash lying on the school floor, what would you do ?",
          hi: "यदि आपको स्कूल में फर्श पर कूड़ा पड़ा हुआ दिखे, तो आप क्या करेंगे?",
          gu: "જો તમને સ્કૂલના જમીન પર કચરો પડેલો દેખાય, તો તમે શું કરશો?",
        },
        wrong: {
          en: "It’s not my job to clean. Why should I waste my energy?",
          hi: "सफाई करना मेरा काम नहीं है। मैं अपनी ताकत क्यों बर्बाद करूँ?",
          gu: "સફાઈ કરવાનું કામ મારું નથી. હું મારી શક્તિ શા માટે વેડફું?",
        },
        correct: {
          en: "It’s my responsibility to keep my school clean and tidy.",
          hi: "अपने स्कूल को साफ़-सुथरा रखना मेरी ज़िम्मेदारी है।",
          gu: "પોતાની સ્કૂલને સ્વચ્છ અને વ્યવસ્થિત રાખવાની મારી જવાબદારી છે.",
        },
      },

      {
        question: {
          en: "Question : If your teacher is writing something on a blackboard, should you pay attention ?",
          hi: "यदि आपके शिक्षक ब्लैकबोर्ड पर कुछ लिख रहे हैं, तो क्या आपको ध्यान देना चाहिए?",
          gu: "જો તમારા શિક્ષક બ્લેકબોર્ડ પર કંઈક લખી રહ્યા હોય, તો શું તમારે ધ્યાન આપવું જોઈએ?",
        },
        wrong: {
          en: "I don’t like to study, why should I pay attention?",
          hi: "मुझे पढ़ना पसंद नहीं है, मैं क्यों ध्यान दूँ?",
          gu: "મને ભણવું ગમતું નથી, હું શા માટે ધ્યાન આપું?",
        },
        correct: {
          en: "I should respect my teachers for the knowledge they impart.",
          hi: "मुझे अपने शिक्षकों द्वारा दिए गए ज्ञान के लिए उनका सम्मान करना चाहिए।",
          gu: "શિક્ષકો દ્વારા મને જે જ્ઞાન મળે છે, તેના માટે મારે તેમનો આદર કરવો જોઈએ.",
        },
      },

      {
        question: {
          en: "Question : If your friend gives you his/her book to study, what would you do ?",
          hi: "यदि आपका मित्र आपको पढ़ने के लिए अपनी पुस्तक देता हें है, तो आप क्या करेंगे?",
          gu: "જો તમારો મિત્ર તમને ભણવા માટે તેની પુસ્તક આપે, તો તમે શું કરશો?",
        },
        wrong: {
          en: "It’s not mine. So I can use it carelessly.",
          hi: "यह मेरा नहीं है। इसलिए मैं इसे लापरवाही से इस्तेमाल कर सकता हूँ।",
          gu: "તે મારું નથી. તેથી હું તેનો બેદરકારીથી ઉપયોગ કરી શકું છું.",
        },
        correct: {
          en: "My friend trusts me, so I should use the book carefully.",
          hi: "मेरा दोस्त मुझ पर भरोसा करता है, इसलिए मुझे किताब का इस्तेमाल सावधानी से करना चाहिए।",
          gu: "મારો મિત્ર મારા પર વિશ્વાસ કરે છે, એટલે મારે તેના પુસ્તકનો ઉપયોગ સંભાળપૂર્વક કરવો જોઈએ.",
        },
      },
    ],
  },
  surroundings: {
    label: { en: "IN THE SURROUNDINGS", hi: "आसपास में", gu: "આજુબાજુમાં" },
    folder: "surrounding",
    media: "video",
    ext: ".mp4",
    count: 8,
    endLink: {
      href: "./pranam.html",
      label: { en: "Pranam", hi: "प्रणाम", gu: "પ્રણામ" },
    },
    situations: [
      {
        question: {
          en: "Question : After eating food in the park, should you throw the wrappers here & there ?",
          hi: "प्रश्न : पार्क में कुछ खाने के बाद क्या आपको उसके रैपर इधर-उधर फेंकने चाहिए?",
          gu: "પ્રશ્ન : પાર્કમાં નાસ્તો ખાધા પછી શું તમારે તેના રૅપર આડે-અવળે ફેંકવા જોઈએ?",
        },
        wrong: {
          en: "The sweepers will clean it, so I can throw this wrapper here.",
          hi: "सफाई कर्मचारी इसे साफ़ कर देंगे, इसलिए मैं यह रैपर यहीं फेंक देता हूँ।",
          gu: "સફાઈ કર્મચારીઓ તેને સાફ કરી દેશે, એટલે હું આ રૅપર અહીં જ ફેંકી દઉં છું.",
        },
        correct: {
          en: "I will throw the wrapper in the dustbin and keep my surroundings clean.",
          hi: "मैं रैपर को कूड़ेदान में फेंकूँगा और अपने परिवेश को साफ़ रखूँगा।",
          gu: "હું રૅપરને કચરાપેટીમાં નાખીશ અને મારી આસપાસની જગ્યા સ્વચ્છ રાખીશ.",
        },
      },

      {
        question: {
          en: "Question : If your friend encourages you to scribble on the seats of the train, what would you do ?",
          hi: "प्रश्न : यदि आपका दोस्त आपको ट्रेन की सीटों पर लिखने के लिए प्रोत्साहित करे, तो आप क्या करेंगे ?",
          gu: "પ્રશ્ન : જો તમારો મિત્ર તમને ટ્રેનની સીટ પર લખવા માટે પ્રોત્સાહિત કરે તો તમે શું કરશો ?",
        },
        wrong: {
          en: "This is fun! Let me write and spoil the seat.",
          hi: "यह तो मज़ेदार है! चलो, सीट पर लिखकर उसे खराब करते हैं।",
          gu: "આ તો મજાની વાત છે! ચાલો, સીટ પર લખીને તેને ખરાબ કરીએ.",
        },
        correct: {
          en: "I should respect public property and take care of it.",
          hi: "मुझे सार्वजनिक संपत्ति का सम्मान करना चाहिए और उसकी देखभाल करनी चाहिए।",
          gu: "મારે સાર્વજનિક સંપત્તિને માન આપવું જોઈએ અને તેની સંભાળ રાખવી જોઈએ.",
        },
      },

      {
        question: {
          en: "Question : If you’re shopping in a mall and you drop some items unknowingly, what would you do ?",
          hi: "प्रश्न : यदि आप किसी मॉल में खरीदारी कर रहे हैं और आपसे अनजाने में कुछ सामान गिर जाता है, तो आप क्या करेंगे ?",
          gu: "પ્રશ્ન : જો તમે કોઈ શોપિંગ મોલમાં ખરીદી કરી રહ્યા હો અને તમારાથી અજાણતાં કેટલીક વસ્તુઓ પડી જાય, તો તમે શું કરશો?",
        },
        wrong: {
          en: "It’s not my work to keep things in their place. The staff will do it.",
          hi: "चीज़ों को उनकी जगह पर रखना मेरा काम नहीं है। कर्मचारी करेंगे।",
          gu: "વસ્તુઓને તેમની જગ્યાએ રાખવાનું મારું કામ નથી. કર્મચારીઓ કરશે.",
        },
        correct: {
          en: "I must keep things in place if I drop them. It’s my moral duty.",
          hi: "मुझसे चीज़ें गिरी हैं, तो मुझे उन्हें उनके स्थान पर रखना चाहिए। यह मेरा नैतिक कर्तव्य है।",
          gu: "વસ્તુઓ જો મારાથી પડી હોય, તો મારે તેમને તેમની જગ્યાએ મૂકવી જોઈએ. એ મારી નૈતિક ફરજ છે.",
        },
      },

      {
        question: {
          en: "Question : If you’re eating out in a hotel, can you leave the food on the plate ?",
          hi: "प्रश्न : अगर आप किसी होटल में बाहर खाना खा रहे हैं, तो क्या आप थाली में खाना जूठा छोड़ देंगे ?",
          gu: "પ્રશ્ન : જો તમે હોટલમાં બહાર જમતા હો, તો શું તમે પ્લેટમાં ખોરાક એઠો મૂકી શકો?",
        },
        wrong: {
          en: "It’s okay if I waste food, I have paid for it.",
          hi: "अगर मैं खाना बर्बाद करता हूँ, तो कोई बात नहीं। मैंने इसके लिए पैसे दिए हैं।",
          gu: "હું જમવાનું બગાડું તેમાં કંઈ ખોટું નથી. મેં તેના માટે પૈસા આપ્યા છે.",
        },
        correct: {
          en: "I should value food and should not waste it ever.",
          hi: "मुझे भोजन को महत्त्व देना चाहिए और इसे कभी भी बर्बाद नहीं करना चाहिए।",
          gu: "મારે ખોરાકનું મૂલ્ય સમજવું જોઈએ અને તેને ક્યારેય વેડફવો ન જોઈએ.",
        },
      },

      {
        question: {
          en: "Question : If you are playing in the society and an elder needs your help, what would you do?",
          hi: "प्रश्न : अगर आप सोसाइटी में खेल रहे हैं और किसी बड़े को आपकी मदद की ज़रूरत है, तो आप क्या करेंगे?",
          gu: "પ્રશ્ન : જો તમે સોસાયટીમાં રમી રહ્યા હો અને કોઈ વડીલને તમારી મદદની જરૂર હોય, તો તમે શું કરશો?",
        },
        wrong: {
          en: "Elders keep nagging always. I should carry on playing.",
          hi: "बड़े-बुज़ुर्ग तो हमेशा डाँटते रहते हैं। मुझे खेलते रहना चाहिए।",
          gu: "મોટા-વડીલો તો હંમેશા ઠપકો આપતા રહે છે. મારે રમવાનું ચાલુ રાખવું જોઈએ.",
        },
        correct: {
          en: "I should stop playing and help them first. I can play afterwards.",
          hi: "मुझे खेलना बंद कर देना चाहिए और पहले उनकी मदद करनी चाहिए। मैं बाद में भी खेल सकता हूँ।",
          gu: "મારે રમવાનું બંધ કરીને પહેલાં તેમની મદદ કરવી જોઈએ. હું પછીથી પણ રમી શકું છું.",
        },
      },

      {
        question: {
          en: "Question : If your friends mock / laugh at you for obeying your parents, what would you do ?",
          hi: "प्रश्न : अगर आपके दोस्त आपके माता-पिता की बात मानने के लिए आपका मज़ाक उड़ाएँ / आप पर हँसें, तो आप क्या करेंगे?",
          gu: "પ્રશ્ન : જો તમારા મિત્રો તમારા માતા-પિતાની વાત માનવા બદલ તમારી મજાક ઉડાવે / તમારા પર હસે, તો તમે શું કરશો?",
        },
        wrong: {
          en: "If I obey my parents, my friends will feel I’m useless.",
          hi: "यदि मैं अपने माता-पिता की बात मानूँगा, तो मेरे दोस्तों को लगेगा कि मैं बेकार हूँ।",
          gu: "જો હું મારા માતા-પિતાની વાત માનીશ, તો મારા મિત્રોને લાગશે કે હું નકામો છું.",
        },
        correct: {
          en: "I’m so lucky to have such wonderful parents, I should obey and respect them.",
          hi: "मैं बहुत भाग्यशाली हूँ कि मुझे ऐसे अद्भुत माता-पिता मिले। मुझे उनकी बात माननी चाहिए और उनका सम्मान करना चाहिए।",
          gu: "હું ઘણો ભાગ્યશાળી છું કે મને આવાં અદ્ભુત માતા-પિતા મળ્યાં. મારે તેમની વાત માનવી જોઈએ અને તેમનો આદર કરવો જોઈએ.",
        },
      },

      {
        question: {
          en: "Question : If you’re playing outside and your parents call you home, what would you do ?",
          hi: "प्रश्न : अगर आप बाहर खेल रहे हैं और आपके माता-पिता आपको घर बुलाते हैं, तो आप क्या करेंगे ?",
          gu: "પ્રશ્ન : જો તમે ઘરની બહાર રમી રહ્યા છો અને તમારા માતા-પિતા તમને ઘરે આવવા માટે બોલાવે, તો તમે શું કરશો?",
        },
        wrong: {
          en: "This is my play time and I’m having fun. They can wait for sometime.",
          hi: "यह मेरे खेलने का समय है और मुझे आनंद आ रहा है। वे कुछ समय इंतज़ार कर सकते हैं।",
          gu: "આ મારો રમવાનો સમય છે અને મને મજા આવે છે. તેઓ થોડો સમય રાહ જોઈ શકે છે.",
        },
        correct: {
          en: "If my parents are calling, it must be important. I can resume my game later.",
          hi: "यदि मेरे माता-पिता बुला रहे हैं, तो यह महत्त्वपूर्ण होगा। मैं बाद में अपना खेल फिर से शुरू कर सकता हूँ।",
          gu: "જો મારા માતા-પિતા મને બોલાવે છે, તો કંઈક મહત્ત્વની વાત હશે. હું થોડા સમય પછી મારી રમત ફરીથી ચાલુ કરી શકું છું.",
        },
      },

      {
        question: {
          en: "Question : If you eagerly want to go out to the park but your mom / dad is tired , what would you do ?",
          hi: "प्रश्न : अगर आप बेसब्री से बाहर पार्क जाना चाहते हैं, लेकिन आपके मम्मी/पापा थक गए हैं, तो आप क्या करेंगे ?",
          gu: "પ્રશ્ન : તમે પાર્કમાં રમવા જવા ઘણા ઉત્સુક છો પણ તમારા મમ્મી કે પપ્પા બહુ થાકેલા છે.તો તમે શું કરશો ?",
        },
        wrong: {
          en: "Everyone wants me to behave well every time, but no one cares about me.",
          hi: "हर कोई चाहता है कि मैं हर बार अच्छा व्यवहार करूँ, लेकिन किसी को मेरी परवाह नहीं है।",
          gu: "દરેક જણ ઈચ્છે છે કે હું હંમેશા સારી રીતે વર્તું, પણ કોઈને મારી પરવા નથી.",
        },
        correct: {
          en: "I understand that my parents are tired today. I can go out some other day.",
          hi: "मैं समझता हूँ कि मेरे माता-पिता आज थके हुए हैं, इसलिए मैं किसी और दिन बाहर जाऊँगा।",
          gu: "હું સમજું છું કે મારા માતા-પિતા આજે થાકેલા છે, એટલે હું કોઈ બીજા દિવસે બહાર જઈશ.",
        },
      },
    ],
  },
};

/* ================= logic ================= */

/* Arriving from the index page via Start plays the entrance animation (see situations.css and
   enter.js, which adds the is-entering class before the first paint); the first video waits
   until it has finished. Tab switches and direct loads do not animate. */
var introDone = !window.isEntering;
var pendingVideo = null;

function finishIntro() {
  if (introDone) {
    return;
  }
  introDone = true;
  if (pendingVideo) {
    playVideo(pendingVideo);
    pendingVideo = null;
  }
}

$(".left-group").on("animationend", finishIntro);
setTimeout(finishIntro, 3500);

var requestedSet = new URLSearchParams(window.location.search).get("set");
var currentSet = SETS[requestedSet] ? requestedSet : "home";

document.title = "Situations - " + SETS[currentSet].label.en;
$(".situation-tab").toggleClass(
  "is-long",
  SETS[currentSet].label.en.length > 12,
);
$(".situation-tab-label").html(
  '<span class="english">' +
    SETS[currentSet].label.en +
    "</span>" +
    '<span class="hindi">' +
    SETS[currentSet].label.hi +
    "</span>" +
    '<span class="gujrati">' +
    SETS[currentSet].label.gu +
    "</span>",
);
/* the side tabs use the very same labels (SETS[set].label) as the card tab */
$(".side-tab").each(function () {
  var label = SETS[$(this).data("set")].label;
  $(this)
    .find(".side-tab-label")
    .html(tri(label.en, label.hi, label.gu));
});
/* the spans above were created after custom.js ran, so apply the saved language again */
val(sessionStorage.getItem("lang") || "English");

var $slides = $(".situations-swiper .swiper-wrapper").empty();
for (var s = 0; s < SETS[currentSet].count; s++) {
  $slides.append(
    SETS[currentSet].media === "image"
      ? '<div class="swiper-slide"><img class="slide-media" alt=""></div>'
      : '<div class="swiper-slide"><video class="slide-media" muted playsinline preload="none"></video></div>',
  );
}

function videoPath() {
  return "./assets/videos/" + SETS[currentSet].folder + "/";
}

var sounds = {
  correct: new Audio("./assets/audio/correct.mp3"),
  wrong: new Audio("./assets/audio/wrong.mp3"),
};

var $cloudWrong = $(".cloud-grey");
var $cloudCorrect = $(".cloud-white");
var videos = $(".slide-media").toArray();
var answered = false;

var swiper = new Swiper(".situations-swiper", {
  loop: false,
  initialSlide: 0,
  slidesPerView: 1,
  speed: 600,
  allowTouchMove: false,
  keyboard: {
    enabled: true,
    onlyInViewport: true,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  navigation: {
    nextEl: ".btn-next",
    prevEl: ".btn-prev",
  },
});

function playVideo(video) {
  if (!video.play) {
    return; /* an image slide has nothing to play */
  }
  if (!introDone) {
    pendingVideo = video;
    return;
  }
  video.muted = true;
  video.play();
}

function mediaSrc(index, result) {
  return (
    videoPath() + (index + 1) + (result ? ".1" : "") + SETS[currentSet].ext
  );
}

function setLocked(locked) {
  swiper.allowSlideNext = !locked;
  swiper.allowSlidePrev = !locked;
  swiper.allowTouchMove = !locked;
  $("body").toggleClass("is-locked", locked);
}

function isLocked() {
  return $("body").hasClass("is-locked");
}

/* Swiper can reset its own allowSlide flags (resize, video metadata), so the lock
   is also enforced here, in the capture phase, before Swiper's handlers run. */
document.addEventListener(
  "click",
  function (e) {
    if (
      isLocked() &&
      $(e.target).closest(".btn-prev, .btn-next, .swiper-pagination").length
    ) {
      e.stopPropagation();
      e.preventDefault();
    }
  },
  true,
);

document.addEventListener(
  "keydown",
  function (e) {
    if (isLocked() && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
      e.stopPropagation();
      e.preventDefault();
    }
  },
  true,
);

/* Only the slide on screen preloads (auto); every other slide's video stays at none. */
function setPreload(video, mode) {
  if (video.play) {
    video.preload = mode; /* image slides have no preload */
  }
}

function showQuestionVideo(index) {
  var video = videos[index];
  setPreload(video, "auto");
  video.loop = true;
  video.src = mediaSrc(index, false);
  video.currentTime = 0;
  playVideo(video);
}

function tri(en, hi, gu) {
  return (
    '<span class="english">' +
    en +
    "</span>" +
    '<span class="hindi">' +
    hi +
    "</span>" +
    '<span class="gujrati">' +
    gu +
    "</span>"
  );
}

function renderSituation(index) {
  var data = SETS[currentSet].situations[index];
  var number = index + 1;

  $(".situation-title").html(
    tri(
      number + ". Situation :",
      number + ". परिस्थिति :",
      number + ". પરિસ્થિતિ :",
    ),
  );

  var question, wrong, correct;
  if (!data) {
    var missing = "Question text for situation " + number + " is missing";
    question = tri(missing, missing, missing);
    wrong = tri(
      "Answer text missing",
      "Answer text missing",
      "Answer text missing",
    );
    correct = wrong;
  } else {
    question = tri(data.question.en, data.question.hi, data.question.gu);
    wrong = tri(data.wrong.en, data.wrong.hi, data.wrong.gu);
    correct = tri(data.correct.en, data.correct.hi, data.correct.gu);
  }

  $(".situation-question").html(question);
  $cloudWrong.find(".cloud-text").html(wrong);
  $cloudCorrect.find(".cloud-text").html(correct);

  /* the spans were created after custom.js ran, so apply the saved language */
  val(sessionStorage.getItem("lang") || "English");
  fitCloudText();
}

/* Long answers shrink in two steps (classes is-fit-1 / is-fit-2) until they fit the cloud. */
function textHeight(el) {
  var span = $(el).children(":visible")[0];
  return span ? span.getBoundingClientRect().height : 0;
}

function cloudTextFits(el) {
  return (
    textHeight(el) <= el.clientHeight && el.scrollWidth <= el.clientWidth + 1
  );
}

/* A cloud is only wide enough in its middle band, so long answers shrink step by step
   (classes is-fit-1 .. is-fit-5, sizes in situations.css) until they fit the text box. */
function fitCloudText() {
  $(".cloud-text").each(function () {
    var el = this;
    $(el).removeClass("is-fit-1 is-fit-2 is-fit-3 is-fit-4 is-fit-5");
    for (var step = 1; step <= 5 && !cloudTextFits(el); step++) {
      $(el).addClass("is-fit-" + step);
      if (step > 1) {
        $(el).removeClass("is-fit-" + (step - 1));
      }
    }
  });
}

/* the answer lengths change with the language, so refit after a language click */
$(document).on("click", "#language label", function () {
  setTimeout(fitCloudText, 0);
});

function resetClouds() {
  clearTimeout(wrongTimer);
  wrongStays = false;
  $(".cloud").removeClass("is-picked is-answered");
}

function startSituation(index) {
  answered = false;
  showingResult = false;
  setLocked(true);
  resetClouds();
  renderSituation(index);
  videos.forEach(function (video, i) {
    if (i !== index) {
      setPreload(video, "none");
      if (video.pause) {
        video.pause();
      }
    }
  });
  showQuestionVideo(index);
}

var wrongTimer = null;

function revertWrong() {
  clearTimeout(wrongTimer);
  wrongStays = false;
  $cloudWrong.removeClass("is-picked");
}

/* after the right answer, a wrong pick stays red until the green cloud is picked again */
var wrongStays = false;

sounds.wrong.addEventListener("ended", function () {
  if (!wrongStays) {
    revertWrong();
  }
});

/* the grey cloud stays clickable even after the right answer was picked */
$cloudWrong.on("click", function () {
  if ($cloudWrong.hasClass("is-picked")) {
    return;
  }
  $cloudWrong.addClass("is-picked");
  sounds.wrong.currentTime = 0;
  sounds.wrong.play();
  clearTimeout(wrongTimer);
  if (answered) {
    /* after the right answer, the wrong bubble stays red and brings back the other visual */
    wrongStays = true;
    $cloudCorrect.removeClass("is-picked is-answered");
    showQuestionVideo(swiper.activeIndex);
    showingResult = false;
  } else {
    wrongTimer = setTimeout(revertWrong, 1500);
  }
});

var showingResult = false;

function showResultVideo(index) {
  var video = videos[index];
  setPreload(video, "auto");
  video.loop = true;
  video.src = mediaSrc(index, true);
  video.currentTime = 0;
  playVideo(video);
  showingResult = true;
}

$cloudCorrect.on("click", function () {
  if (answered && showingResult) {
    return;
  }
  var firstTime = !answered;
  answered = true;
  revertWrong();
  $cloudCorrect.addClass("is-picked");
  $cloudCorrect.addClass("is-answered");
  sounds.correct.currentTime = 0;
  sounds.correct.play();
  showResultVideo(swiper.activeIndex);
  if (firstTime) {
    setLocked(false);
  }
});

swiper.on("slideChange", function () {
  startSituation(swiper.activeIndex);
});

/* A set with an endLink shows an arrow (arowAsset.png) next to the next button on its last slide.
   It follows the same lock as the other forward controls: dimmed until the white cloud is answered. */
var endLink = SETS[currentSet].endLink;
var $endLink = $();
if (endLink) {
  $endLink = $(
    '<a class="pranam-end-link" href="' +
      endLink.href +
      '">' +
      '<img src="./assets/images/arowAsset.png" alt="">' +
      '<span class="pranam-end-link-label">' +
      tri(endLink.label.en, endLink.label.hi, endLink.label.gu) +
      "</span>" +
      "</a>",
  ).appendTo(".left-group");
  /* the label spans were created after custom.js ran, so apply the saved language */
  val(sessionStorage.getItem("lang") || "English");
}

function syncEndLink() {
  $endLink.toggleClass(
    "is-visible",
    swiper.activeIndex === SETS[currentSet].count - 1,
  );
}

swiper.on("slideChange", syncEndLink);
syncEndLink();

startSituation(0);
