/**
 * ============================================================================
 * 月老靈籤閣 — 感情專屬線上求籤、擬真擲筊音效與高解析 PNG 圖卡引擎
 * 純原生 JavaScript、零外部套件、全球 CDN 秒載不卡頓
 * ============================================================================
 */
(function () {
  'use strict';

  const CONFIG = Object.assign(
    {
      templeName: '月老靈籤閣',
      subtitle: '紅線牽緣・感情專屬線上求籤',
      sealText: '姻緣靈籤',
      csvPath: './fortunes.csv',
      prayBgImage: './yuelao-bg.jpg',
      prayLeadText: '請先在心裡默念',
      prayLines: [
        '我是某某某',
        '呼請樂成宮 月老星君',
        '我現在要跟您線上求籤',
        '我想問（例如說正緣、桃花運等！）',
      ],
      bgmEnabledByDefault: true,
      bgmAudioFile: './bgm.mp3',
      bgmVolume: 0.22,
      bgmFadeInSeconds: 6,
      sfxVolume: 0.16,
      shakeSfxFile: './sfx-shake.m4a',
      castSfxFile: './sfx-cast.m4a',
      chimeSfxFile: './sfx-chime.m4a',
      requiredSheng: 3,
      showAdminTools: false,
      footerNote: '心誠則靈・虔誠默念祈求良緣指引',
    },
    window.SITE_CONFIG || {}
  );

  // 內建完整 40 首台中樂成宮月老靈籤（即使直接雙擊 index.html 用 file:// 開啟也能抽到全部 40 首！）
  const FALLBACK_FORTUNES = [
    {
      "lotNumber": "第一首",
      "luck": "",
      "title": "",
      "poem": "久旱喜獲甘霖降|他鄉猶可遇故知|洞房喜慶花燭夜|金榜高掛題名時",
      "explanation": "屬於大吉大利之象也！通常能夠雙喜臨門已屬罕見，更遑論是四喜臨門。所以由此觀之，你如今可說是功德圓滿，故能諸事如意，並在姻緣路上獲得應有福報。待機緣成熟，你便能心想事成，如願以償與意中人結成好連理。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "緣份俱足"
        },
        {
          "label": "婚姻",
          "value": "吉慶臨門"
        }
      ]
    },
    {
      "lotNumber": "第二首",
      "luck": "",
      "title": "",
      "poem": "稻禾滿穗結成完|此事必能兩相全|不須煩惱寬心坐|花開富貴月亦圓",
      "explanation": "有努力才可能有收穫，凡事先苦而後方有甘，你目前在姻緣方面並沒有什麼好特別擔心的地方；縱然有，也都能夠有兩全其美的辦法可以解決，所以不用煩惱操心，一切如常就好，最終必能獲得令人開心之圓滿結果。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "稱心如意"
        },
        {
          "label": "婚姻",
          "value": "美滿幸福"
        }
      ]
    },
    {
      "lotNumber": "第三首",
      "luck": "",
      "title": "",
      "poem": "雙棲雙飛比翼鳥|互盤互依連理枝|修得福份皆俱足|神賜姻緣成眷屬",
      "explanation": "在天願作比翼鳥，在地願為連理枝。你們的感情已到達如膠似漆一般，足以羨煞一堆人。有如此好的緣份，就該彼此珍惜。待福份俱足，神佛也會讓有情人終成眷屬。已婚夫妻更是出雙入對，恩愛有加，真可謂是人間之神仙伴侶。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "終成眷屬"
        },
        {
          "label": "婚姻",
          "value": "如膠似漆"
        }
      ]
    },
    {
      "lotNumber": "第四首",
      "luck": "",
      "title": "",
      "poem": "關關雎鳩在河洲|窈窕淑女君好逑|兩情相悅紅線繫|佳偶天成共此生",
      "explanation": "雎鳩合鳴，代表情意相投。幽雅嫻靜的淑女正可與翩翩君子相匹配，可說是郎有情妹有意。男大當婚，女大當嫁，適婚年齡者本該勇於追求異性。只要兩情相悅，月老繫上紅線，良人得良緣，終可步上紅毯，琴瑟和鳴，白頭偕老。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "兩情相悅"
        },
        {
          "label": "婚姻",
          "value": "佳偶天成"
        }
      ]
    },
    {
      "lotNumber": "第五首",
      "luck": "",
      "title": "",
      "poem": "雲開月出正分明|不須進退向前程|姻緣皆由天註定|和合清吉萬事成",
      "explanation": "過去在姻緣路上或許不太順遂，但如今陰霾逐漸消散，有否極泰來之勢，所以不須躊躇不前，應該敞開心胸去追求幸福。天註姻緣，終將讓你遇到合適的對象，一切可馬到成功。夫妻懂得知福惜緣，婚姻便可和合和諧，吉祥如意。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "掌握良機"
        },
        {
          "label": "婚姻",
          "value": "恩愛終生"
        }
      ]
    },
    {
      "lotNumber": "第六首",
      "luck": "",
      "title": "",
      "poem": "前世結下好姻緣|今生相逢赤線連|多福多子並多壽|一門嘉慶此為先",
      "explanation": "你們雙方真的很有緣份，因為你在前世早已和對方結下好姻緣，故前世因今世果，此生得以再相遇，而月老也如願繫上紅線讓有情之人成雙對。此外，自婚後，你將擁有福祉禎祥及喜事連連之好運，但勿忘知福、惜福與再造福。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "天賜良緣"
        },
        {
          "label": "婚姻",
          "value": "福祉禎祥"
        }
      ]
    },
    {
      "lotNumber": "第七首",
      "luck": "",
      "title": "",
      "poem": "花開今已結成果|富貴榮華終擁有|姻緣和合無須慮|萬事清吉莫煩憂",
      "explanation": "你一直以來在姻緣方面所作的努力與付出，總算是皇天不負苦心人，如今已有令人滿意的成效顯現，所以將可擁有好的結果，故不必庸人自擾，也不需要有任何的憂慮，凡事和合清吉，正如同萬里無雲明月當空照一般。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "如願以償"
        },
        {
          "label": "婚姻",
          "value": "吉祥如意"
        }
      ]
    },
    {
      "lotNumber": "第八首",
      "luck": "",
      "title": "",
      "poem": "有意栽花花不開|無心插柳柳成蔭|鸞鳳和鳴姻緣至|鴛鴦情懷總是詩",
      "explanation": "男女之間感情之事是很微妙的，如果太刻意或強求，常常無法如願，往往在無意之間，你或許就可遇到令你心動的對象，故一切還是順其自然較好。而當雙方情投意合之後，便可攜手計劃共步紅毯，過著鶼鰈情深恩愛的夫妻生活。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "水到渠成"
        },
        {
          "label": "婚姻",
          "value": "鸞鳳和鳴"
        }
      ]
    },
    {
      "lotNumber": "第九首",
      "luck": "",
      "title": "",
      "poem": "夫婦有意兩相謀|綢繆未合反成愁|萬事逢春皆大吉|姻緣註定不須求",
      "explanation": "雙方本已就未來提早作好了準備，奈何卻受某些因素影響，恐怕如今不僅計劃無法執行，還很傷腦筋，一時之間也不知道該如何是好？但姻緣早已註定，所以目前就等時來運轉，當冬去春來，問題消除後，凡事就可如意吉祥了。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "尋求共識"
        },
        {
          "label": "婚姻",
          "value": "互敬互愛"
        }
      ]
    },
    {
      "lotNumber": "第十首",
      "luck": "",
      "title": "",
      "poem": "自古路遙知馬力|鐵杵磨針莫心急|但得良辰吉日到|鑼鼓喧天賀聲連",
      "explanation": "有好的實力與好的內在，就不怕競爭者的出現或不被對方所認同。時間可以證明一切，時間也可以考驗一個人的誠心與毅力，所以不要被眼前的一些挫折所打敗，也不要心急，等到機緣成熟，好的時間點到了，當可滿堂吉慶喜臨門。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "靜心莫急"
        },
        {
          "label": "婚姻",
          "value": "需有耐心"
        }
      ]
    },
    {
      "lotNumber": "第十一首",
      "luck": "",
      "title": "",
      "poem": "太公家業八十成|月出光輝四海明|命內自然逢大吉|茅屋中間百事亨",
      "explanation": "因為屬於你的時機尚未來到，故未婚者需要一些時日之後才有機會遇到適婚的對象，而且不論當事人是男是女，都較適合晚婚，故不需要心急，一切就等待上天的安排。而已婚者要互相包容、互敬互愛，便能相安無事，白頭偕老。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "姻緣晚成"
        },
        {
          "label": "婚姻",
          "value": "白頭偕老"
        }
      ]
    },
    {
      "lotNumber": "第十二首",
      "luck": "",
      "title": "",
      "poem": "日出東方風雲散|七彩毫光照大千|陰霾退去春光現|嶺上冰雪不復見",
      "explanation": "過去沒能遇到好的機緣，也可能與目前交往的對象或配偶有過難解問題，故不順遂或有裂痕。但是從前種種譬如昨日死，以後種種譬如今日生，如今一切情勢已經由否轉泰，陰霾已經散去，故往後將不再有任何的煩惱與不愉快存在。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "陰霾漸散"
        },
        {
          "label": "婚姻",
          "value": "問題消弭"
        }
      ]
    },
    {
      "lotNumber": "第十三首",
      "luck": "",
      "title": "",
      "poem": "前世修得好緣因|一笑相逢情自親|不分軒輕無高下|誰會在意富與貧",
      "explanation": "因為你在前世與今生的對象修得好的姻緣福報，而且也種下了善因善果，所以當兩人在人海中再次相遇，就有一種似曾相識的感覺，所以很自然的情緣就特別的濃厚，兩人只在乎天長地久，身份地位與貧富問題根本一點也不會在乎。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "神仙伴侶"
        },
        {
          "label": "婚姻",
          "value": "真愛一生"
        }
      ]
    },
    {
      "lotNumber": "第十四首",
      "luck": "",
      "title": "",
      "poem": "天邊消息實難問|切莫私心強望求|若把石頭磨成鏡|枉費精神一時休",
      "explanation": "有一些未知的事情是難以預料及稱心如意的，所以又何必試圖改變它，甚至不顧對方，就只考慮自己的利害關係而一味的強求呢？這就像是要把一顆石頭磨成一面鏡子一般，恐怕就算耗盡精力也是枉然，所以還是以安穩守舊為吉。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "守舊則安"
        },
        {
          "label": "婚姻",
          "value": "安穩方吉"
        }
      ]
    },
    {
      "lotNumber": "第十五首",
      "luck": "",
      "title": "",
      "poem": "姻緣本由天註定|心亂如麻誤君期|何不回頭走舊路|雲開天清自分明",
      "explanation": "姻緣天註定，你要誠心接受，不要總是看不清事實，硬是把事情搞的如此的複雜，心亂如麻的結果只會耽誤你自己的好事。如果經過改變，並沒有比原本來的好的話，那麼就該考慮趕緊回頭，因為唯有如此，問題方可迎刃而解。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "守舊為宜"
        },
        {
          "label": "婚姻",
          "value": "和合為貴"
        }
      ]
    },
    {
      "lotNumber": "第十六首",
      "luck": "",
      "title": "",
      "poem": "鴛鴦成對有似無|曲折心境向前途|山窮水盡疑無路|柳暗花明又一村",
      "explanation": "你們兩人看似一對，但有時候又讓人感覺不是如此，就連你們自己也有同樣的感受，故一路走來心情是五味雜陳，甚至覺得快無法並肩走下去。但還好事情沒有那麼糟糕，峰迴路轉過後，前頭已露出一道明亮的曙光，終於遇得轉機。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "曙光乍現"
        },
        {
          "label": "婚姻",
          "value": "峰迴路轉"
        }
      ]
    },
    {
      "lotNumber": "第十七首",
      "luck": "",
      "title": "",
      "poem": "秋景蕭瑟夕陽斜|孤鶩獨鳴無伴陪|冷冽江水東流去|只見一魚自悠游",
      "explanation": "你目前在姻緣方面，就如同是處在秋風蕭蕭、夕陽西下之深秋當中的一隻孤獨野鴨；也像是一隻落單的溪魚在往東流的寒冷江水中漫無目的的游著，可以說境遇非常的不得意。故目前也只能夠看開一點，再修修福德，以求能夠轉運。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "姻緣未現"
        },
        {
          "label": "婚姻",
          "value": "形同末路"
        }
      ]
    },
    {
      "lotNumber": "第十八首",
      "luck": "",
      "title": "",
      "poem": "月夜寒水浸樓臺|花影移動費疑猜|滿心雀躍翹首望|終是未見伊人來",
      "explanation": "你非常期盼能夠與意中人有好的感情發展，總希望可以常常見面培養感情，但似乎並不如預期，所以你由盼望變成失望。此乃機緣未至，故一切慢慢來，要用愛與誠心去感動對方。而已婚者要懂得夫妻之道，不要失去關心與熱情。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "機緣未至"
        },
        {
          "label": "婚姻",
          "value": "緣份淺薄"
        }
      ]
    },
    {
      "lotNumber": "第十九首",
      "luck": "",
      "title": "",
      "poem": "東邊月上正嬋娟|頃刻雲遮月半邊|莫道圓時還又缺|須叫缺處復重圓",
      "explanation": "你們雙方一直以來都很契合，感情也很融洽，可是卻因故遭遇到一些阻礙或出現磨擦，所以烏雲罩頂及出現裂痕。這樣時好時壞的關係不利感情的穩定，問題也容易產生。想要和好如初，就該懂得互敬、互愛與互諒，才有可能。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "灰暗不明"
        },
        {
          "label": "婚姻",
          "value": "出現問題"
        }
      ]
    },
    {
      "lotNumber": "第二十首",
      "luck": "",
      "title": "",
      "poem": "他思已窮恨不窮|嬌鸞雛鳳失雌雄|明鏡蒙塵污處多|若要復明需重磨",
      "explanation": "兩人之間似乎是出了一些問題，原本好好的感情卻生變；不僅如此，還越走越回頭。如果不趕緊妥善處理的話，恐怕後面會更難預料。若雙方珍惜彼此，那麼就該敞開心胸溝通，化解阻礙，修補已經破損的情感。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "感情生變"
        },
        {
          "label": "婚姻",
          "value": "貌合神離"
        }
      ]
    },
    {
      "lotNumber": "第二十一首",
      "luck": "",
      "title": "",
      "poem": "皎月映水明又圓|春花綻放姿態千|誰知驟雨狂風後|月缺花殘起波瀾",
      "explanation": "經營感情看似簡單無奇，但卻又是一門大學問。你們原本也是形影不離，如膠似漆一般，但卻經不起考驗，遇到了不愉快或挑戰，就把你們之間的革命感情擊潰，就產生嫌隙。情感脆弱至此，又如何能攜手走下去呢？該深自檢討。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "難經考驗"
        },
        {
          "label": "婚姻",
          "value": "心生波瀾"
        }
      ]
    },
    {
      "lotNumber": "第二十二首",
      "luck": "",
      "title": "",
      "poem": "欲求姻緣未得意|只恐命中有交加|兩家必定防損失|勸汝且退莫咨嗟",
      "explanation": "你一直以來汲汲營營於尋覓屬於你的姻緣，但恐怕命中註定在過程裡會遭遇到一些阻礙或不順遂，所以總是無法如你所願，那麼就耐心等待吧！而已婚者不要鬧不合或發生婚外情，否則恐怕會有不良的後果，故要趕緊回頭是岸。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "坎坷難合"
        },
        {
          "label": "婚姻",
          "value": "感情分岔"
        }
      ]
    },
    {
      "lotNumber": "第二十三首",
      "luck": "",
      "title": "",
      "poem": "梅花映雪正紛飛|漁翁海上皺雙眉|夜靜水寒魚不餌|滿船空載明月歸",
      "explanation": "你目前的姻緣路走的不順遂，雖然滿懷希望，總有很美麗的憧憬，但是結果卻遠不如你的預期。就像是漁夫在冬天寒冷的海面釣魚，但魚兒就是不上鉤，所以只能失望而歸。不過不能因此就失意難過，冬天過後，春天還是會再來。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "希望落空"
        },
        {
          "label": "婚姻",
          "value": "機會渺茫"
        }
      ]
    },
    {
      "lotNumber": "第二十四首",
      "luck": "",
      "title": "",
      "poem": "朝朝暮暮恰如蜂|飛到西來飛到東|春末花殘無覓處|此身不戀舊花叢",
      "explanation": "男女之間交往與相處貴在真誠，你若像蜜蜂一般到處亂飛，只想頻換異性遊戲人間，而且還不戀舊的話，那麼在姻緣方面只會徒勞無功，變成王老五。為人夫者則要懂得疼愛自己的老婆，不可喜新厭舊，要好好愛護兩人共築的家庭。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "徒勞心力"
        },
        {
          "label": "婚姻",
          "value": "不安於家"
        }
      ]
    },
    {
      "lotNumber": "第二十五首",
      "luck": "",
      "title": "",
      "poem": "千里姻緣一線牽|月老樂成好姻緣|琴瑟和鳴譜愛樂|永結同心到永遠",
      "explanation": "姻緣乃天註定，月老如今已將你們用紅線緊緊的繫在一起。祂非常樂意成就如此契合的姻緣，讓有情人終成眷屬。良緣天成，故夫妻感情可以融洽和諧，夫唱婦隨，心心相印，如膠似漆，百年好和，婚姻生活幸福美滿直到永遠。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "天註良緣"
        },
        {
          "label": "婚姻",
          "value": "百年好合"
        }
      ]
    },
    {
      "lotNumber": "第二十六首",
      "luck": "",
      "title": "",
      "poem": "嗟汝向來未得時|爾今月老來恩賜|姻緣和合皆如意|魚水之歡誕貴兒",
      "explanation": "一直以來在感情方面總是令人感嘆不得時宜，還好現在狀況已經好轉，而且月老也要助一臂之力，讓你可以快快找到適合的對象，成就一樁好的姻緣。所以佳期指日可待，而且婚後更可過著美滿幸福，夫妻恩愛，有子萬事足的生活。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "昔否今泰"
        },
        {
          "label": "婚姻",
          "value": "相親相愛"
        }
      ]
    },
    {
      "lotNumber": "第二十七首",
      "luck": "",
      "title": "",
      "poem": "今生滄海難為水|除卻巫山不是雲|取次花叢難回顧|唯汝吾願伴一生",
      "explanation": "對方是你萬中選一的佳偶，其在你的眼裡是那麼的完美無缺，令你願意無怨無悔的付出一切，可說是你今生今世情有獨鍾唯一的對象，沒有任何人可以再打動你的心。如此堅貞的愛情，不論未婚或已婚，都值得雙方共同去守護它。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "情有獨鍾"
        },
        {
          "label": "婚姻",
          "value": "永生不渝"
        }
      ]
    },
    {
      "lotNumber": "第二十八首",
      "luck": "",
      "title": "",
      "poem": "君爾何須問聖跡|自己心中皆有益|于今且待明月照|凶事脫出化成吉",
      "explanation": "對於你心中的疑問及或無法拿定主意之事，其實你自己已經有很好的想法和定見，故據此而行是沒有問題的。如今只要事情明朗化，則原本的擔憂或不順遂就會消失。所以有關姻緣方面的事，就照著自己內心的想法或認知去做就好。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "漸入佳境"
        },
        {
          "label": "婚姻",
          "value": "風波漸平"
        }
      ]
    },
    {
      "lotNumber": "第二十九首",
      "luck": "",
      "title": "",
      "poem": "勸君把定心莫虛|意志堅定勿懷疑|到底中間無大事|神佛庇佑得安寧",
      "explanation": "心思不可漂移不定，勸你要把持住自己才好，凡事意志要夠堅定，不可胡思亂想。若遇到問題就好好的處理，天下無難事，只怕有心人。另外勿猜疑，疑心只會生暗鬼，更何況也沒有什麼事，上天總會保佑，所以一切都會平安無事。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "一切多慮"
        },
        {
          "label": "婚姻",
          "value": "互信得安"
        }
      ]
    },
    {
      "lotNumber": "第三十首",
      "luck": "",
      "title": "",
      "poem": "清閑無事靜處坐|饑時吃飯睏時臥|放下身心不用愁|必定不遭殃與禍",
      "explanation": "天底下不如意之事乃十之八九，你又何必為一些事在那裡憂慮發愁呢？這樣子根本就於事無補，反而還有可能適得其反。不如放鬆心情，勿想太多，也勿輕舉妄動或試圖改變，一切還是以守舊為要，順天待時為宜，才不會自找麻煩。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "待時則吉"
        },
        {
          "label": "婚姻",
          "value": "守舊安然"
        }
      ]
    },
    {
      "lotNumber": "第三十一首",
      "luck": "",
      "title": "",
      "poem": "勸君莫惜金縷衣|勸君惜取少年時|有花堪折直須折|莫待無花空折枝",
      "explanation": "奉勸你勿只重視外表或物質這類虛幻不實的東西，重要的是一個人的內在品德與實力，而且也應把握當下，好好追求自己的幸福，莫等年紀大了之後才要後悔。夫妻之間也應知緣惜福，不要等無法相依相守時，才要懊惱當初未珍惜。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "把握機會"
        },
        {
          "label": "婚姻",
          "value": "珍惜當下"
        }
      ]
    },
    {
      "lotNumber": "第三十二首",
      "luck": "",
      "title": "",
      "poem": "命犯孤辰只合休|鴛鴦兩下遂溪流|枯楊豈肯重生葉|風雨飄零空自愁",
      "explanation": "你目前在姻緣方面犯了孤辰星，凡事要小心謹慎一些，尋覓幸福之事就不要太急躁。而不管情侶或夫妻，此刻正處於風雨飄搖的狀態，多少都會讓人感到沮喪，有隨波逐流，無法重生的感慨。但憂愁無濟於事，保守等待命運翻轉吧！",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "好事難成"
        },
        {
          "label": "婚姻",
          "value": "時運不濟"
        }
      ]
    },
    {
      "lotNumber": "第三十三首",
      "luck": "",
      "title": "",
      "poem": "勸君把定心莫虛|天註姻緣自有餘|和合重重常吉慶|時來終遇得名珠",
      "explanation": "必須對自己有信心，而且意志力也要堅定，不可三心二意、猶豫不決。姻緣之事乃上天註定好的，懂得惜緣惜福，就會有喜事降臨。雙方能夠和合、和諧極為重要，當好的時機來臨，你就可遇到理想的對象或夫妻能夠如沐春風一般。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "先苦後甘"
        },
        {
          "label": "婚姻",
          "value": "惜緣惜福"
        }
      ]
    },
    {
      "lotNumber": "第三十四首",
      "luck": "",
      "title": "",
      "poem": "春天枝頭齊爭豔|綠葉紅花意綿綿|鴛鴦成對喜鵲至|夙世婚姻不須媒",
      "explanation": "多少的男女正活躍在情場之中，爭奇鬥豔的在尋覓佳偶，只要能看對眼，就敢勇於表達，互訴情衷。你與意中人是理想的一對，只要郎有情、妹有意，心有所屬，則待姻緣成熟，便可喜幛高掛共結連理，哪需要靠媒人從中去撮合。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "隨喜姻緣"
        },
        {
          "label": "婚姻",
          "value": "愛河永浴"
        }
      ]
    },
    {
      "lotNumber": "第三十五首",
      "luck": "",
      "title": "",
      "poem": "雖具緣份終未穩|一炷清香達天庭|望得貴人多扶助|正果方能早修成",
      "explanation": "你們雙方雖具有緣份，但可能基於一些已知或潛在的問題，所以總覺得兩人的伴侶關係不夠穩固。這除了要靠自己努力經營之外，也可以祈求上天能讓你們遇到貴人，使姻緣路走的更順利，早日能修成正果，並令夫妻可以百年好和。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "祈神保佑"
        },
        {
          "label": "婚姻",
          "value": "多修福田"
        }
      ]
    },
    {
      "lotNumber": "第三十六首",
      "luck": "",
      "title": "",
      "poem": "牛郎織女本天仙|阻隔銀河路杳然|百年富貴風中燭|一旦榮華夢裡仙",
      "explanation": "因為一些外在因素，故阻礙了兩人之間該有的互動，彼此簡直像是牛郎織女七夕會一般。如果影響因素無法消除，那麼就算原本感情再怎麼好，恐怕也經不起考驗。況且有一天假使有所改觀，可能也只不過是南柯一夢，虛幻易逝。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "阻滯難行"
        },
        {
          "label": "婚姻",
          "value": "聚少離多"
        }
      ]
    },
    {
      "lotNumber": "第三十七首",
      "luck": "",
      "title": "",
      "poem": "兩家門戶各相當|非是姻緣莫較量|直待春風好消息|再調琴瑟向蘭房",
      "explanation": "只考慮是否門當戶對，而不問雙方感情如何，那麼這種姻緣是極不穩固的，應當要三思。所以何不先稍安勿躁，等機緣來臨，待找到合適的對象之後，再考慮婚嫁問題。夫妻之間要和合，不應存在任何齟齬，要永遠恩愛如初才好。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "強求無益"
        },
        {
          "label": "婚姻",
          "value": "百事難諧"
        }
      ]
    },
    {
      "lotNumber": "第三十八首",
      "luck": "",
      "title": "",
      "poem": "葉落枝枯莫煩惱|冬盡陽明春色好|若得神助陰轉晴|喜上眉梢樂陶陶",
      "explanation": "你的姻緣路走的很辛苦、不順遂，總是形單影孤很落莫，但不需要因此而過度煩惱，總會有屬於你的春天來到，屆時一切就可改觀。若可獲神明保佑，更能扭轉態勢，如陽光破雲層而出一般，到時候你就會滿心歡喜，其樂融融了。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "否極泰來"
        },
        {
          "label": "婚姻",
          "value": "靜待轉機"
        }
      ]
    },
    {
      "lotNumber": "第三十九首",
      "luck": "",
      "title": "",
      "poem": "不須作福不須求|用盡心機總未休|猶如行船陷險灘|亦似搭梯上雲端",
      "explanation": "你目前正處於困厄期，這是運勢上的問題，所以你所求問的事，目前恐怕是有些束手無策。不過有些問題若有貴人從中幫忙，倒還有一絲絲希望，但有一些則真的難如登天。故此時此刻，就先修德修福，以期運勢可以早日泰來！",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "運勢不通"
        },
        {
          "label": "婚姻",
          "value": "舉步維艱"
        }
      ]
    },
    {
      "lotNumber": "第四十首",
      "luck": "",
      "title": "",
      "poem": "欲去長江水闊茫|行船把定未遭風|戶內用心再作福|看看魚水得相逢",
      "explanation": "你很想要有所行動，可是卻要面對許多的難題，內心裡不免感到茫然。尤其每當展開行動了，卻總是不順利，可是又無貴人可以幫忙，真的覺得是既失望又難過。如今運不逢時，那麼就再深耕福田，等時來運轉，再看有無好的機會。",
      "reminder": "",
      "extraFields": [
        {
          "label": "緣份",
          "value": "難以如願"
        },
        {
          "label": "婚姻",
          "value": "阻礙在前"
        }
      ]
    }
  ];

  /* ============================================================================
   * 原生 HTML5 Audio 擬真音效引擎（與背景音樂相同機制，Safari/Chrome/手機 100% 穩播）
   * ============================================================================ */
  const SoundFX = {
    ctx: null,
    enabled: true,

    ensureContext(ignoreSfxMute) {
      if (!ignoreSfxMute && !this.enabled) return null;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === 'suspended') {
        this.ctx.resume().catch(() => {});
      }
      return this.ctx;
    },

    getVolume(multiplier) {
      const base = Math.min(1, Math.max(0.05, Number(CONFIG.sfxVolume) || 0.55));
      return Math.min(1, base * (multiplier || 1));
    },

    playAudioEl(elementId, fallbackSrc, volumeMultiplier) {
      if (!this.enabled) return;
      let audio = document.getElementById(elementId);
      if (!audio) {
        audio = new Audio(fallbackSrc);
      } else if (fallbackSrc && audio.getAttribute('src') !== fallbackSrc) {
        audio.src = fallbackSrc;
      }
      try {
        audio.pause();
        audio.currentTime = 0;
        audio.volume = this.getVolume(volumeMultiplier);
        audio.play().catch(() => {});
      } catch (_) {}
    },

    /** 開啟音效時的簡短回饋 */
    playWoodClick() {
      this.playAudioEl('sfxCastAudio', CONFIG.castSfxFile, 0.7);
    },

    /** 真實廟宇竹籤「衝籤／搖籤筒」音效（sfx-shake.m4a，1.18 秒） */
    playTubeShake() {
      this.playAudioEl('sfxShakeAudio', CONFIG.shakeSfxFile, 1.0);
    },

    /** 靈籤躍出（結尾跳籤聲已包含在 sfx-shake.m4a 尾段 1.04s 處，這裡不重複重疊） */
    playStickPop() {},

    /** 擬真紅木雙杯擲筊落地＋彈跳音效（sfx-cast.m4a，0.95 秒） */
    playMoonBlocksClack() {
      this.playAudioEl('sfxCastAudio', CONFIG.castSfxFile, 1.0);
    },

    /** 聖筊圓滿清磬（sfx-chime.m4a） */
    playAuspiciousChime() {
      this.playAudioEl('sfxChimeAudio', CONFIG.chimeSfxFile, 0.72);
    },
  };

  /* ============================================================================
   * 古風禪意背景音樂引擎（預設零音檔五聲音階古箏合成；亦可改播自訂 MP3）
   * ============================================================================ */
  const AmbientBGM = {
    enabled: CONFIG.bgmEnabledByDefault !== false,
    started: false,
    starting: false,
    pausedByHidden: false,
    audioEl: null,
    mp3FadeRaf: null,
    masterGain: null,
    droneOsc1: null,
    droneOsc2: null,
    noteTimer: null,
    phraseIndex: 0,

    // D 大調五聲音階（古箏／古琴溫柔旋律頻率）
    melodyPhrases: [
      [293.66, 329.63, 369.99, 440.0, 587.33, 440.0, 369.99, 329.63],
      [440.0, 493.88, 587.33, 659.25, 587.33, 493.88, 440.0, 369.99],
      [369.99, 440.0, 493.88, 587.33, 440.0, 369.99, 329.63, 293.66],
    ],
    stepIndex: 0,

    isActuallyPlaying() {
      if (CONFIG.bgmAudioFile) {
        return Boolean(this.started && this.audioEl && !this.audioEl.paused);
      }
      return Boolean(this.started);
    },

    getTargetVolume() {
      // 上限鎖在溫柔舒適的 0.35，預設 0.19，確保怎麼淡入都不會太大聲
      return Math.min(0.35, Math.max(0.05, Number(CONFIG.bgmVolume) || 0.19));
    },

    getFadeSeconds() {
      return Math.min(20, Math.max(2, Number(CONFIG.bgmFadeInSeconds) || 8));
    },

    /** 嘗試在剛打開網址時自動慢慢浮現音樂（若被瀏覽器擋住則留待首次點擊時無縫接手） */
    tryAutoStart() {
      if (!this.enabled || this.started) return;

      if (CONFIG.bgmAudioFile) {
        this.start();
        return;
      }

      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!SoundFX.ctx) {
        SoundFX.ctx = new AudioCtx();
      }
      const ctx = SoundFX.ctx;
      const launchIfRunning = () => {
        if (ctx.state === 'running' && this.enabled && !this.started) {
          this.startSynth();
        }
      };

      if (ctx.state === 'running') {
        launchIfRunning();
      } else {
        ctx.resume().then(launchIfRunning).catch(() => {});
      }
    },

    start() {
      if (!this.enabled || this.starting || this.isActuallyPlaying()) return;

      // 模式一：播放你放進資料夾的專屬音樂（預設 ./bgm.mp3）
      if (CONFIG.bgmAudioFile) {
        if (!this.audioEl) {
          this.audioEl = document.getElementById('bgmAudio') || new Audio();
          const currentAttr = this.audioEl.getAttribute('src') || '';
          if (currentAttr !== CONFIG.bgmAudioFile) {
            this.audioEl.src = CONFIG.bgmAudioFile;
          }
          this.audioEl.loop = true;
          this.audioEl.preload = 'auto';
          // 雙重循環保障：播完自動從頭無縫續播
          this.audioEl.addEventListener('ended', () => {
            if (this.enabled && this.started && this.audioEl) {
              this.audioEl.currentTime = 0;
              this.audioEl.volume = this.getTargetVolume();
              this.audioEl.play().catch(() => {});
            }
          });
        }

        const targetVol = this.getTargetVolume();
        const fadeMs = this.getFadeSeconds() * 1000;
        const startVol = Math.min(0.03, targetVol * 0.18);
        this.audioEl.volume = startVol;
        this.starting = true;

        const playPromise = this.audioEl.play();
        if (playPromise && typeof playPromise.then === 'function') {
          playPromise
            .then(() => {
              this.starting = false;
              this.started = true;
              const startAt = performance.now();
              const stepFade = (now) => {
                if (!this.started || !this.enabled || !this.audioEl || this.audioEl.paused) return;
                const t = Math.min(1, (now - startAt) / fadeMs);
                // 平滑緩升曲線，一開始先輕柔浮現，再慢慢漸強至溫柔上限
                const eased = t * t * (3 - 2 * t);
                this.audioEl.volume = startVol + (targetVol - startVol) * eased;
                if (t < 1) {
                  this.mp3FadeRaf = requestAnimationFrame(stepFade);
                }
              };
              this.mp3FadeRaf = requestAnimationFrame(stepFade);
            })
            .catch(() => {
              // 若被手機瀏覽器自動播放政策暫時擋住，解除鎖定等下一次觸碰立刻啟動
              this.starting = false;
              this.started = false;
            });
        } else {
          this.starting = false;
          this.started = true;
        }
        return;
      }

      // 模式二：僅在 bgmAudioFile 留空時，才使用內建古風合成音樂
      this.startSynth();
    },

    startSynth() {
      if (this.started) return;
      const ctx = SoundFX.ensureContext(true);
      if (!ctx) return;

      const targetVol = this.getTargetVolume();
      const fadeSec = this.getFadeSeconds();
      const now = ctx.currentTime;

      const master = ctx.createGain();
      // 兩段式柔和淡入：先極輕浮現，再緩緩漸強至舒服不過大的柔和上限
      master.gain.setValueAtTime(0.0001, now);
      master.gain.linearRampToValueAtTime(targetVol * 0.35, now + fadeSec * 0.45);
      master.gain.linearRampToValueAtTime(targetVol, now + fadeSec);
      master.connect(ctx.destination);
      this.masterGain = master;

      // 溫潤低頻古琴共鳴底韻（D3 + A3）
      const droneFilter = ctx.createBiquadFilter();
      droneFilter.type = 'lowpass';
      droneFilter.frequency.setValueAtTime(340, ctx.currentTime);
      droneFilter.connect(master);

      const droneGain = ctx.createGain();
      droneGain.gain.setValueAtTime(0.16, ctx.currentTime);
      droneGain.connect(droneFilter);

      const osc1 = ctx.createOscillator();
      osc1.type = 'sine';
      osc1.frequency.setValueAtTime(146.83, ctx.currentTime); // D3
      osc1.connect(droneGain);
      osc1.start();

      const osc2 = ctx.createOscillator();
      osc2.type = 'triangle';
      osc2.frequency.setValueAtTime(220.0, ctx.currentTime); // A3
      const osc2Gain = ctx.createGain();
      osc2Gain.gain.setValueAtTime(0.45, ctx.currentTime);
      osc2.connect(osc2Gain);
      osc2Gain.connect(droneGain);
      osc2.start();

      this.droneOsc1 = osc1;
      this.droneOsc2 = osc2;
      this.started = true;
      this.scheduleNextPluck();
    },

    scheduleNextPluck() {
      if (!this.started || !this.enabled || !this.masterGain) return;
      const ctx = SoundFX.ensureContext(true);
      if (!ctx) return;

      const phrase = this.melodyPhrases[this.phraseIndex % this.melodyPhrases.length];
      const freq = phrase[this.stepIndex % phrase.length];
      this.playGuqinNote(ctx, freq);

      // 偶爾輕輕加上高八度泛音，更有古廟悠遠感
      if (this.stepIndex % 4 === 0) {
        setTimeout(() => {
          if (this.started && this.enabled) {
            this.playGuqinNote(ctx, freq * 2, 0.08);
          }
        }, 420);
      }

      this.stepIndex += 1;
      if (this.stepIndex >= phrase.length) {
        this.stepIndex = 0;
        this.phraseIndex = (this.phraseIndex + 1) % this.melodyPhrases.length;
      }

      const delayMs = this.stepIndex === 0 ? 3100 : 1850 + Math.floor(Math.random() * 900);
      this.noteTimer = setTimeout(() => this.scheduleNextPluck(), delayMs);
    },

    playGuqinNote(ctx, freq, customPeak) {
      if (!this.masterGain) return;
      const now = ctx.currentTime;
      const peak = customPeak || 0.22;

      const osc = ctx.createOscillator();
      const overtone = ctx.createOscillator();
      const noteGain = ctx.createGain();
      const filter = ctx.createBiquadFilter();

      osc.type = 'triangle';
      osc.frequency.setValueAtTime(freq, now);

      overtone.type = 'sine';
      overtone.frequency.setValueAtTime(freq * 2, now);

      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(Math.min(2400, freq * 4.5), now);
      filter.frequency.exponentialRampToValueAtTime(Math.max(320, freq * 1.3), now + 2.4);

      noteGain.gain.setValueAtTime(0.0001, now);
      noteGain.gain.linearRampToValueAtTime(peak, now + 0.035);
      noteGain.gain.exponentialRampToValueAtTime(0.0008, now + 2.8);

      const overtoneGain = ctx.createGain();
      overtoneGain.gain.setValueAtTime(0.25, now);

      osc.connect(filter);
      overtone.connect(overtoneGain);
      overtoneGain.connect(filter);
      filter.connect(noteGain);
      noteGain.connect(this.masterGain);

      osc.start(now);
      overtone.start(now);
      osc.stop(now + 2.9);
      overtone.stop(now + 2.9);
    },

    stop() {
      if (this.noteTimer) {
        clearTimeout(this.noteTimer);
        this.noteTimer = null;
      }
      if (this.mp3FadeRaf) {
        cancelAnimationFrame(this.mp3FadeRaf);
        this.mp3FadeRaf = null;
      }
      if (this.audioEl) {
        this.audioEl.pause();
      }
      if (this.masterGain && SoundFX.ctx) {
        const now = SoundFX.ctx.currentTime;
        const g = this.masterGain;
        const o1 = this.droneOsc1;
        const o2 = this.droneOsc2;
        try {
          g.gain.cancelScheduledValues(now);
          g.gain.setValueAtTime(Math.max(0.0001, g.gain.value), now);
          g.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);
          setTimeout(() => {
            try {
              if (o1) o1.stop();
              if (o2) o2.stop();
              g.disconnect();
            } catch (_) {}
          }, 420);
        } catch (_) {}
      }
      this.masterGain = null;
      this.droneOsc1 = null;
      this.droneOsc2 = null;
      this.starting = false;
      this.started = false;
    },

    toggle() {
      this.enabled = !this.enabled;
      if (this.enabled) {
        this.start();
      } else {
        this.stop();
      }
      return this.enabled;
    },
  };

  /* ============================================================================
   * 應用程式狀態
   * ============================================================================ */
  const state = {
    stage: 1,
    fortunes: [],
    dataSourceLabel: '載入中…',
    requiredSheng: Math.max(3, Number(CONFIG.requiredSheng) || 3),
    currentFortune: null,
    shengCount: 0,
    unlockedByThreeSheng: false,
    isAnimating: false,
    transitionTimer: null,
    pngBlobUrl: null,
  };

  const el = {
    sealText: document.getElementById('sealText'),
    siteTitle: document.getElementById('siteTitle'),
    siteSubtitle: document.getElementById('siteSubtitle'),
    footerNote: document.getElementById('footerNote'),
    bgmToggleBtn: document.getElementById('bgmToggleBtn'),
    soundToggleBtn: document.getElementById('soundToggleBtn'),
    stepNodes: Array.from(document.querySelectorAll('.step-node')),

    stages: {
      1: document.getElementById('stagePray'),
      2: document.getElementById('stage2'),
      3: document.getElementById('stage3'),
      4: document.getElementById('stage4'),
    },

    prayPhotoBg: document.getElementById('prayPhotoBg'),
    prayHeading: document.getElementById('prayHeading'),
    prayMantraBox: document.getElementById('prayMantraBox'),
    prayDoneToDrawBtn: document.getElementById('prayDoneToDrawBtn'),

    drawTopicBadge: document.getElementById('drawTopicBadge'),
    stage2Desc: document.getElementById('stage2Desc'),
    tubeWrapper: document.getElementById('tubeWrapper'),
    risingStick: document.getElementById('risingStick'),
    risingStickText: document.getElementById('risingStickText'),
    drawnCallout: document.getElementById('drawnCallout'),
    drawnLotTitle: document.getElementById('drawnLotTitle'),
    totalLotCount: document.getElementById('totalLotCount'),
    shakeTubeBtn: document.getElementById('shakeTubeBtn'),
    backToPrayBtn: document.getElementById('backToPrayBtn'),

    stage3GoalDesc: document.getElementById('stage3GoalDesc'),
    castLotBadge: document.getElementById('castLotBadge'),
    shengDotsContainer: document.getElementById('shengDotsContainer'),
    leftBlockSlot: document.getElementById('leftBlockSlot'),
    rightBlockSlot: document.getElementById('rightBlockSlot'),
    leftBlockImg: document.getElementById('leftBlockImg'),
    rightBlockImg: document.getElementById('rightBlockImg'),
    leftFaceTag: document.getElementById('leftFaceTag'),
    rightFaceTag: document.getElementById('rightFaceTag'),
    castResultTitle: document.getElementById('castResultTitle'),
    castResultDesc: document.getElementById('castResultDesc'),
    castBlocksBtn: document.getElementById('castBlocksBtn'),
    revealPoemBtn: document.getElementById('revealPoemBtn'),
    backToTubeBtn: document.getElementById('backToTubeBtn'),

    resultBanner: document.getElementById('resultBanner'),
    resultTempleName: document.getElementById('resultTempleName'),
    resultLuckBadge: document.getElementById('resultLuckBadge'),
    resultLotNumber: document.getElementById('resultLotNumber'),
    resultStoryTitle: document.getElementById('resultStoryTitle'),
    resultPoemPlaque: document.getElementById('resultPoemPlaque'),
    resultMeaningBlock: document.getElementById('resultMeaningBlock'),
    resultMeaningHeading: document.getElementById('resultMeaningHeading'),
    resultExplanation: document.getElementById('resultExplanation'),
    resultAspectsGrid: document.getElementById('resultAspectsGrid'),
    resultReminder: document.getElementById('resultReminder'),
    downloadPngBtn: document.getElementById('downloadPngBtn'),
    copyTextBtn: document.getElementById('copyTextBtn'),
    restartBtn: document.getElementById('restartBtn'),

    openAdminBtn: document.getElementById('openAdminBtn'),
    adminDialog: document.getElementById('adminDialog'),
    adminCsvDrop: document.getElementById('adminCsvDrop'),
    adminCsvInput: document.getElementById('adminCsvInput'),
    adminBgDrop: document.getElementById('adminBgDrop'),
    adminBgInput: document.getElementById('adminBgInput'),
    adminStatus: document.getElementById('adminStatus'),
    adminFortuneList: document.getElementById('adminFortuneList'),

    pngDialog: document.getElementById('pngDialog'),
    pngPreviewImg: document.getElementById('pngPreviewImg'),
    pngDownloadLink: document.getElementById('pngDownloadLink'),
    installAppBtn: document.getElementById('installAppBtn'),
    installDialog: document.getElementById('installDialog'),
    toast: document.getElementById('toast'),
  };

  /* ============================================================================
   * 顏色主題、CSV 解析與輔助函式
   * ============================================================================ */
  function getLuckTheme(luck) {
    const t = String(luck || '').trim();
    if (/大吉|上上|籤王|頭籤/.test(t)) {
      return { bannerBg: '#8E1C1F', bannerBg2: '#681114', accent: '#8E1C1F', badgeBg: '#C8963E' };
    }
    if (/上吉|中吉|吉/.test(t) && !/下/.test(t)) {
      return { bannerBg: '#A63A24', bannerBg2: '#7E2816', accent: '#A63A24', badgeBg: '#D4942A' };
    }
    if (/平/.test(t)) {
      return { bannerBg: '#286557', bannerBg2: '#1B493F', accent: '#286557', badgeBg: '#C6933A' };
    }
    if (/凶|下|末/.test(t)) {
      return { bannerBg: '#3D4856', bannerBg2: '#28313D', accent: '#3D4856', badgeBg: '#6B7280' };
    }
    return { bannerBg: '#962023', bannerBg2: '#6F1417', accent: '#962023', badgeBg: '#C6933A' };
  }

  function splitPoemLines(poemText) {
    return String(poemText || '')
      .replace(/\r\n/g, '\n')
      .split(/\n|\|/)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function parseCsv(text) {
    const clean = String(text || '').replace(/^\uFEFF/, '');
    const rows = [];
    let row = [];
    let cell = '';
    let inQuotes = false;

    for (let i = 0; i < clean.length; i++) {
      const ch = clean[i];
      const next = clean[i + 1];
      if (inQuotes) {
        if (ch === '"' && next === '"') {
          cell += '"';
          i++;
        } else if (ch === '"') {
          inQuotes = false;
        } else {
          cell += ch;
        }
      } else {
        if (ch === '"') {
          inQuotes = true;
        } else if (ch === ',') {
          row.push(cell);
          cell = '';
        } else if (ch === '\r' && next === '\n') {
          row.push(cell);
          rows.push(row);
          row = [];
          cell = '';
          i++;
        } else if (ch === '\n' || ch === '\r') {
          row.push(cell);
          rows.push(row);
          row = [];
          cell = '';
        } else {
          cell += ch;
        }
      }
    }
    if (cell.length > 0 || row.length > 0) {
      row.push(cell);
      rows.push(row);
    }
    return rows;
  }

  function parseFortunesFromCsv(csvText) {
    const rows = parseCsv(csvText);
    if (rows.length < 2) return [];
    const headers = rows[0].map((h) => String(h || '').trim());
    const result = [];

    for (let r = 1; r < rows.length; r++) {
      const cols = rows[r];
      let lotNumber = '';
      let luck = '';
      let title = '';
      let poem = '';
      let explanation = '';
      let reminder = '';
      const extraFields = [];

      for (let c = 0; c < headers.length; c++) {
        const key = headers[c];
        if (!key) continue;
        const val = String(cols[c] ?? '').trim();
        if (!val) continue;

        if (/^(籤號|編號|號碼|id)$/i.test(key)) lotNumber = val;
        else if (/^(吉凶|等級|運勢等級)$/.test(key)) luck = val;
        else if (/^(標題典故|標題|典故|故事|卦名)$/.test(key)) title = val;
        else if (/^(籤詩|詩句|詩文|內容)$/.test(key)) poem = val;
        else if (/^(意解|感情籤意|白話解說|解說|解籤|聖意|解析)$/.test(key)) explanation = val;
        else if (/^(給你的緣分提醒|給你的小提醒|緣分提醒|小提醒|提醒|建議|備註)$/.test(key)) reminder = val;
        else extraFields.push({ label: key, value: val });
      }

      if (!lotNumber && !poem) continue;
      result.push({
        lotNumber: lotNumber || '第 ' + r + ' 籤',
        luck,
        title,
        poem: poem || '（尚未填寫詩句）',
        explanation,
        reminder,
        extraFields,
      });
    }
    return result;
  }

  let toastTimer = null;
  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2400);
  }

  /* ============================================================================
   * 可愛天然竹頭杯切換（陽面 block-yang.png / 陰面 block-yin.png）
   * ============================================================================ */
  const BLOCK_IMG_YANG = './block-yang.png?v=20261214v';
  const BLOCK_IMG_YIN = './block-yin.png?v=20261214v';

  function renderMoonBlock(imgEl, isFlat) {
    if (!imgEl) return;
    imgEl.src = isFlat ? BLOCK_IMG_YANG : BLOCK_IMG_YIN;
    imgEl.alt = isFlat ? '陽面（平）竹頭筊杯' : '陰面（凸）竹頭筊杯';
  }

  /* ============================================================================
   * 介面切換與各階段互動流程
   * ============================================================================ */
  function clearPendingTransition() {
    if (state.transitionTimer) {
      clearTimeout(state.transitionTimer);
      state.transitionTimer = null;
    }
  }

  function setStage(stageNum) {
    clearPendingTransition();
    state.stage = stageNum;
    Object.keys(el.stages).forEach((key) => {
      el.stages[key].hidden = Number(key) !== stageNum;
    });
    el.stepNodes.forEach((node) => {
      const s = Number(node.dataset.step);
      node.classList.toggle('active', s === stageNum);
      node.classList.toggle('done', s < stageNum);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function enterPrayStage() {
    clearPendingTransition();
    state.isAnimating = false;
    setStage(1);
  }

  function enterDrawStage() {
    clearPendingTransition();
    state.isAnimating = false;
    state.currentFortune = null;
    state.shengCount = 0;
    state.unlockedByThreeSheng = false;

    el.drawTopicBadge.textContent = '🏮 誠心求籤';
    el.totalLotCount.textContent = String(state.fortunes.length);
    el.stage2Desc.textContent = '點擊下方紅木籤筒或按鈕，心中持續默念你想請示的事情，靜待靈籤躍出。';

    el.tubeWrapper.classList.remove('shaking');
    el.risingStick.classList.remove('revealed');
    el.drawnCallout.hidden = true;
    el.shakeTubeBtn.hidden = false;
    el.shakeTubeBtn.disabled = false;
    el.shakeTubeBtn.textContent = '🎋 搖動籤筒抽籤';

    setStage(2);
  }

  function performTubeDraw() {
    if (state.isAnimating || state.fortunes.length === 0) return;
    clearPendingTransition();
    state.isAnimating = true;

    el.risingStick.classList.remove('revealed');
    el.drawnCallout.hidden = true;
    el.shakeTubeBtn.hidden = false;
    el.shakeTubeBtn.disabled = true;
    el.shakeTubeBtn.textContent = '🎋 誠心搖籤中…';

    el.tubeWrapper.classList.add('shaking');
    SoundFX.playTubeShake();

    const picked = state.fortunes[Math.floor(Math.random() * state.fortunes.length)];
    state.currentFortune = picked;
    state.shengCount = 0;
    state.unlockedByThreeSheng = false;

    state.transitionTimer = setTimeout(() => {
      el.tubeWrapper.classList.remove('shaking');
      // 像真實廟宇一樣在竹籤上顯示「第幾首」，但籤詩內容須連擲三聖筊才解鎖！
      el.risingStickText.textContent = picked.lotNumber;
      el.risingStick.classList.add('revealed');
      SoundFX.playStickPop();

      el.drawnLotTitle.textContent = picked.lotNumber;
      el.drawnCallout.hidden = false;
      el.shakeTubeBtn.hidden = true;

      // 抽中後短暫顯示第幾首，隨即自動跳轉到擲筊請示畫面
      state.transitionTimer = setTimeout(() => {
        state.isAnimating = false;
        enterCastStage();
      }, 950);
    }, 1050);
  }

  function renderShengProgress() {
    el.shengDotsContainer.replaceChildren();
    for (let i = 0; i < state.requiredSheng; i++) {
      const dot = document.createElement('span');
      dot.className = 'sheng-dot' + (i < state.shengCount ? ' filled' : '');
      el.shengDotsContainer.appendChild(dot);
    }
  }

  function enterCastStage() {
    if (!state.currentFortune) return;
    state.shengCount = 0;
    state.unlockedByThreeSheng = false;
    el.castLotBadge.textContent = '🎋 請示中：' + state.currentFortune.lotNumber;
    el.stage3GoalDesc.textContent =
      '請在心中請示月老星君：「請問『' +
      state.currentFortune.lotNumber +
      '』是您要賜給我的籤嗎？」連續擲出 ' +
      state.requiredSheng +
      ' 個聖筊才揭曉籤詩！';

    renderShengProgress();
    renderMoonBlock(el.leftBlockImg, true);
    renderMoonBlock(el.rightBlockImg, false);
    el.leftFaceTag.textContent = '陽面（平）';
    el.rightFaceTag.textContent = '陰面（凸）';

    el.castResultTitle.className = 'cast-result-title';
    el.castResultTitle.textContent = '準備擲筊請示';
    el.castResultDesc.textContent = '一平一凸為「聖筊」、兩平為「笑筊」、兩凸為「陰筊」。';

    el.castBlocksBtn.hidden = false;
    el.castBlocksBtn.disabled = false;
    el.castBlocksBtn.textContent = '🌙 誠心擲筊';
    el.revealPoemBtn.hidden = true;
    el.backToTubeBtn.hidden = false;
    el.backToTubeBtn.className = 'btn-secondary';
    el.backToTubeBtn.textContent = '🎋 放回籤筒重抽';

    setStage(3);
  }

  function performCastBlocks() {
    if (state.isAnimating || !state.currentFortune) return;
    clearPendingTransition();
    state.isAnimating = true;

    el.castBlocksBtn.disabled = true;
    el.castBlocksBtn.textContent = '🌙 擲筊請示中…';
    el.castResultTitle.className = 'cast-result-title';
    el.castResultTitle.textContent = '筊杯落下中…';
    el.castResultDesc.textContent = '靜心等待神明回應…';

    // 觸發 3D 翻轉動畫（強制 reflow 以便連續重播）
    el.leftBlockSlot.classList.remove('tossing-left');
    el.rightBlockSlot.classList.remove('tossing-right');
    void el.leftBlockSlot.offsetWidth;
    el.leftBlockSlot.classList.add('tossing-left');
    el.rightBlockSlot.classList.add('tossing-right');
    SoundFX.playMoonBlocksClack();

    // 真實物理機率：一平一凸 50% 聖筊、兩平 25% 笑筊、兩凸 25% 陰筊
    const leftIsFlat = Math.random() < 0.5;
    const rightIsFlat = Math.random() < 0.5;
    const outcome = leftIsFlat !== rightIsFlat ? 'SHENG' : leftIsFlat ? 'XIAO' : 'YIN';

    state.transitionTimer = setTimeout(() => {
      renderMoonBlock(el.leftBlockImg, leftIsFlat);
      renderMoonBlock(el.rightBlockImg, rightIsFlat);
      el.leftFaceTag.textContent = leftIsFlat ? '陽面（平）' : '陰面（凸）';
      el.rightFaceTag.textContent = rightIsFlat ? '陽面（平）' : '陰面（凸）';

      if (outcome === 'SHENG') {
        state.shengCount += 1;
        renderShengProgress();
        SoundFX.playAuspiciousChime();

        if (state.shengCount >= state.requiredSheng) {
          state.unlockedByThreeSheng = true;
          const wonFortune = state.currentFortune;
          el.castLotBadge.textContent = '✨ 三聖筊圓滿・賜下「' + wonFortune.lotNumber + '」';
          el.castResultTitle.className = 'cast-result-title sheng';
          el.castResultTitle.textContent = '🌗 連得 ' + state.shengCount + ' 聖筊！圓滿賜籤';
          el.castResultDesc.textContent =
            '月老星君已應允賜下「' + wonFortune.lotNumber + '」，正在為您呈上完整籤詩…';
          el.castBlocksBtn.hidden = true;
          el.revealPoemBtn.hidden = true;
          el.backToTubeBtn.hidden = true;

          // 短暫呈現第三聖筊與清磬聲後，直接自動跳轉揭曉這支靈籤！
          state.transitionTimer = setTimeout(() => {
            state.isAnimating = false;
            showFortuneResult(wonFortune, false);
          }, 1150);
          return;
        } else {
          const remain = state.requiredSheng - state.shengCount;
          el.castResultTitle.className = 'cast-result-title sheng';
          el.castResultTitle.textContent = '🌗 聖筊！（' + state.shengCount + ' / ' + state.requiredSheng + '）';
          el.castResultDesc.textContent =
            '好兆頭！還差 ' + remain + ' 個聖筊就能領取「' + state.currentFortune.lotNumber + '」，請繼續擲筊。';
          el.castBlocksBtn.disabled = false;
          el.castBlocksBtn.textContent = '🌙 繼續擲第 ' + (state.shengCount + 1) + ' 筊';
        }
        state.isAnimating = false;
      } else {
        const isXiao = outcome === 'XIAO';
        const prevLot = state.currentFortune.lotNumber;
        state.shengCount = 0;
        state.unlockedByThreeSheng = false;
        renderShengProgress();
        el.castResultTitle.className = 'cast-result-title ' + (isXiao ? 'xiao' : 'yin');
        el.castResultTitle.textContent = isXiao ? '🌕 笑筊（兩面皆平）' : '🌑 陰筊・蓋杯（兩面皆凸）';
        el.castResultDesc.textContent = isXiao
          ? '神明微笑不語，表示「' + prevLot + '」尚未契合此問，即將自動返回籤筒重新抽籤…'
          : '神明指示「' + prevLot + '」並非對應此問，即將自動返回籤筒重新抽籤…';
        el.castBlocksBtn.hidden = true;
        el.backToTubeBtn.textContent = '🎋 立即返回籤筒重抽';
        el.backToTubeBtn.className = 'btn-primary';

        // 短暫顯示笑筊／陰筊結果後，自動跳回抽籤畫面
        state.transitionTimer = setTimeout(() => {
          state.isAnimating = false;
          enterDrawStage();
          showToast(isXiao ? '🌕 笑筊，請重新誠心抽籤' : '🌑 陰筊，請重新誠心抽籤');
        }, 1350);
      }
    }, 920);
  }

  function showFortuneResult(fortune, isAdminPreview) {
    if (!isAdminPreview && !state.unlockedByThreeSheng) {
      showToast('須連續擲出三個聖筊才能揭曉靈籤喔！');
      return;
    }
    state.currentFortune = fortune;
    const theme = getLuckTheme(fortune.luck);

    el.resultBanner.style.background = 'linear-gradient(135deg, ' + theme.bannerBg + ' 0%, ' + theme.bannerBg2 + ' 100%)';
    el.resultTempleName.textContent = CONFIG.templeName;

    if (fortune.luck) {
      el.resultLuckBadge.hidden = false;
      el.resultLuckBadge.textContent = fortune.luck;
      el.resultLuckBadge.style.background = theme.badgeBg;
    } else {
      el.resultLuckBadge.textContent = '';
      el.resultLuckBadge.hidden = true;
    }

    el.resultLotNumber.textContent = fortune.lotNumber;
    if (fortune.title) {
      el.resultStoryTitle.hidden = false;
      el.resultStoryTitle.textContent = '【' + fortune.title + '】';
    } else {
      el.resultStoryTitle.textContent = '';
      el.resultStoryTitle.hidden = true;
    }

    // 籤詩詩句（傳統由右至左直列、墨黑色字體）
    el.resultPoemPlaque.replaceChildren();
    const verticalWrap = document.createElement('div');
    verticalWrap.className = 'poem-vertical-wrap';
    splitPoemLines(fortune.poem).forEach((line) => {
      const p = document.createElement('p');
      p.className = 'poem-verse';
      p.textContent = line;
      verticalWrap.appendChild(p);
    });
    el.resultPoemPlaque.appendChild(verticalWrap);

    // 感情籤意
    if (fortune.explanation) {
      el.resultMeaningBlock.hidden = false;
      el.resultMeaningHeading.style.color = theme.accent;
      el.resultExplanation.textContent = fortune.explanation;
    } else {
      el.resultMeaningBlock.hidden = true;
    }

    // 分項感情指引（動態支援任何試算表欄位）
    el.resultAspectsGrid.replaceChildren();
    if (fortune.extraFields && fortune.extraFields.length > 0) {
      el.resultAspectsGrid.hidden = false;
      fortune.extraFields.forEach((field) => {
        const card = document.createElement('div');
        card.className = 'aspect-card';

        const nameEl = document.createElement('span');
        nameEl.className = 'aspect-name';
        nameEl.style.color = theme.accent;
        nameEl.textContent = field.label;

        const valEl = document.createElement('span');
        valEl.textContent = field.value;

        card.appendChild(nameEl);
        card.appendChild(valEl);
        el.resultAspectsGrid.appendChild(card);
      });
    } else {
      el.resultAspectsGrid.hidden = true;
    }

    // 緣分提醒
    if (fortune.reminder) {
      el.resultReminder.hidden = false;
      el.resultReminder.textContent = '🏮 ' + fortune.reminder;
    } else {
      el.resultReminder.hidden = true;
    }

    // 恢復重抽按鈕樣式
    el.backToTubeBtn.className = 'btn-secondary';
    el.backToTubeBtn.textContent = '🎋 放回籤筒重抽';

    setStage(4);
  }

  /* ============================================================================
   * 高解析精美籤詩 PNG 圖卡繪製器（純 Canvas 2D，不依賴任何外部套件）
   * ============================================================================ */
  function wrapCjkLines(ctx, text, maxWidth) {
    const paragraphs = String(text || '').replace(/\r\n/g, '\n').split('\n');
    const lines = [];
    paragraphs.forEach((para) => {
      if (!para) {
        lines.push('');
        return;
      }
      let current = '';
      for (const ch of Array.from(para)) {
        const test = current + ch;
        if (ctx.measureText(test).width > maxWidth && current.length > 0) {
          lines.push(current);
          current = ch;
        } else {
          current = test;
        }
      }
      if (current) lines.push(current);
    });
    return lines;
  }

  function drawRoundedRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function generateFortunePng(fortune) {
    const W = 1080;
    const PAD = 74;
    const INNER_W = W - PAD * 2;
    const theme = getLuckTheme(fortune.luck);
    const serifFont = '"Songti TC", "Noto Serif TC", "PMingLiU", Georgia, serif';
    const sansFont = '-apple-system, BlinkMacSystemFont, "PingFang TC", "Noto Sans TC", sans-serif';

    // 先用離屏 canvas 量測總高度，保證內容再多也不會被裁切！
    const measureCanvas = document.createElement('canvas');
    const mctx = measureCanvas.getContext('2d');

    const poemLines = splitPoemLines(fortune.poem);
    const maxPoemChars = poemLines.reduce((m, s) => Math.max(m, Array.from(s).length), 7);
    const poemCharStep = 60;
    const plaqueH = 96 + maxPoemChars * poemCharStep;
    const prayerSummary = '🙏 誠心呼請樂成宮月老星君・祈求良緣指引';
    mctx.font = '700 26px ' + sansFont;
    const prayerLines = wrapCjkLines(mctx, prayerSummary, INNER_W - 60);
    const prayerBoxH = Math.max(64, 28 + prayerLines.length * 36);

    mctx.font = '400 32px ' + sansFont;
    const explanationLines = fortune.explanation ? wrapCjkLines(mctx, fortune.explanation, INNER_W - 76) : [];

    mctx.font = '400 29px ' + sansFont;
    const measuredAspects = (fortune.extraFields || []).map((f) => ({
      label: f.label,
      lines: wrapCjkLines(mctx, f.value, INNER_W - 240),
    }));

    mctx.font = '600 30px ' + sansFont;
    const reminderLines = fortune.reminder ? wrapCjkLines(mctx, '🏮 ' + fortune.reminder, INNER_W - 96) : [];

    let totalH = 440; // 頂部紅金橫幅 + 外框留白
    totalH += prayerBoxH + 28; // 祈願條
    totalH += plaqueH + 46; // 直排詩箋框
    if (explanationLines.length > 0) {
      totalH += 68 + explanationLines.length * 48 + 34;
    }
    if (measuredAspects.length > 0) {
      totalH += 36;
      measuredAspects.forEach((a) => {
        totalH += Math.max(1, a.lines.length) * 44 + 44;
      });
      totalH += 16;
    }
    if (reminderLines.length > 0) {
      totalH += 44 + reminderLines.length * 44 + 44;
    }
    totalH += 130; // 底部日期與落款印章
    totalH = Math.max(1460, totalH);

    const canvas = document.createElement('canvas');
    canvas.width = W;
    canvas.height = totalH;
    const ctx = canvas.getContext('2d');

    // 1. 宣紙溫潤底色
    const bgGrad = ctx.createLinearGradient(0, 0, 0, totalH);
    bgGrad.addColorStop(0, '#FBF6EC');
    bgGrad.addColorStop(0.5, '#F8F1E3');
    bgGrad.addColorStop(1, '#F2E7D2');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, totalH);

    // 2. 雙層金線外框
    ctx.strokeStyle = '#C99A44';
    ctx.lineWidth = 4;
    drawRoundedRect(ctx, 32, 32, W - 64, totalH - 64, 28);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(201, 154, 68, 0.45)';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, 48, 48, W - 96, totalH - 96, 20);
    ctx.stroke();

    // 3. 頂部宮廟橫幅
    const bannerX = PAD;
    const bannerY = 76;
    const bannerH = 290;
    const bannerGrad = ctx.createLinearGradient(bannerX, bannerY, bannerX + INNER_W, bannerY + bannerH);
    bannerGrad.addColorStop(0, theme.bannerBg);
    bannerGrad.addColorStop(1, theme.bannerBg2);
    ctx.fillStyle = bannerGrad;
    drawRoundedRect(ctx, bannerX, bannerY, INNER_W, bannerH, 22);
    ctx.fill();

    // 橫幅內金線框
    ctx.strokeStyle = 'rgba(229, 195, 122, 0.55)';
    ctx.lineWidth = 2;
    drawRoundedRect(ctx, bannerX + 14, bannerY + 14, INNER_W - 28, bannerH - 28, 15);
    ctx.stroke();

    // 宮廟名稱
    ctx.fillStyle = '#F6DFB0';
    ctx.font = '700 28px ' + serifFont;
    ctx.textAlign = 'center';
    ctx.fillText(CONFIG.templeName + ' ・ ' + CONFIG.subtitle, W / 2, bannerY + 66);

    // 籤號大字
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 72px ' + serifFont;
    ctx.fillText(fortune.lotNumber, W / 2, bannerY + 165);

    // 標題典故
    if (fortune.title) {
      ctx.fillStyle = 'rgba(255, 248, 232, 0.92)';
      ctx.font = '600 34px ' + serifFont;
      ctx.fillText('【' + fortune.title + '】', W / 2, bannerY + 232);
    }

    // 右上角吉凶朱金印章
    if (fortune.luck) {
      const badgeW = Math.max(118, fortune.luck.length * 36 + 44);
      const badgeH = 54;
      const bx = bannerX + INNER_W - badgeW - 30;
      const by = bannerY + 30;
      ctx.fillStyle = theme.badgeBg;
      drawRoundedRect(ctx, bx, by, badgeW, badgeH, 10);
      ctx.fill();
      ctx.strokeStyle = 'rgba(255,248,232,0.85)';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '800 30px ' + serifFont;
      ctx.textAlign = 'center';
      ctx.fillText(fortune.luck, bx + badgeW / 2, by + 38);
    }

    let y = bannerY + bannerH + 34;

    // 4. 祈願條（有填就自動換行顯示，沒填就顯示簡潔祈願語）
    ctx.fillStyle = '#FDF4F2';
    drawRoundedRect(ctx, PAD, y, INNER_W, prayerBoxH, 14);
    ctx.fill();
    ctx.strokeStyle = 'rgba(150, 32, 35, 0.22)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#7A1B1E';
    ctx.font = '700 26px ' + sansFont;
    ctx.textAlign = 'center';
    prayerLines.forEach((line, idx) => {
      ctx.fillText(line, W / 2, y + 40 + idx * 36);
    });
    y += prayerBoxH + 28;

    // 5. 中央直排詩箋框（由右至左直列、墨黑色書法字體）
    ctx.fillStyle = '#F5ECDC';
    drawRoundedRect(ctx, PAD, y, INNER_W, plaqueH, 18);
    ctx.fill();
    ctx.strokeStyle = '#DFC9A1';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.fillStyle = '#1C1714';
    ctx.font = '700 46px ' + serifFont;
    ctx.textAlign = 'center';
    const colCount = Math.max(1, poemLines.length);
    const colSpacing = Math.min(132, Math.floor((INNER_W - 140) / colCount));
    const totalColsSpan = (colCount - 1) * colSpacing;
    const rightMostX = W / 2 + totalColsSpan / 2;
    const topCharY = y + 86;

    poemLines.forEach((line, colIdx) => {
      const x = rightMostX - colIdx * colSpacing;
      const chars = Array.from(line);
      chars.forEach((ch, rowIdx) => {
        ctx.fillText(ch, x, topCharY + rowIdx * poemCharStep);
      });
    });
    y += plaqueH + 46;

    // 6. 感情籤意
    if (explanationLines.length > 0) {
      ctx.textAlign = 'left';
      ctx.fillStyle = theme.accent;
      ctx.font = '800 34px ' + serifFont;
      ctx.fillText('📜 意解', PAD + 14, y);
      y += 48;

      ctx.fillStyle = '#2B2019';
      ctx.font = '400 31px ' + sansFont;
      explanationLines.forEach((line) => {
        ctx.fillText(line, PAD + 14, y);
        y += 48;
      });
      y += 24;
    }

    // 7. 分項指引
    if (measuredAspects.length > 0) {
      ctx.strokeStyle = '#DFCFAF';
      ctx.setLineDash([8, 8]);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(PAD, y);
      ctx.lineTo(PAD + INNER_W, y);
      ctx.stroke();
      ctx.setLineDash([]);
      y += 32;

      measuredAspects.forEach((item) => {
        const boxH = Math.max(1, item.lines.length) * 44 + 32;
        ctx.fillStyle = '#FFFDF8';
        drawRoundedRect(ctx, PAD, y, INNER_W, boxH, 14);
        ctx.fill();
        ctx.strokeStyle = '#EAE0CC';
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.textAlign = 'left';
        ctx.fillStyle = theme.accent;
        ctx.font = '800 30px ' + serifFont;
        ctx.fillText(item.label, PAD + 26, y + 48);

        ctx.fillStyle = '#2B2019';
        ctx.font = '400 29px ' + sansFont;
        item.lines.forEach((line, i) => {
          ctx.fillText(line, PAD + 190, y + 48 + i * 44);
        });
        y += boxH + 14;
      });
      y += 14;
    }

    // 8. 緣分提醒緞帶
    if (reminderLines.length > 0) {
      const remH = 38 + reminderLines.length * 44;
      ctx.fillStyle = '#FBF0D3';
      drawRoundedRect(ctx, PAD, y, INNER_W, remH, 16);
      ctx.fill();
      ctx.strokeStyle = '#E0BE74';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#6E490D';
      ctx.font = '700 30px ' + sansFont;
      reminderLines.forEach((line, i) => {
        ctx.fillText(line, W / 2, y + 46 + i * 44);
      });
      y += remH + 34;
    }

    // 9. 底部日期與朱紅落款方印
    const now = new Date();
    const dateStr =
      now.getFullYear() +
      ' 年 ' +
      (now.getMonth() + 1) +
      ' 月 ' +
      now.getDate() +
      ' 日　求得此籤';

    ctx.textAlign = 'left';
    ctx.fillStyle = '#8A7868';
    ctx.font = '500 24px ' + sansFont;
    ctx.fillText(dateStr, PAD + 8, totalH - 84);

    // 落款方印
    const sealSize = 72;
    const sx = W - PAD - sealSize;
    const sy = totalH - 128;
    ctx.fillStyle = '#962023';
    drawRoundedRect(ctx, sx, sy, sealSize, sealSize, 10);
    ctx.fill();
    ctx.strokeStyle = '#E5C37A';
    ctx.lineWidth = 2;
    ctx.stroke();

    const sealChars = Array.from((CONFIG.sealText || '姻緣靈籤').slice(0, 4));
    ctx.fillStyle = '#FFF8EA';
    ctx.font = '700 24px ' + serifFont;
    ctx.textAlign = 'center';
    ctx.fillText((sealChars[0] || '') + (sealChars[1] || ''), sx + sealSize / 2, sy + 31);
    ctx.fillText((sealChars[2] || '') + (sealChars[3] || ''), sx + sealSize / 2, sy + 60);

    return canvas;
  }

  function handleExportPng() {
    if (!state.currentFortune) return;
    const canvas = generateFortunePng(state.currentFortune);
    const filename =
      CONFIG.templeName + '_' + state.currentFortune.lotNumber.replace(/\s+/g, '') + '.png';

    if (canvas.toBlob) {
      canvas.toBlob((blob) => {
        if (!blob) return;
        if (state.pngBlobUrl) URL.revokeObjectURL(state.pngBlobUrl);
        state.pngBlobUrl = URL.createObjectURL(blob);
        el.pngPreviewImg.src = state.pngBlobUrl;
        el.pngDownloadLink.href = state.pngBlobUrl;
        el.pngDownloadLink.download = filename;
        el.pngDialog.showModal();
      }, 'image/png');
    } else {
      const dataUrl = canvas.toDataURL('image/png');
      el.pngPreviewImg.src = dataUrl;
      el.pngDownloadLink.href = dataUrl;
      el.pngDownloadLink.download = filename;
      el.pngDialog.showModal();
    }
  }

  function handleCopyText() {
    const f = state.currentFortune;
    if (!f) return;
    const parts = [
      '🏮 ' + CONFIG.templeName + '｜' + f.lotNumber + (f.luck ? '（' + f.luck + '）' : '') + (f.title ? '【' + f.title + '】' : ''),
      '',
      splitPoemLines(f.poem).join('\n'),
    ];
    if (f.explanation) parts.push('', '📜 意解：' + f.explanation);
    (f.extraFields || []).forEach((x) => parts.push('• ' + x.label + '：' + x.value));
    if (f.reminder) parts.push('', '✨ ' + f.reminder);

    const text = parts.join('\n');
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(text)
        .then(() => showToast('已複製籤詩文字，可直接貼給朋友！'))
        .catch(() => showToast('複製失敗，請手動選取文字'));
    } else {
      showToast('瀏覽器不支援自動複製，請直接長按圖卡儲存');
    }
  }

  /* ============================================================================
   * 管理員本機 CSV 預覽面板
   * ============================================================================ */
  function renderAdminList() {
    el.adminStatus.textContent =
      '目前資料來源：' + state.dataSourceLabel + '（共 ' + state.fortunes.length + ' 支靈籤）';
    el.adminFortuneList.replaceChildren();

    state.fortunes.forEach((f) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'admin-fortune-item';

      const top = document.createElement('div');
      top.style.fontWeight = '800';
      top.style.fontSize = '13.5px';
      top.style.color = '#6f1417';
      top.textContent = f.lotNumber + (f.luck ? ' · ' + f.luck : '');

      const sub = document.createElement('div');
      sub.style.fontSize = '12px';
      sub.style.color = '#645244';
      sub.style.whiteSpace = 'nowrap';
      sub.style.overflow = 'hidden';
      sub.style.textOverflow = 'ellipsis';
      sub.textContent = f.title || splitPoemLines(f.poem)[0] || '點擊預覽';

      btn.appendChild(top);
      btn.appendChild(sub);

      btn.addEventListener('click', () => {
        el.adminDialog.close();
        showFortuneResult(f, true);
      });

      el.adminFortuneList.appendChild(btn);
    });
  }

  function handleAdminCsvFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const parsed = parseFortunesFromCsv(String(reader.result || ''));
      if (parsed.length === 0) {
        showToast('CSV 沒有讀到有效籤詩，請確認標題包含「籤號」與「籤詩」');
        return;
      }
      state.fortunes = parsed;
      state.dataSourceLabel = '本機測試檔「' + file.name + '」';
      renderAdminList();
      showToast('✅ 已載入 ' + parsed.length + ' 支你的籤詩！');
    };
    reader.readAsText(file, 'utf-8');
  }

  /* ============================================================================
   * 啟動與資料載入（網站自動讀 fortunes.csv；本機雙擊無痛使用內建範本）
   * ============================================================================ */
  async function loadInitialFortunes() {
    try {
      if (location.protocol !== 'file:') {
        const res = await fetch(CONFIG.csvPath, { cache: 'no-cache' });
        if (res.ok) {
          const text = await res.text();
          const parsed = parseFortunesFromCsv(text);
          if (parsed.length > 0) {
            state.fortunes = parsed;
            state.dataSourceLabel = CONFIG.csvPath;
            return;
          }
        }
      }
    } catch (_) {
      // 本機 file:// 模式或讀取失敗時自動改用內建備援籤詩，完全不報錯也不卡頓
    }
    state.fortunes = FALLBACK_FORTUNES.slice();
    state.dataSourceLabel = '內建 40 首完整月老靈籤（上架網站後亦會同步讀取 fortunes.csv）';
  }

  function applyPrayBackground(imageUrl) {
    if (!imageUrl) return;
    const probe = new Image();
    probe.onload = () => {
      el.prayPhotoBg.style.backgroundImage = 'url("' + imageUrl.replace(/"/g, '\\"') + '")';
    };
    probe.src = imageUrl;
  }

  function applyConfigToUi() {
    document.title = CONFIG.templeName + '｜' + CONFIG.subtitle;
    el.siteTitle.textContent = CONFIG.templeName;
    el.siteSubtitle.textContent = CONFIG.subtitle;
    el.footerNote.textContent = CONFIG.footerNote;

    if (CONFIG.prayLeadText) {
      el.prayHeading.textContent = CONFIG.prayLeadText;
    }
    if (Array.isArray(CONFIG.prayLines) && CONFIG.prayLines.length > 0) {
      el.prayMantraBox.replaceChildren();
      CONFIG.prayLines.forEach((line) => {
        const p = document.createElement('p');
        p.className = 'pray-mantra-line';
        p.textContent = line;
        el.prayMantraBox.appendChild(p);
      });
    }
    if (CONFIG.prayBgImage) {
      applyPrayBackground(CONFIG.prayBgImage);
    }

    const sealChars = Array.from((CONFIG.sealText || '姻緣靈籤').slice(0, 4));
    el.sealText.replaceChildren();
    el.sealText.appendChild(document.createTextNode((sealChars[0] || '') + (sealChars[1] || '')));
    el.sealText.appendChild(document.createElement('br'));
    el.sealText.appendChild(document.createTextNode((sealChars[2] || '') + (sealChars[3] || '')));

    const params = new URLSearchParams(location.search);
    const shouldShowAdmin = CONFIG.showAdminTools || params.get('preview') === '1';
    el.openAdminBtn.hidden = !shouldShowAdmin;

    updateBgmButton();
  }

  function updateBgmButton() {
    el.bgmToggleBtn.textContent = AmbientBGM.enabled ? '🎵 音樂開' : '🔇 音樂關';
    el.bgmToggleBtn.setAttribute('aria-pressed', String(AmbientBGM.enabled));
  }

  function bindEvents() {
    // 手機瀏覽器安全政策：保留輕量互動監聽（絕不永久移除！），
    // 無論是剛開 App、還是切換出去再回來被 iOS 暫停，只要碰一下螢幕或按鈕就會立刻恢復播放！
    const unlockBgmOnGesture = (e) => {
      if (e && e.target && e.target.closest && e.target.closest('#bgmToggleBtn')) {
        return;
      }
      if (AmbientBGM.enabled && !AmbientBGM.isActuallyPlaying()) {
        AmbientBGM.start();
      }
    };
    document.addEventListener('click', unlockBgmOnGesture);
    document.addEventListener('touchend', unlockBgmOnGesture, { passive: true });
    document.addEventListener('keydown', unlockBgmOnGesture);

    // 切換分頁或鎖屏時自動暫停，切回畫面先嘗試續播（若 iOS 擋住則下一下觸碰自動接手）
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (AmbientBGM.isActuallyPlaying()) {
          AmbientBGM.pausedByHidden = true;
          AmbientBGM.stop();
        }
      } else if (AmbientBGM.pausedByHidden && AmbientBGM.enabled) {
        AmbientBGM.pausedByHidden = false;
        AmbientBGM.start();
      }
    });
    window.addEventListener('pageshow', () => {
      if (AmbientBGM.enabled && !AmbientBGM.isActuallyPlaying()) {
        AmbientBGM.start();
      }
    });

    el.bgmToggleBtn.addEventListener('click', () => {
      AmbientBGM.toggle();
      updateBgmButton();
      showToast(AmbientBGM.enabled ? '🎵 已開啟古風背景音樂' : '🔇 已關閉背景音樂');
    });

    el.soundToggleBtn.addEventListener('click', () => {
      SoundFX.enabled = !SoundFX.enabled;
      el.soundToggleBtn.textContent = SoundFX.enabled ? '🔊 音效開' : '🔇 音效關';
      el.soundToggleBtn.setAttribute('aria-pressed', String(SoundFX.enabled));
      if (SoundFX.enabled) SoundFX.playWoodClick(0, 820, 0.14);
    });

    el.prayDoneToDrawBtn.addEventListener('click', enterDrawStage);
    el.shakeTubeBtn.addEventListener('click', performTubeDraw);
    el.tubeWrapper.addEventListener('click', () => {
      if (!state.isAnimating) performTubeDraw();
    });
    el.tubeWrapper.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && !state.isAnimating) {
        e.preventDefault();
        performTubeDraw();
      }
    });

    el.backToPrayBtn.addEventListener('click', enterPrayStage);

    el.castBlocksBtn.addEventListener('click', performCastBlocks);
    el.revealPoemBtn.addEventListener('click', () => {
      if (state.currentFortune && state.unlockedByThreeSheng) {
        showFortuneResult(state.currentFortune, false);
      }
    });
    el.backToTubeBtn.addEventListener('click', enterDrawStage);

    el.downloadPngBtn.addEventListener('click', handleExportPng);
    el.copyTextBtn.addEventListener('click', handleCopyText);
    el.restartBtn.addEventListener('click', () => {
      state.currentFortune = null;
      state.shengCount = 0;
      state.unlockedByThreeSheng = false;
      setStage(1);
    });

    // 管理員預覽 Dialog
    el.openAdminBtn.addEventListener('click', () => {
      renderAdminList();
      el.adminDialog.showModal();
    });
    el.adminCsvDrop.addEventListener('click', () => el.adminCsvInput.click());
    el.adminCsvDrop.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.adminCsvInput.click();
      }
    });
    el.adminCsvDrop.addEventListener('dragover', (e) => {
      e.preventDefault();
      el.adminCsvDrop.classList.add('dragover');
    });
    el.adminCsvDrop.addEventListener('dragleave', () => el.adminCsvDrop.classList.remove('dragover'));
    el.adminCsvDrop.addEventListener('drop', (e) => {
      e.preventDefault();
      el.adminCsvDrop.classList.remove('dragover');
      handleAdminCsvFile(e.dataTransfer.files[0]);
    });
    el.adminCsvInput.addEventListener('change', (e) => {
      handleAdminCsvFile(e.target.files[0]);
      e.target.value = '';
    });

    el.adminBgDrop.addEventListener('click', () => el.adminBgInput.click());
    el.adminBgDrop.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        el.adminBgInput.click();
      }
    });
    el.adminBgInput.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const objUrl = URL.createObjectURL(file);
      el.prayPhotoBg.style.backgroundImage = 'url("' + objUrl + '")';
      el.adminDialog.close();
      enterPrayStage();
      showToast('✅ 已套用背景照片預覽！正式上架請存成 yuelao-bg.jpg');
      e.target.value = '';
    });

    // Dialog 關閉按鈕與點遮罩關閉
    document.querySelectorAll('[data-close-dialog]').forEach((btn) => {
      btn.addEventListener('click', () => btn.closest('dialog').close());
    });
    [el.adminDialog, el.pngDialog, el.installDialog].forEach((dlg) => {
      dlg.addEventListener('click', (e) => {
        if (e.target === dlg) dlg.close();
      });
    });

    // 防止 iOS / 手機 App 模式下誤觸連點兩下或雙指縮放，同時保留按鈕正常快速連點
    document.addEventListener('dblclick', (e) => e.preventDefault(), { passive: false });
    document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });

    // PWA 手機 App 安裝按鈕與 Service Worker 離線快取註冊
    setupPwaInstall();
  }

  function setupPwaInstall() {
    let deferredPrompt = null;
    const isStandalone =
      window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;

    // 已經從手機主畫面以 App 方式開啟時，自動隱藏安裝按鈕
    if (isStandalone && el.installAppBtn) {
      el.installAppBtn.hidden = true;
    }

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      if (el.installAppBtn) el.installAppBtn.hidden = false;
    });

    window.addEventListener('appinstalled', () => {
      deferredPrompt = null;
      if (el.installAppBtn) el.installAppBtn.hidden = true;
      showToast('🎉 已安裝到桌面！現在可隨時離線開啟使用');
    });

    if (el.installAppBtn) {
      el.installAppBtn.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          try {
            await deferredPrompt.userChoice;
          } catch (_) {}
          deferredPrompt = null;
        } else if (el.installDialog) {
          el.installDialog.showModal();
        }
      });
    }

    // 註冊離線 Service Worker（僅在 https 或 localhost 環境執行，本機雙擊 file:// 不會報錯）
    if (
      'serviceWorker' in navigator &&
      (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')
    ) {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  async function init() {
    applyConfigToUi();
    bindEvents();
    AmbientBGM.tryAutoStart();
    await loadInitialFortunes();
  }

  init();
})();
