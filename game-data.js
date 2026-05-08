// ============================
// 《孕途同行》剧情数据
// 选择 → 后果文字 → 属性变化 → 跳转场景
// ============================

const GAME_DATA = {

  // ========== 孕妇视角 ==========
  wife: {

    // ---- 第一章：发现怀孕（孕4周）----
    w_discover: {
      chapter: "第一章·发现",
      week: "孕4周",
      bg: "#fdf6f0",
      scene: "你在卫生间盯着手里的验孕棒，两条红线清晰可见。心跳加速，脑子一片空白。",
      npc: null,
      choices: [
        {
          text: "立刻打电话告诉丈夫",
          result: "电话接通，你还没说完，声音就哽住了。沉默了几秒，丈夫说：'你等着，我现在就回来。' 一股暖意涌上心头。",
          effects: { stress: -5, relationship: +10, knowledge: 0, energy: 0 },
          next: "w_early_nausea"
        },
        {
          text: "先自己冷静，确认一下再说",
          result: "你在网上搜了两个小时，越看越紧张。激素变化、唐筛、NT……信息太多，焦虑慢慢堆积。",
          effects: { stress: +10, relationship: 0, knowledge: +5, energy: -5 },
          next: "w_early_nausea"
        },
        {
          text: "哭出来，情绪失控",
          result: "眼泪止不住。原本的计划全乱了。哭了很久，反而觉得平静了一些——这件事是真实发生的。",
          effects: { stress: -10, relationship: 0, knowledge: 0, energy: -10 },
          next: "w_early_nausea"
        }
      ]
    },

    // ---- 第二章：早孕反应（孕7周）----
    w_early_nausea: {
      chapter: "第二章·孕吐",
      week: "孕7周",
      bg: "#f0f8ff",
      scene: "清晨6点，你从床上爬起来冲向卫生间。胃里翻江倒海，什么都吐不出来，干呕到眼泪直流。丈夫还在睡觉。",
      npc: null,
      choices: [
        {
          text: "叫醒丈夫让他陪着你",
          result: "丈夫迷迷糊糊坐起来，揉着眼睛帮你拍背。虽然他什么都做不了，但不是一个人扛着，感觉好多了。",
          effects: { stress: -10, relationship: +5, energy: +5, knowledge: 0 },
          next: "w_check_choice"
        },
        {
          text: "不打扰他，自己撑过去",
          result: "你在地板上坐了二十分钟，慢慢好一点了。但心里有些委屈——他甚至不知道你每天早上这么难熬。",
          effects: { stress: +5, relationship: -5, energy: -10, knowledge: 0 },
          next: "w_check_choice"
        },
        {
          text: "喝点生姜水，用孕期应对方法",
          result: "生姜水的气味反而让你更想吐……但小口慢慢喝，真的减轻了一些。你在手机上记下了这个方法。",
          effects: { stress: -5, relationship: 0, energy: 0, knowledge: +10 },
          next: "w_check_choice"
        }
      ]
    },

    // ---- 第三章：首次产检（孕12周）----
    w_check_choice: {
      chapter: "第三章·第一次产检",
      week: "孕12周",
      bg: "#f5fff5",
      scene: "今天是建档日。你和丈夫来到产科门诊，护士递给你一叠表格，密密麻麻。叫号机显示还有28个号。",
      npc: { name: "护士小李", text: "建档需要填写个人信息、既往病史，还要做NT超声和血常规，今天至少要3个小时，做好准备哦。" },
      choices: [
        {
          text: "认真填写所有表格，仔细问护士不懂的地方",
          result: "护士耐心解释了每一项的意义。你知道了NT值正常应在3mm以下，也明白了血常规查的是什么。建档顺利完成。",
          effects: { stress: 0, relationship: 0, knowledge: +15, energy: -5 },
          next: "w_nt_result"
        },
        {
          text: "随便填，反正医生会问的",
          result: "轮到你时，医生发现既往病史漏填了，还要重新补。等待时间又长了半小时，你和丈夫都没说话。",
          effects: { stress: +10, relationship: -5, knowledge: 0, energy: -10 },
          next: "w_nt_result"
        },
        {
          text: "让丈夫帮你填，自己去排超声队",
          result: "你们分工合作，节省了一个小时。丈夫填完表格过来找你的时候，你已经快到号了。",
          effects: { stress: -10, relationship: +10, knowledge: 0, energy: +5 },
          next: "w_nt_result"
        }
      ]
    },

    // ---- 第四章：NT超声结果（孕12周+）----
    w_nt_result: {
      chapter: "第四章·NT结果",
      week: "孕12周",
      bg: "#fffaf0",
      scene: "超声报告出来了：NT值2.8mm，处于临界值（正常<3mm）。医生说需要进一步做无创DNA筛查。丈夫脸色变了。",
      npc: { name: "张医生", text: "先别紧张，2.8不代表有问题，只是需要更精确地排除染色体异常。无创DNA是抽血检查，安全无创，一周出结果。" },
      choices: [
        {
          text: "冷静接受，当场预约无创DNA",
          result: "你深呼吸，问清楚了检查费用（约1200元）和等待时间。丈夫握住你的手，你感觉自己可以应对。",
          effects: { stress: 0, knowledge: +10, relationship: +5, energy: 0 },
          next: "w_waiting_anxiety"
        },
        {
          text: "崩溃大哭，觉得一定是坏消息",
          result: "诊室里其他人侧目。丈夫手足无措。医生叫来护士，在旁边坐了很久跟你说话。等到平静下来，你已经精疲力竭了。",
          effects: { stress: -15, energy: -20, relationship: +5, knowledge: 0 },
          next: "w_waiting_anxiety"
        },
        {
          text: "质疑医生水平，要求换个人重新做超声",
          result: "换了一位医生，结果一样：2.8mm。你浪费了两个小时，内心的恐惧没有减少，反而加剧了。",
          effects: { stress: +15, energy: -15, relationship: -10, knowledge: 0 },
          next: "w_waiting_anxiety"
        }
      ]
    },

    // ---- 第五章：等待结果的一周（焦虑期）----
    w_waiting_anxiety: {
      chapter: "第五章·等待",
      week: "孕13周",
      bg: "#f8f0ff",
      scene: "等待无创DNA结果的七天，你反复刷手机查报告，失眠，做噩梦。丈夫不知道怎么帮你，沉默让空气凝固。",
      npc: null,
      choices: [
        {
          text: "找孕妈群聊天，分享彼此的焦虑",
          result: "群里有人告诉你她的NT当时是2.9，宝宝现在已经一岁了，健健康康的。你第一次睡了个好觉。",
          effects: { stress: -20, energy: +10, relationship: 0, knowledge: +5 },
          next: "w_dna_result"
        },
        {
          text: "告诉丈夫你很害怕，需要他陪你",
          result: "他当晚请了假，陪你看了一部电影，没有提报告的事。第二天你感觉，有人在身边，就不那么孤独。",
          effects: { stress: -15, relationship: +15, energy: +5, knowledge: 0 },
          next: "w_dna_result"
        },
        {
          text: "一个人扛着，继续刷焦虑帖子",
          result: "你看到了各种罕见染色体异常的案例，越来越恐惧。丈夫问你怎么了，你说没事。关系出现了一丝裂缝。",
          effects: { stress: +20, relationship: -10, energy: -15, knowledge: +5 },
          next: "w_dna_result"
        }
      ]
    },

    // ---- 第六章：无创DNA结果正常 ----
    w_dna_result: {
      chapter: "第六章·好消息",
      week: "孕14周",
      bg: "#f0fff4",
      scene: "报告来了：低风险，三条染色体均正常。你盯着屏幕，哭了出来——这次是如释重负的眼泪。",
      npc: null,
      choices: [
        {
          text: "第一时间打电话给丈夫",
          result: "'好消息！'你说。电话那头安静了一秒，然后他说：'谢天谢地。我今晚做你最喜欢吃的。'",
          effects: { stress: -10, relationship: +15, energy: +10, knowledge: 0 },
          next: "w_mid_fatigue"
        },
        {
          text: "发朋友圈分享喜悦",
          result: "点赞和祝福蜂拥而至。但婆婆突然留言：'怎么这么晚才告诉我们？' 一阵尴尬。",
          effects: { stress: +5, relationship: -5, energy: +5, knowledge: 0 },
          next: "w_mid_fatigue"
        },
        {
          text: "默默记在日记里，感恩这一关过去了",
          result: "你在日记里写道：宝宝，你第一次让我知道，等待和恐惧是爱的另一面。",
          effects: { stress: -15, energy: +10, relationship: 0, knowledge: +5 },
          next: "w_mid_fatigue"
        }
      ]
    },

    // ---- 第七章：孕中期疲惫（孕20周）----
    w_mid_fatigue: {
      chapter: "第七章·身体的重量",
      week: "孕20周",
      bg: "#fff8e1",
      scene: "肚子开始明显隆起，背部持续酸痛，晚上翻身都费劲。公司项目赶进度，你硬撑着上班，回家倒头就睡。丈夫说你最近一直不在状态。",
      npc: null,
      choices: [
        {
          text: "申请居家办公或减少加班",
          result: "HR批准了。你能在家工作，中午还能躺二十分钟。背痛减轻了，人也没那么绷着了。",
          effects: { stress: -15, energy: +20, relationship: 0, knowledge: +5 },
          next: "w_glucose_test"
        },
        {
          text: "硬撑，不想让同事觉得你用孕妇身份走特权",
          result: "一周后你在地铁上差点晕倒，被好心人扶住。医生说你轻度贫血，要补充铁剂，至少休息三天。",
          effects: { stress: +10, energy: -25, relationship: 0, knowledge: +5 },
          next: "w_glucose_test"
        },
        {
          text: "向丈夫发火，把委屈和疲惫都倒出来",
          result: "你们大吵了一架。丈夫委屈地说：'我不知道你这么累，你为什么不告诉我？'——这是你们孕期第一次真正的沟通。",
          effects: { stress: -20, energy: -5, relationship: +10, knowledge: 0 },
          next: "w_glucose_test"
        }
      ]
    },

    // ---- 第八章：糖耐量筛查（孕24周）----
    w_glucose_test: {
      chapter: "第八章·糖耐量",
      week: "孕24周",
      bg: "#f5f5ff",
      scene: "产检提示：本周需要做糖耐量测试（OGTT）。空腹12小时，喝下75g葡萄糖水，连续抽三次血。你从早上8点等到中午12点，头晕眼花，旁边丈夫不停看手机。",
      npc: { name: "护士小陈", text: "空腹值、1小时、2小时血糖任意一项超标就诊断妊娠期糖尿病，需要饮食控制，不要担心，很常见的。" },
      choices: [
        {
          text: "趁等待时间问护士妊娠期糖尿病的饮食注意事项",
          result: "护士给了你一份饮食清单，告诉你可以吃什么、要少吃什么。你发给丈夫，他默默截图保存了。",
          effects: { stress: 0, energy: 0, knowledge: +20, relationship: +5 },
          next: "w_gdm_result"
        },
        {
          text: "对丈夫一直看手机感到不满，当场说出来",
          result: "他愣了一下，放下手机说：'对不起，我不知道要做什么。'——你们第一次谈到了'他在产检中能做什么'。",
          effects: { stress: -10, relationship: +15, energy: 0, knowledge: 0 },
          next: "w_gdm_result"
        },
        {
          text: "忍着不说，自己熬",
          result: "等到最后一管血抽完，你累到没力气说话。回家路上两个人沉默，各自憋着一肚子话。",
          effects: { stress: +10, relationship: -10, energy: -15, knowledge: 0 },
          next: "w_gdm_result"
        }
      ]
    },

    // ---- 第九章：糖耐结果（两条路）----
    w_gdm_result: {
      chapter: "第九章·结果",
      week: "孕25周",
      bg: "#fff0f0",
      scene: "结果出来了：空腹5.3，1小时10.2（超标），确诊妊娠期糖尿病（GDM）。医生说需要饮食控制，每周监测血糖。",
      npc: { name: "张医生", text: "GDM在中国孕妇中发生率约15%，绝大多数通过饮食+运动可以控制，不影响正常分娩。关键是执行力。" },
      choices: [
        {
          text: "认真对待，当场制定饮食计划，丈夫一起参与",
          result: "你们一起查了GDM食谱，丈夫主动说以后他来做饭。两周后复查血糖，控制得很好，医生说不需要用药。",
          effects: { stress: -5, relationship: +20, knowledge: +15, energy: +5 },
          next: "w_baby_move"
        },
        {
          text: "觉得无所谓，偶尔忍不住还是吃甜食",
          result: "一个月后血糖控制不理想，医生建议加用胰岛素。你后悔没有早点认真对待。",
          effects: { stress: +20, relationship: -5, knowledge: 0, energy: -10 },
          next: "w_baby_move"
        },
        {
          text: "非常焦虑，把自己逼得很紧，每天反复测血糖",
          result: "血糖控制得很好，但你陷入了强迫性的焦虑，睡眠变差，丈夫说你最近像换了个人。",
          effects: { stress: +15, relationship: -10, knowledge: +10, energy: -15 },
          next: "w_baby_move"
        }
      ]
    },

    // ---- 第十章：胎动（孕28周）----
    w_baby_move: {
      chapter: "第十章·第一次感受到你",
      week: "孕28周",
      bg: "#fff9f0",
      scene: "今天，你清楚地感受到了胎动——不是之前那种模糊的蠕动，而是实实在在的踢打。你坐在沙发上，愣了好几秒。",
      npc: null,
      choices: [
        {
          text: "抓住丈夫的手放在肚子上",
          result: "他的手放上去，宝宝踢了一脚。他眼眶红了，说了一句：'我爱你们。'——是第一次说'你们'。",
          effects: { stress: -20, relationship: +25, energy: +10, knowledge: 0 },
          next: "w_late_insomnia"
        },
        {
          text: "自己静静感受这一刻",
          result: "你闭上眼睛，泪水流下来。那个小家伙在里面，真实地存在着。这一刻属于你们两个人。",
          effects: { stress: -25, energy: +15, relationship: 0, knowledge: 0 },
          next: "w_late_insomnia"
        },
        {
          text: "开始记录胎动次数，查标准",
          result: "你了解到标准胎动是每小时3-5次，每天应计数两次。这个知识以后很有用，但当下的感动被数字稀释了一点。",
          effects: { stress: -5, energy: 0, relationship: 0, knowledge: +15 },
          next: "w_late_insomnia"
        }
      ]
    },

    // ---- 第十一章：孕晚期失眠（孕34周）----
    w_late_insomnia: {
      chapter: "第十一章·长夜",
      week: "孕34周",
      bg: "#f0f0ff",
      scene: "肚子大得压迫膀胱，每晚起夜五六次。翻身需要费很大力气。丈夫睡得很沉，偶尔鼾声如雷。你躺在黑暗中，脑子里全是分娩的事。",
      npc: null,
      choices: [
        {
          text: "参加医院的孕妇学校，学习分娩相关知识",
          result: "助产士详细讲解了分娩三个产程，演示了拉玛泽呼吸法。你回家教丈夫，他笑着跟你一起练了半小时。",
          effects: { stress: -15, knowledge: +20, relationship: +10, energy: +5 },
          next: "w_birth_plan"
        },
        {
          text: "叫醒丈夫，告诉他你睡不着、很害怕",
          result: "他迷糊中抱着你说：'怕什么，我一直在。' 你知道他也不懂分娩，但这句话够了。",
          effects: { stress: -20, relationship: +20, energy: +5, knowledge: 0 },
          next: "w_birth_plan"
        },
        {
          text: "刷分娩恐惧贴，越刷越睡不着",
          result: "天亮了你才迷糊睡过去，白天整个人像废了一样。这种状态持续了两周，你开始对分娩产生恐惧性回避。",
          effects: { stress: +25, energy: -20, relationship: 0, knowledge: +5 },
          next: "w_birth_plan"
        }
      ]
    },

    // ---- 第十二章：分娩计划（孕37周）----
    w_birth_plan: {
      chapter: "第十二章·计划",
      week: "孕37周",
      bg: "#f5fff8",
      scene: "医生说：你已经足月了，随时可能发动。顺产还是剖宫产？你盘算了很久，丈夫一直说'你决定'，但你想知道他真实的想法。",
      npc: { name: "张医生", text: "你骨盆条件不错，胎位正常，没有剖宫产指征。顺产是首选，但最终尊重你的意愿。" },
      choices: [
        {
          text: "选择顺产，和丈夫一起做准备",
          result: "你们参加了导乐课程，丈夫学会了按摩和陪产要点。你感觉自己不是一个人在面对这件事。",
          effects: { stress: -10, relationship: +15, knowledge: +15, energy: 0 },
          next: "w_labor_start"
        },
        {
          text: "要求剖宫产，无法面对顺产的痛苦",
          result: "医生说没有医学指征很难批准，需要进行心理评估。这让你感到被否定，也让你开始思考：是恐惧还是理性在主导你的决定？",
          effects: { stress: +10, relationship: -5, knowledge: +10, energy: 0 },
          next: "w_labor_start"
        },
        {
          text: "顺其自然，到时候再说",
          result: "没有做任何具体准备。分娩来临时，你会发现：在疼痛中临时做决定，比提前准备要难得多。",
          effects: { stress: +5, relationship: 0, knowledge: 0, energy: -5 },
          next: "w_labor_start"
        }
      ]
    },

    // ---- 第十三章：发动了！（孕39周）----
    w_labor_start: {
      chapter: "第十三章·开始了",
      week: "孕39周",
      bg: "#fff0f5",
      scene: "凌晨3点，一阵疼痛把你惊醒。5分钟后又来一次。你知道——发动了。丈夫还在熟睡，待产包放在门口，但你的脑子一片空白。",
      npc: null,
      choices: [
        {
          text: "马上叫醒丈夫，按计划出发去医院",
          result: "丈夫5分钟内穿好衣服，拎起待产包。路上他握着你的手，你每次宫缩他都说：'呼气，对，就这样。' 到医院时宫口开了2cm。",
          effects: { stress: -10, relationship: +15, energy: 0, knowledge: 0 },
          next: "w_labor_active"
        },
        {
          text: "先计时宫缩，等到10分钟以内再叫他",
          result: "你自己撑了两个小时，宫缩越来越密。叫醒丈夫时你已经痛到说不出话。他慌了手脚，在医院门口打了滚。",
          effects: { stress: +15, energy: -20, relationship: -5, knowledge: +5 },
          next: "w_labor_active"
        },
        {
          text: "打给妈妈，让她来陪你去医院",
          result: "妈妈赶来了，丈夫也跟着来了。但医院只允许一个陪产，你必须当场选择谁留下来。",
          effects: { stress: +5, relationship: 0, energy: 0, knowledge: 0 },
          next: "w_labor_choice"
        }
      ]
    },

    // ---- 分支：陪产选择 ----
    w_labor_choice: {
      chapter: "第十三章·选择",
      week: "孕39周",
      bg: "#fff0f5",
      scene: "妈妈和丈夫都在走廊上，护士说：只能进一个人。两个人都看着你，等你说话。",
      npc: { name: "护士", text: "请现在决定，宫口开得很快。" },
      choices: [
        {
          text: "选丈夫",
          result: "妈妈点点头，坐在走廊等候。丈夫牵着你进产房，他有些紧张，但没有离开你一步。",
          effects: { stress: -5, relationship: +20, energy: 0, knowledge: 0 },
          next: "w_labor_active"
        },
        {
          text: "选妈妈",
          result: "丈夫说没关系，在外面等你。妈妈握住你的手，说了一句：'妈当年也是这样过来的，你可以的。'",
          effects: { stress: -10, relationship: -5, energy: +5, knowledge: 0 },
          next: "w_labor_active"
        }
      ]
    },

    // ---- 第十四章：分娩活跃期 ----
    w_labor_active: {
      chapter: "第十四章·最后的力气",
      week: "孕39周",
      bg: "#ffe8e8",
      scene: "宫口开到8cm了。疼痛已经超出了你的想象，像巨浪一次次把你淹没。助产士说：快了，再坚持。你问自己还能不能撑下去。",
      npc: { name: "助产士王老师", text: "宫缩来了用力，间歇期好好喘气，不要喊叫，能量都留给推宝宝。你做得很好！" },
      choices: [
        {
          text: "用学过的拉玛泽呼吸法，专注配合助产士",
          result: "呼吸的节律帮你抓住了一点控制感。疼痛没有减轻，但你知道自己不是在被动承受，而是在主动参与。",
          effects: { stress: -10, energy: +10, knowledge: +5, relationship: 0 },
          next: "w_birth"
        },
        {
          text: "要求无痛分娩（硬膜外麻醉）",
          result: "麻醉医生半小时内到位。打完无痛后，你感受到的是宫缩而非剧痛，终于能喘口气了，继续坚持。",
          effects: { stress: -20, energy: +20, knowledge: +5, relationship: 0 },
          next: "w_birth"
        },
        {
          text: "崩溃说不想生了，要剖",
          result: "助产士握住你的手：'宫口已经9cm了，这时候改剖比顺产风险更大。你已经做到了，就差这一点点。'",
          effects: { stress: +10, energy: -20, knowledge: 0, relationship: 0 },
          next: "w_birth"
        }
      ]
    },

    // ---- 第十五章：宝宝出生 ----
    w_birth: {
      chapter: "第十五章·你好，世界",
      week: "孕39周+",
      bg: "#f0fff8",
      scene: "一声响亮的哭声。助产士把一个皱巴巴的、红通通的小人儿放在你胸口——皮肤贴皮肤。你累到连哭的力气都没有，只是用手指轻轻碰了碰他的小脸。",
      npc: { name: "助产士王老师", text: "恭喜你！男孩，3.4kg，阿普加评分10分，非常健康！" },
      choices: [
        {
          text: "让丈夫也来摸摸宝宝",
          result: "丈夫走过来，伸出一根手指，宝宝的小手握住了。他低头，你看到他在哭。你们三个人，第一次在同一个房间里呼吸。",
          effects: { stress: -30, relationship: +30, energy: 0, knowledge: 0 },
          next: "w_postpartum"
        },
        {
          text: "凝视宝宝，什么都不说",
          result: "你盯着他看了很久。他皱着眉头，像是对这个世界有意见。你想起了那根验孕棒，想起了所有的夜晚。",
          effects: { stress: -25, energy: 0, relationship: 0, knowledge: 0 },
          next: "w_postpartum"
        },
        {
          text: "问医生宝宝一切都正常吗",
          result: "医生一一核对了各项指标，全部正常。你这才放松下来，第一次感受到了那种叫做'安心'的东西。",
          effects: { stress: -20, knowledge: +10, energy: 0, relationship: 0 },
          next: "w_postpartum"
        }
      ]
    },

    // ---- 第十六章：产后（产后3天）----
    w_postpartum: {
      chapter: "第十六章·产后的第一关",
      week: "产后3天",
      bg: "#fffaf5",
      scene: "母乳喂养比你想象的难太多了。宝宝含接不好，乳头已经破了，每次喂奶像针扎。婆婆说：'是不是没奶？要不要喂奶粉？' 丈夫不知道站哪边。",
      npc: { name: "婆婆", text: "孩子饿坏了，你看他哭成这样。我们家孩子都是喝奶粉长大的，照样健健康康。" },
      choices: [
        {
          text: "请催乳师上门，坚持母乳",
          result: "催乳师调整了含接姿势，疼痛减轻了很多。第五天奶水追上来了。丈夫帮你挡住了婆婆的催促，你对他的感激无以言表。",
          effects: { stress: -10, relationship: +20, energy: -5, knowledge: +15 },
          next: "w_ppd_check"
        },
        {
          text: "和婆婆正面冲突，让她别插手",
          result: "婆婆委屈地回了房间。家里气氛变得很僵。丈夫夹在中间，不知如何是好。你赢了这一局，但代价是家庭关系的裂痕。",
          effects: { stress: +5, relationship: -15, energy: -10, knowledge: 0 },
          next: "w_ppd_check"
        },
        {
          text: "妥协，混合喂养",
          result: "压力减小了，宝宝也不再一直哭。但你心里有点遗憾——不是因为奶粉不好，而是你还没来得及试够。",
          effects: { stress: -15, relationship: 0, energy: +5, knowledge: 0 },
          next: "w_ppd_check"
        }
      ]
    },

    // ---- 第十七章：产后抑郁风险（产后2周）----
    w_ppd_check: {
      chapter: "第十七章·暗礁",
      week: "产后2周",
      bg: "#f0f0f8",
      scene: "已经两周了。你每天哭，不知道为什么。宝宝在哭你也哭。丈夫问你怎么了，你说不知道。晚上你坐在黑暗里想：如果没有宝宝，我的生活会怎样。",
      npc: null,
      choices: [
        {
          text: "告诉丈夫你的真实感受，哪怕说出来很羞耻",
          result: "丈夫沉默了一会儿，说：'我带你去看一下医生。不是你的错。' 产科医生评估后说你有轻度产后抑郁，给了支持性治疗方案。",
          effects: { stress: -25, relationship: +25, energy: +10, knowledge: +10 },
          next: "w_ending_check"
        },
        {
          text: "告诉自己这是正常的，撑过去就好了",
          result: "第三周、第四周，感觉更差了。你开始觉得自己是个坏妈妈，觉得宝宝和丈夫都不需要你。",
          effects: { stress: +20, relationship: -10, energy: -20, knowledge: 0 },
          next: "w_ppd_crisis"
        },
        {
          text: "给高中闺蜜打电话，倾诉一切",
          result: "闺蜜说：'你说的这些我全都查过了，叫产后抑郁，你必须去看医生。我陪你去。'——有时候朋友比家人更能说出那句话。",
          effects: { stress: -20, relationship: 0, energy: +5, knowledge: +10 },
          next: "w_ending_check"
        }
      ]
    },

    // ---- 产后抑郁危机 ----
    w_ppd_crisis: {
      chapter: "第十七章·深渊",
      week: "产后5周",
      bg: "#e8e8f0",
      scene: "今天你把宝宝放在床上，走到阳台，看着楼下。你不是真的想做什么，但脑子里冒出了一些念头。你吓到了自己。",
      npc: null,
      choices: [
        {
          text: "马上叫丈夫进来，告诉他你刚才在想什么",
          result: "丈夫脸色大变，当晚带你去了精神科急诊。医生说这是中度产后抑郁，需要治疗。——你做了最勇敢的事：开口。",
          effects: { stress: -30, relationship: +30, energy: 0, knowledge: +10 },
          next: "w_ending_check"
        },
        {
          text: "走回房间，继续假装没事",
          result: "你不知道自己还能撑多久。这种感觉像一个没有底的洞。",
          effects: { stress: +10, relationship: -10, energy: -20, knowledge: 0 },
          next: "w_ending_dark"
        }
      ]
    },

    // ---- 结局判断节点 ----
    w_ending_check: {
      chapter: "尾声",
      week: "产后3个月",
      bg: "#f8fff8",
      scene: "三个月过去了。你抱着宝宝坐在阳光里，他第一次对你笑。不是所有的问题都解决了，但你们——你、丈夫和宝宝——走到了这一步。",
      npc: null,
      isEnding: true,
      endingType: "dynamic" // 由属性决定
    },

    w_ending_dark: {
      chapter: "未完的故事",
      week: "产后",
      bg: "#e8e8e8",
      scene: "你一个人坐在暗处，不说话。这个故事还没有结局。但每一个深陷其中的人，都值得被看见，都值得被帮助。\n\n如果你或身边的人正在经历这些，请拨打：\n心理援助热线 400-161-9995\n北京心理危机研究与干预中心 010-82951332",
      npc: null,
      isEnding: true,
      endingType: "dark"
    }
  },

  // ========== 丈夫视角 ==========
  husband: {

    // ---- 第一章：得知怀孕 ----
    h_discover: {
      chapter: "第一章·那个消息",
      week: "孕4周",
      bg: "#f0f5ff",
      scene: "妻子发来一张照片——验孕棒，两条线。你盯着手机屏幕，大脑宕机了三秒。你们准备这件事已经半年了，但真的来了，你说不清楚自己是什么感觉。",
      npc: null,
      choices: [
        {
          text: "立刻放下手头的事，冲回家",
          result: "你进门的时候，她还坐在卫生间门口。你什么都没说，只是蹲下来抱住了她。后来她说，那一抱让她记了整个孕期。",
          effects: { stress: 0, understanding: +20, action: +15, relationship: +20 },
          next: "h_early_helpless"
        },
        {
          text: "发微信祝贺，说今晚早点回家",
          result: "她回复了一个'嗯'。你以为她没事，但其实那一天她一个人在家哭了很久，因为感觉这件事只有她一个人在承担。",
          effects: { stress: 0, understanding: 0, action: 0, relationship: -10 },
          next: "h_early_helpless"
        },
        {
          text: "打电话给父母报喜",
          result: "父母高兴得不得了。妻子发消息说：'你先告诉你爸妈了？'——你意识到有些顺序错了。",
          effects: { stress: 0, understanding: -10, action: 0, relationship: -15 },
          next: "h_early_helpless"
        }
      ]
    },

    // ---- 第二章：面对孕吐无能为力 ----
    h_early_helpless: {
      chapter: "第二章·我能做什么",
      week: "孕7周",
      bg: "#f5f5ff",
      scene: "妻子每天早上吐，有时候吐到你上班才停。你站在卫生间门外，听着里面的动静，感到一种奇特的无力感——你什么都做不了。",
      npc: null,
      choices: [
        {
          text: "每天早起陪她，哪怕只是帮她递水",
          result: "她说：'你不需要陪的，好好睡觉吧。'但你坚持了。后来她告诉你，那段时间她最记得的就是每天早上你递来的那杯温水。",
          effects: { stress: 0, understanding: +10, action: +15, relationship: +20 },
          next: "h_check_companion"
        },
        {
          text: "查资料，研究什么食物能缓解孕吐",
          result: "你做了一份小清单，贴在冰箱上。她看到了，没说什么，但你发现那张清单她一直保留着。",
          effects: { stress: 0, understanding: +15, action: +10, relationship: +10 },
          next: "h_check_companion"
        },
        {
          text: "安慰她说'孕吐是好事，说明激素正常'",
          result: "'你来吐给我看看是不是好事。'——她没有生气，但你学到了：道理没有陪伴重要。",
          effects: { stress: 0, understanding: -10, action: 0, relationship: -5 },
          next: "h_check_companion"
        }
      ]
    },

    // ---- 第三章：陪产检 ----
    h_check_companion: {
      chapter: "第三章·产检室外的男人",
      week: "孕12周",
      bg: "#f5fff5",
      scene: "你陪妻子建档。等候区全是孕妇和陪同的家属。你发现：大多数男人和你一样，都在看手机，偶尔抬头看一眼妻子叫号了没有。",
      npc: { name: "旁边的孕夫", text: "兄弟，你是第几次来了？我每次来都不知道自己该干啥，就在旁边坐着。" },
      choices: [
        {
          text: "主动问护士，男方在产检中能做什么",
          result: "护士给了你一份《孕期陪伴指南》。你意识到，原来不是'没什么可做'，而是你从来没问过。",
          effects: { stress: 0, understanding: +20, action: +10, relationship: +10 },
          next: "h_nt_scare"
        },
        {
          text: "帮妻子取号、填写等候时间，做后勤",
          result: "她不用分神处理杂务，专心等候。小事情，但让她感觉你真的'在'。",
          effects: { stress: 0, understanding: +5, action: +15, relationship: +15 },
          next: "h_nt_scare"
        },
        {
          text: "坐着刷手机，偶尔抬头看看",
          result: "妻子没有说什么。但她在产检后一直沉默，直到回家都没有告诉你今天检查了什么项目。",
          effects: { stress: 0, understanding: -5, action: -10, relationship: -10 },
          next: "h_nt_scare"
        }
      ]
    },

    // ---- 第四章：NT临界，你的反应 ----
    h_nt_scare: {
      chapter: "第四章·临界值",
      week: "孕12周",
      bg: "#fffaf0",
      scene: "医生说NT值2.8mm，需要做无创DNA。妻子的手握紧了，你感觉她在发抖。医生在解释，但你的大脑卡住了——那个数字是好是坏？",
      npc: { name: "张医生", text: "先生，建议你们做个无创DNA进一步确认，这只是筛查手段，不代表孩子有问题。" },
      choices: [
        {
          text: "当场问清楚：正常值是多少？无创DNA具体查什么？",
          result: "医生详细解释了一遍，你把关键信息记在手机备忘录里。妻子出来后说：'幸好你问了，我当时根本听不进去。'",
          effects: { stress: 0, understanding: +20, action: +15, relationship: +20 },
          next: "h_waiting_support"
        },
        {
          text: "握住妻子的手，什么都不问",
          result: "她感觉到了你的存在。但离开诊室后，你们都不知道接下来该怎么做，在医院门口站了十分钟。",
          effects: { stress: 0, understanding: +5, action: 0, relationship: +10 },
          next: "h_waiting_support"
        },
        {
          text: "说'没事的，肯定没问题'",
          result: "'你怎么知道没问题？'她反问。你沉默了。空洞的安慰让她更孤独。",
          effects: { stress: 0, understanding: -10, action: 0, relationship: -10 },
          next: "h_waiting_support"
        }
      ]
    },

    // ---- 第五章：等待一周 ----
    h_waiting_support: {
      chapter: "第五章·七天",
      week: "孕13周",
      bg: "#f8f0ff",
      scene: "等结果的七天，妻子一直睡不好。她白天正常上班，但你回家后总发现她在盯着手机，表情空洞。你不确定自己该做什么。",
      npc: null,
      choices: [
        {
          text: "请假陪她待在家，哪里都不去",
          result: "你们在家重看了一遍你们的结婚录像。她笑了，然后哭了，然后又笑了。七天里最好的一天。",
          effects: { stress: 0, understanding: +10, action: +20, relationship: +25 },
          next: "h_gdm_response"
        },
        {
          text: "每天下班带不同的食物回来，转移她的注意力",
          result: "她说：'你这是用吃来堵我的嘴吗？' 但她每次都吃完了，还拍了照片。是一种笨拙但真实的关心。",
          effects: { stress: 0, understanding: +5, action: +15, relationship: +15 },
          next: "h_gdm_response"
        },
        {
          text: "说'别想那么多，结果出来就知道了'",
          result: "她说：'我知道，但我就是控制不了。' 你沉默了，你们那晚没说话。",
          effects: { stress: 0, understanding: -10, action: 0, relationship: -10 },
          next: "h_gdm_response"
        }
      ]
    },

    // ---- 第六章：妊娠期糖尿病，你怎么参与 ----
    h_gdm_response: {
      chapter: "第六章·妊娠糖尿病",
      week: "孕25周",
      bg: "#fff5f5",
      scene: "妻子确诊了GDM，需要控制饮食。医生说：家庭饮食配合非常关键。你每天负责做饭，但你完全不知道GDM食谱是什么。",
      npc: { name: "张医生", text: "建议家属一起了解饮食管理，孕妇一个人控制很难，需要全家配合。" },
      choices: [
        {
          text: "认真学GDM饮食，从今天开始改变家里的饮食结构",
          result: "你查了低升糖指数食物清单，去超市时对照着买。妻子说：'你比我还认真。' 血糖控制得很好，医生说不用用药。",
          effects: { stress: 0, understanding: +15, action: +25, relationship: +20 },
          next: "h_baby_move_moment"
        },
        {
          text: "尽力做，但有时候还是给她买了奶茶",
          result: "'就一杯……'你觉得偶尔放松一下应该没事。但那次她测血糖超标了，两个人都很内疚，也有点吵架。",
          effects: { stress: 0, understanding: -5, action: 0, relationship: -10 },
          next: "h_baby_move_moment"
        },
        {
          text: "觉得饮食是她的事，你只管做好后勤",
          result: "妻子独自查食谱、记血糖，你不问。她某天崩溃大哭，你才意识到：不是不需要你，是她习惯了一个人扛。",
          effects: { stress: 0, understanding: -10, action: -10, relationship: -15 },
          next: "h_baby_move_moment"
        }
      ]
    },

    // ---- 第七章：感受到胎动 ----
    h_baby_move_moment: {
      chapter: "第七章·那一脚",
      week: "孕28周",
      bg: "#fff9f0",
      scene: "妻子抓起你的手放在肚子上。你等了三十秒——然后，一下，清晰地踢了你的手心。你愣了一秒，然后鼻子酸了。",
      npc: null,
      choices: [
        {
          text: "当场说：'我爱你们。'",
          result: "妻子没说话，但把头靠在你肩上。那一刻你们之间什么都不需要说。",
          effects: { stress: 0, understanding: +10, action: 0, relationship: +30 },
          next: "h_labor_prepare"
        },
        {
          text: "笑着说：'这小子挺有劲的。'",
          result: "妻子也笑了。那个笑容，是你这几个月见过她最放松的一次。",
          effects: { stress: 0, understanding: +5, action: 0, relationship: +15 },
          next: "h_labor_prepare"
        },
        {
          text: "掏出手机想拍个视频",
          result: "等你掏出手机，宝宝不动了。妻子叹了口气，你意识到：有些时刻应该用眼睛记，不用手机。",
          effects: { stress: 0, understanding: -5, action: 0, relationship: -5 },
          next: "h_labor_prepare"
        }
      ]
    },

    // ---- 第八章：分娩准备 ----
    h_labor_prepare: {
      chapter: "第八章·准备好了吗",
      week: "孕37周",
      bg: "#f5fff8",
      scene: "孕妇学校报名表放在桌上一周了，你一直没时间填。妻子在看分娩相关的视频，她问你：'你了解分娩流程吗？' 你不确定自己能不能陪产。",
      npc: null,
      choices: [
        {
          text: "报名孕妇学校，两个人一起参加",
          result: "助产士教了拉玛泽呼吸和按摩手法。你回家和妻子练习，她说那是孕期最好玩的一个晚上。你也不再那么恐惧产房了。",
          effects: { stress: 0, understanding: +20, action: +20, relationship: +20 },
          next: "h_labor_night"
        },
        {
          text: "查了一些资料，觉得'到时候跟着走就行'",
          result: "你对基本流程有了了解，但实际进了产房还是手忙脚乱。准备不足的代价是：关键时刻你帮不上忙。",
          effects: { stress: 0, understanding: +5, action: 0, relationship: 0 },
          next: "h_labor_night"
        },
        {
          text: "对妻子说：'你决定就好，我听你的'",
          result: "妻子叹了口气：'我不是要你来听我的，我是要你和我一起准备。' 你这才明白：参与，不是服从。",
          effects: { stress: 0, understanding: -10, action: -5, relationship: -10 },
          next: "h_labor_night"
        }
      ]
    },

    // ---- 第九章：凌晨发动 ----
    h_labor_night: {
      chapter: "第九章·凌晨3点",
      week: "孕39周",
      bg: "#ffe8f0",
      scene: "妻子叫醒了你：宫缩每5分钟一次。你从床上弹起来，脑子里一片空白。待产包在哪？医院怎么走？停哪里？你完全不记得了。",
      npc: null,
      choices: [
        {
          text: "深呼吸，按之前列好的清单一步步做",
          result: "清单发挥了作用：待产包、医保卡、停车场路线。你15分钟内完成准备，妻子说：'还好你有清单。'",
          effects: { stress: 0, understanding: +5, action: +25, relationship: +20 },
          next: "h_labor_room"
        },
        {
          text: "慌乱中先找钥匙找不到，妻子在帮你找",
          result: "她宫缩来了还要帮你找钥匙……等到出发，耽误了二十分钟。她没说什么，但你知道你让她失望了。",
          effects: { stress: 0, understanding: -5, action: -15, relationship: -15 },
          next: "h_labor_room"
        },
        {
          text: "镇定地先帮妻子做好宫缩计时，再准备出发",
          result: "你用手机APP记录了三次宫缩，间隔4分45秒。'该去了。'你说。妻子点头，抓住你的手。",
          effects: { stress: 0, understanding: +10, action: +20, relationship: +15 },
          next: "h_labor_room"
        }
      ]
    },

    // ---- 第十章：产房 ----
    h_labor_room: {
      chapter: "第十章·产房里的丈夫",
      week: "孕39周",
      bg: "#fff0f0",
      scene: "你进了产房陪产。妻子宫口开到6cm，疼痛让她抓住了床栏。她看着你，眼神里有恐惧、有期待。你不知道该说什么，也不知道该做什么。",
      npc: { name: "助产士王老师", text: "先生，你站在她旁边，帮她按摩腰背部，宫缩来时告诉她'呼气、放松'，不要让她一个人扛。" },
      choices: [
        {
          text: "按助产士教的，一边帮她按摩一边喊呼吸节拍",
          result: "她宫缩来时你的手就放在她腰上，轻声数：'吸——呼——。' 后来她说，疼痛没有减轻，但你的声音让她知道自己不是一个人。",
          effects: { stress: 0, understanding: +10, action: +30, relationship: +30 },
          next: "h_birth_moment"
        },
        {
          text: "站在旁边，看着她，不知道怎么帮",
          result: "你能感受到她痛，但动弹不得。助产士提醒了你三次。她事后说：'没事，但你下次要学一下。'",
          effects: { stress: 0, understanding: -5, action: -10, relationship: -5 },
          next: "h_birth_moment"
        },
        {
          text: "说'要不要打无痛，我去找医生'",
          result: "她说她想撑撑看，你尊重了她的决定，继续陪在身边。这个回应，让她觉得你真的在听她。",
          effects: { stress: 0, understanding: +10, action: +10, relationship: +20 },
          next: "h_birth_moment"
        }
      ]
    },

    // ---- 第十一章：宝宝出生那一刻 ----
    h_birth_moment: {
      chapter: "第十一章·那一声哭",
      week: "孕39周+",
      bg: "#f0fff8",
      scene: "宝宝哭了。助产士把他抱起来。你看着妻子——她精疲力竭，脸上全是汗，但她在笑。然后你低头看那个小人，他皱着眉头，像在抱怨这个世界太吵。",
      npc: { name: "助产士王老师", text: "爸爸，可以剪脐带了，来吗？" },
      choices: [
        {
          text: "剪脐带，这是你第一件作为父亲做的事",
          result: "剪刀很小，你的手在抖。'剪好了。' 你说。妻子笑着说：'你手在抖。' '我知道。'",
          effects: { stress: 0, understanding: +5, action: +20, relationship: +20 },
          next: "h_postpartum_role"
        },
        {
          text: "第一件事是去抱妻子",
          result: "你俯身抱住她，什么都没说。宝宝在助产士手里哇哇哭，你们两个人都哭了。",
          effects: { stress: 0, understanding: +10, action: +10, relationship: +30 },
          next: "h_postpartum_role"
        },
        {
          text: "掏出手机，拍下这一刻",
          result: "照片里妻子累到睁不开眼，宝宝皱着脸。这张照片你保存到了今天——最真实的开始。",
          effects: { stress: 0, understanding: 0, action: +5, relationship: +5 },
          next: "h_postpartum_role"
        }
      ]
    },

    // ---- 第十二章：产后你的角色 ----
    h_postpartum_role: {
      chapter: "第十二章·月子里的战争",
      week: "产后1周",
      bg: "#fffaf5",
      scene: "妈妈来了，妻子的妈妈也来了，家里瞬间有了四个成年人和一个婴儿。两个老人对月子坐法各有主张，妻子夹在中间快崩溃了。你被两边都叫着'你来说说'。",
      npc: { name: "婆婆", text: "月子里不能吹风，窗户要关严。我们那时候都是这样的。" },
      choices: [
        {
          text: "站在妻子一边，明确说：以科学建议和她的感受为准",
          result: "婆婆不开心，但妻子当晚悄悄说：'谢谢你。' 那是孕期以来她第一次说谢谢——你知道这两个字有多重。",
          effects: { stress: 0, understanding: +10, action: +20, relationship: +30 },
          next: "h_ppd_detect"
        },
        {
          text: "两边都劝，各退一步，维持表面和平",
          result: "家里暂时安静了，但妻子感觉你没有真的支持她。她开始在房间里一个人应付一切。",
          effects: { stress: 0, understanding: -5, action: +5, relationship: -10 },
          next: "h_ppd_detect"
        },
        {
          text: "躲出去，让老人们自己商量",
          result: "当你回来的时候，妻子正在哭。你问怎么了，她说：'你根本不在。'",
          effects: { stress: 0, understanding: -15, action: -15, relationship: -25 },
          next: "h_ppd_detect"
        }
      ]
    },

    // ---- 第十三章：发现妻子的变化 ----
    h_ppd_detect: {
      chapter: "第十三章·她不对劲",
      week: "产后2周",
      bg: "#f0f0f8",
      scene: "妻子最近总是哭，有时候没有原因。她喂完奶就发呆，叫她名字要叫两三遍。她说自己没事，但你觉得不对。",
      npc: null,
      choices: [
        {
          text: "认真说：'我觉得你不太对，我们去看一下医生'",
          result: "她沉默了一会儿，点了点头。医生说是轻度产后抑郁。你在场全程——包括那些你之前不知道的话，她都在医生面前说出来了。",
          effects: { stress: 0, understanding: +25, action: +25, relationship: +30 },
          next: "h_ending_check"
        },
        {
          text: "给她买礼物，努力逗她开心",
          result: "她对那束花笑了一下，然后又发呆了。你意识到：这不是礼物能解决的问题，但你不知道该怎么办。",
          effects: { stress: 0, understanding: 0, action: +5, relationship: +5 },
          next: "h_ppd_detect_2"
        },
        {
          text: "认为这是正常的产后疲劳，再观察一段时间",
          result: "一周后她的状态更差了。你开始慌——你以为再等等就好了，但没有人告诉过你产后抑郁需要干预。",
          effects: { stress: 0, understanding: -10, action: -10, relationship: -10 },
          next: "h_ppd_detect_2"
        }
      ]
    },

    h_ppd_detect_2: {
      chapter: "第十三章·她的求助",
      week: "产后3周",
      bg: "#e8e8f0",
      scene: "今天妻子突然说：'我去阳台看了一下，然后我吓到自己了。' 她说得很平静，但你听懂了她在说什么。",
      npc: null,
      choices: [
        {
          text: "当晚带她去精神科，不拖延",
          result: "医生说是中度产后抑郁，需要药物治疗和心理咨询。你没有责怪她，没有问'为什么'，只是说：'我们一起处理。'",
          effects: { stress: 0, understanding: +20, action: +30, relationship: +30 },
          next: "h_ending_check"
        },
        {
          text: "惊慌，问她：'你是不是不喜欢宝宝？'",
          result: "她的眼神暗了下去。这个问题让她感到被误解，也让她更不愿开口。",
          effects: { stress: 0, understanding: -15, action: -5, relationship: -20 },
          next: "h_ending_dark"
        }
      ]
    },

    // ---- 结局节点 ----
    h_ending_check: {
      chapter: "尾声",
      week: "产后3个月",
      bg: "#f8fff8",
      scene: "三个月后，你们坐在沙发上，宝宝在你们中间，对你们笑了。妻子侧头看你，说：'还好你在。' \n\n你想说很多，但只说了：'我也这么觉得。'",
      npc: null,
      isEnding: true,
      endingType: "dynamic"
    },

    h_ending_dark: {
      chapter: "未完的故事",
      week: "产后",
      bg: "#e8e8e8",
      scene: "产后抑郁影响的不只是母亲，也影响整个家庭。每一个伴侣都值得学习如何识别和回应这种痛苦。\n\n如果你的伴侣有以下情况，请立刻寻求专业帮助：\n· 持续两周以上情绪低落\n· 对宝宝没有感情或过度焦虑\n· 有伤害自己的念头\n\n心理援助热线：400-161-9995",
      npc: null,
      isEnding: true,
      endingType: "dark"
    }
  }
};

// ========== 结局评判系统 ==========
function evaluateEnding(perspective, stats) {
  if (perspective === "wife") {
    const { stress, relationship, knowledge, energy } = stats;
    const score = (100 - stress) * 0.3 + relationship * 0.3 + knowledge * 0.2 + energy * 0.2;

    if (score >= 75) return {
      title: "向阳而生",
      desc: "你走过了孕期所有的风浪，学会了求助、学会了表达、也学会了接受帮助。产后三个月的检查显示你一切正常，宝宝健康，伴侣关系更加牢固。这段旅程改变了你，也塑造了你们三个人的家。",
      color: "#4caf50"
    };
    if (score >= 50) return {
      title: "跌跌撞撞，但在路上",
      desc: "孕期不是你想象的那么完美，但也没有糟到无法承受。你们磕磕碰碰，有些遗憾，但宝宝健康，你也在慢慢找回自己。这才是大多数人真实的孕产经历。",
      color: "#ff9800"
    };
    return {
      title: "暗处的力量",
      desc: "这段时间很艰难，心理的重量比身体的更难承受。但你撑过来了，哪怕勉强。如果你现在感到疲惫，那是真实的；如果你需要帮助，那是正当的。产后抑郁不是软弱，是需要治疗的疾病。",
      color: "#9c27b0"
    };

  } else {
    const { understanding, action, relationship } = stats;
    const score = understanding * 0.35 + action * 0.35 + relationship * 0.3;

    if (score >= 65) return {
      title: "她最好的战友",
      desc: "你不是完美的丈夫，但你是一个愿意学习、愿意出现、愿意改变的丈夫。她在最脆弱的时候，你没有离开，也没有假装看不见。这件事，她会记一辈子。",
      color: "#2196f3"
    };
    if (score >= 40) return {
      title: "还在成长的父亲",
      desc: "你尽力了，但有时候用力的方向不对。孕产期的陪伴是一门要主动学习的课——不是天生会的，也不是凭感觉就能做好的。你们还有时间，继续学。",
      color: "#ff9800"
    };
    return {
      title: "缺席的在场",
      desc: "你在身边，但没有真正在场。她需要的不只是你的存在，而是你的理解和行动。还不晚——从现在开始，多问一句'你需要什么'，比任何礼物都有用。",
      color: "#f44336"
    };
  }
}
