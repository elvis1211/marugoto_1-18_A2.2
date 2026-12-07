// Các âm thông dụng, nghĩa tiếng Việt và ví dụ tự biên soạn. Không liệt kê mọi âm hiếm.
const KANJI_META = `自|Tự|bản thân|ジ・シ|みずか（ら）
己|Kỷ|chính mình|コ・キ|おのれ
紹|Thiệu|giới thiệu|ショウ|—
介|Giới|trung gian, giới thiệu|カイ|—
名|Danh|tên, danh tiếng|メイ・ミョウ|な
前|Tiền|trước|ゼン|まえ
意|Ý|ý nghĩ, ý định|イ|—
味|Vị|vị, hương vị|ミ|あじ・あじ（わう）
本|Bản|sách, gốc|ホン|もと
屋|Ốc|nhà, cửa hàng|オク|や
近|Cận|gần|キン|ちか（い）
住|Trú|sinh sống|ジュウ|す（む）
働|Động|làm việc|ドウ|はたら（く）
番|Phiên|thứ tự, lượt|バン|—
目|Mục|mắt, thứ tự|モク・ボク|め・ま
兄|Huynh|anh trai|ケイ・キョウ|あに
姉|Tỷ|chị gái|シ|あね
弟|Đệ|em trai|テイ・ダイ・デ|おとうと
妹|Muội|em gái|マイ|いもうと
家|Gia|nhà, gia đình|カ・ケ|いえ・や
族|Tộc|gia tộc, nhóm|ゾク|—
長|Trường|dài, trưởng|チョウ|なが（い）
短|Đoản|ngắn|タン|みじか（い）
低|Đê|thấp|テイ|ひく（い）・ひく（める）
上|Thượng|trên, lên|ジョウ・ショウ|うえ・あ（がる）・あ（げる）・のぼ（る）
手|Thủ|tay|シュ|て・た
歌|Ca|hát, bài hát|カ|うた・うた（う）
客|Khách|khách|キャク・カク|—
注|Chú|rót, chú ý|チュウ|そそ（ぐ）
文|Văn|câu văn, văn chương|ブン・モン|ふみ
洋|Dương|đại dương, phương Tây|ヨウ|—
食|Thực|ăn, thức ăn|ショク・ジキ|た（べる）・く（う）
和|Hòa|hòa hợp, kiểu Nhật|ワ・オ|なご（む）・やわ（らぐ）
牛|Ngưu|bò|ギュウ|うし
肉|Nhục|thịt|ニク|—
地|Địa|đất, địa điểm|チ・ジ|—
方|Phương|phương hướng, cách|ホウ|かた
有|Hữu|có|ユウ・ウ|あ（る）
生|Sinh|sống, sinh ra, tươi sống|セイ・ショウ|い（きる）・う（まれる）・なま・は（える）
冷|Lãnh|lạnh|レイ|つめ（たい）・ひ（える）・さ（める）
飯|Phạn|cơm, bữa ăn|ハン|めし
塩|Diêm|muối|エン|しお
全|Toàn|toàn bộ|ゼン|まった（く）・すべ（て）
部|Bộ|phần, bộ phận|ブ|—
熱|Nhiệt|nóng, nhiệt|ネツ|あつ（い）
苦|Khổ|đắng, khổ|ク|くる（しい）・にが（い）
入|Nhập|vào, cho vào|ニュウ|い（る）・い（れる）・はい（る）
木|Mộc|cây, gỗ|モク・ボク|き・こ
森|Sâm|rừng|シン|もり
島|Đảo|đảo|トウ|しま
然|Nhiên|như vậy, tự nhiên|ゼン・ネン|—
船|Thuyền|tàu, thuyền|セン|ふね・ふな
暑|Thử|nóng (thời tiết)|ショ|あつ（い）
帰|Quy|trở về|キ|かえ（る）・かえ（す）
予|Dự|trước, dự định|ヨ|—
約|Ước|hẹn, ước lượng|ヤク|—
運|Vận|vận chuyển, vận may|ウン|はこ（ぶ）
転|Chuyển|quay, chuyển|テン|ころ（がる）・ころ（ぶ）
旅|Lữ|du lịch|リョ|たび
行|Hành|đi, thực hiện|コウ・ギョウ|い（く）・おこな（う）
中|Trung|trong, giữa|チュウ・ジュウ|なか
観|Quan|quan sát|カン|—
光|Quang|ánh sáng|コウ|ひかり・ひか（る）
女|Nữ|nữ giới|ジョ・ニョ|おんな・め
性|Tính|tính chất, giới tính|セイ・ショウ|—
男|Nam|nam giới|ダン・ナン|おとこ
動|Động|chuyển động|ドウ|うご（く）・うご（かす）
物|Vật|vật, đồ vật|ブツ・モツ|もの
空|Không|bầu trời, trống|クウ|そら・あ（く）・から
気|Khí|khí, tinh thần|キ・ケ|—
料|Liệu|phí, nguyên liệu|リョウ|—
金|Kim|vàng, tiền|キン・コン|かね・かな
無|Vô|không có|ム・ブ|な（い）
明|Minh|sáng, rõ|メイ・ミョウ|あか（るい）・あ（ける）・あき（らか）
便|Tiện|thuận tiện, thư từ|ベン・ビン|たよ（り）
利|Lợi|lợi ích, tiện lợi|リ|き（く）
一|Nhất|một|イチ・イツ|ひと（つ）
年|Niên|năm|ネン|とし
受|Thụ|nhận|ジュ|う（ける）・う（かる）
付|Phó|gắn, kèm|フ|つ（ける）・つ（く）
広|Quảng|rộng|コウ|ひろ（い）・ひろ（がる）
場|Trường|nơi, địa điểm|ジョウ|ば
問|Vấn|hỏi|モン|と（う）・と（い）
題|Đề|chủ đề, đề bài|ダイ|—
同|Đồng|giống nhau|ドウ|おな（じ）
集|Tập|tập hợp|シュウ|あつ（まる）・あつ（める）
始|Thủy|bắt đầu|シ|はじ（まる）・はじ（める）
終|Chung|kết thúc|シュウ|お（わる）・お（える）
止|Chỉ|dừng|シ|と（まる）・と（める）・や（める）
教|Giáo|dạy, tôn giáo|キョウ|おし（える）・おそ（わる）
祭|Tế|lễ hội, tế lễ|サイ|まつ（り）・まつ（る）
日|Nhật|ngày, mặt trời|ニチ・ジツ|ひ・か
会|Hội|gặp, hội|カイ・エ|あ（う）
参|Tham|tham gia|サン|まい（る）
加|Gia|thêm|カ|くわ（える）・くわ（わる）
者|Giả|người|シャ|もの
急|Cấp|gấp, vội|キュウ|いそ（ぐ）
決|Quyết|quyết định|ケツ|き（める）・き（まる）
知|Tri|biết|チ|し（る）
正|Chính|đúng, chính|セイ・ショウ|ただ（しい）・まさ
月|Nguyệt|tháng, mặt trăng|ゲツ・ガツ|つき
末|Mạt|cuối|マツ・バツ|すえ
親|Thân|cha mẹ, thân thiết|シン|おや・した（しい）
忙|Mang|bận|ボウ|いそが（しい）
特|Đặc|đặc biệt|トク|—
別|Biệt|riêng, khác|ベツ|わか（れる）
国|Quốc|nước, quốc gia|コク|くに
喜|Hỷ|vui mừng|キ|よろこ（ぶ）
幸|Hạnh|hạnh phúc, may mắn|コウ|さいわ（い）・しあわ（せ）・さち
成|Thành|trở thành, hoàn thành|セイ・ジョウ|な（る）・な（す）
願|Nguyện|mong ước|ガン|ねが（う）
事|Sự|việc|ジ・ズ|こと
合|Hợp|hợp, khớp|ゴウ・ガッ・カッ|あ（う）・あ（わせる）
格|Cách|tiêu chuẩn, tư cách|カク・コウ|—
試|Thí|thử, thi|シ|こころ（みる）・ため（す）
験|Nghiệm|thử nghiệm, kiểm tra|ケン・ゲン|—
大|Đại|lớn|ダイ・タイ|おお（きい）
人|Nhân|người|ジン・ニン|ひと
式|Thức|nghi thức, kiểu|シキ|—
市|Thị|thành phố, chợ|シ|いち
商|Thương|buôn bán|ショウ|あきな（う）
品|Phẩm|hàng hóa, phẩm chất|ヒン|しな
電|Điện|điện|デン|—
製|Chế|chế tạo|セイ|—
子|Tử|con, trẻ em|シ・ス|こ
機|Cơ|máy, cơ hội|キ|はた
店|Điếm|cửa hàng|テン|みせ
員|Viên|thành viên, nhân viên|イン|—
調|Điều|điều chỉnh, kiểm tra|チョウ|しら（べる）・ととの（える）
悪|Ác|xấu|アク・オ|わる（い）
考|Khảo|suy nghĩ|コウ|かんが（える）
音|Âm|âm thanh|オン・イン|おと・ね
出|Xuất|ra, đưa ra|シュツ・スイ|で（る）・だ（す）
能|Năng|khả năng|ノウ|—
省|Tỉnh|tiết kiệm, lược bỏ|セイ・ショウ|はぶ（く）・かえり（みる）
重|Trọng|nặng, quan trọng|ジュウ・チョウ|おも（い）・かさ（なる）
軽|Khinh|nhẹ|ケイ|かる（い）
静|Tĩnh|yên tĩnh|セイ・ジョウ|しず（か）・しず（まる）
早|Tảo|sớm|ソウ・サッ|はや（い）・はや（まる）
洗|Tẩy|rửa|セン|あら（う）
満|Mãn|đầy, thỏa mãn|マン|み（ちる）・み（たす）
足|Túc|chân, đủ|ソク|あし・た（りる）・た（す）
京|Kinh|kinh đô|キョウ・ケイ|—
都|Đô|đô thị, thủ đô|ト・ツ|みやこ
神|Thần|thần linh|シン・ジン|かみ・かん
社|Xã|công ty, đền|シャ|やしろ
寺|Tự|chùa|ジ|てら
仏|Phật|Phật|ブツ|ほとけ
歴|Lịch|lịch sử, trải qua|レキ|—
史|Sử|lịch sử|シ|—
世|Thế|thế giới, đời|セイ・セ|よ
界|Giới|giới, phạm vi|カイ|—
心|Tâm|lòng, tim|シン|こころ
紀|Kỷ|kỷ nguyên, ghi chép|キ|—
的|Đích|mục tiêu, mang tính|テキ|まと
飲|Ẩm|uống|イン|の（む）
禁|Cấm|cấm|キン|—
説|Thuyết|giải thích, thuyết|セツ・ゼイ|と（く）
道|Đạo|đường, đạo|ドウ・トウ|みち
具|Cụ|dụng cụ|グ|—
博|Bác|rộng, uyên bác|ハク・バク|—
館|Quán|tòa nhà, cơ sở|カン|やかた
必|Tất|nhất định, cần|ヒツ|かなら（ず）
要|Yếu|cần thiết, quan trọng|ヨウ|い（る）・かなめ
階|Giai|tầng, bậc|カイ|—
油|Du|dầu|ユ|あぶら
紙|Chỉ|giấy|シ|かみ
温|Ôn|ấm, nhiệt độ|オン|あたた（かい）・あたた（める）
度|Độ|mức độ, lần|ド・ト・タク|たび
活|Hoạt|hoạt động, sống|カツ|—
議|Nghị|bàn bạc|ギ|—
室|Thất|phòng|シツ|むろ
寒|Hàn|lạnh (thời tiết)|カン|さむ（い）
点|Điểm|điểm, dấu chấm|テン|—
服|Phục|quần áo|フク|—
車|Xa|xe|シャ|くるま
売|Mại|bán|バイ|う（る）・う（れる）
貸|Thải|cho mượn|タイ|か（す）
返|Phản|trả lại|ヘン|かえ（す）・かえ（る）
変|Biến|thay đổi, lạ|ヘン|か（わる）・か（える）
用|Dụng|dùng, công dụng|ヨウ|もち（いる）
選|Tuyển|lựa chọn|セン|えら（ぶ）
画|Họa|tranh, nét vẽ|ガ・カク|—
作|Tác|làm, tạo|サク・サ|つく（る）
学|Học|học|ガク|まな（ぶ）
卒|Tốt|tốt nghiệp, kết thúc|ソツ|—
業|Nghiệp|nghề, công việc|ギョウ・ゴウ|わざ
病|Bệnh|bệnh|ビョウ・ヘイ|や（む）・やまい
若|Nhược|trẻ|ジャク・ニャク|わか（い）・も（しくは）
思|Tư|nghĩ|シ|おも（う）
映|Ánh|chiếu, phản chiếu|エイ|うつ（る）・うつ（す）・は（える）
夫|Phu|chồng|フ・フウ|おっと
妻|Thê|vợ|サイ|つま
両|Lưỡng|cả hai|リョウ|—
不|Bất|không, bất|フ・ブ|—
寝|Tẩm|ngủ, nằm|シン|ね（る）・ね（かす）`;
// Từ luyện đọc theo chủ đề từng bài, bổ sung cách đọc và nghĩa riêng.
const KANJI_LESSON_WORDS = [
'自己紹介|じこしょうかい|giới thiệu bản thân;名前|なまえ|tên;意味|いみ|ý nghĩa;本屋|ほんや|hiệu sách;近く|ちかく|gần;住みます|すみます|sinh sống;働きます|はたらきます|làm việc;1番目|いちばんめ|thứ nhất',
'兄|あに|anh trai mình;お兄さん|おにいさん|anh trai;姉|あね|chị gái mình;お姉さん|おねえさん|chị gái;弟|おとうと|em trai;妹|いもうと|em gái;家族|かぞく|gia đình;長い|ながい|dài;短い|みじかい|ngắn;低い|ひくい|thấp;上手|じょうず|giỏi;歌|うた|bài hát;歌います|うたいます|hát',
'客|きゃく|khách;注文|ちゅうもん|gọi món;洋食|ようしょく|món Tây;和食|わしょく|món Nhật;牛肉|ぎゅうにく|thịt bò;地方|ちほう|địa phương;有名|ゆうめい|nổi tiếng;生|なま|sống, chưa nấu;冷たい|つめたい|lạnh',
'ご飯|ごはん|cơm;塩|しお|muối;全部|ぜんぶ|tất cả;食べ方|たべかた|cách ăn;熱い|あつい|nóng;苦手|にがて|không giỏi;入れます|いれます|cho vào',
'木|き|cây;森|もり|rừng;島|しま|đảo;自然|しぜん|thiên nhiên;船|ふね|thuyền;暑い|あつい|nóng (thời tiết);帰ります|かえります|trở về;予約します|よやくします|đặt trước;運転します|うんてんします|lái xe;旅行中|りょこうちゅう|đang du lịch',
'観光地|かんこうち|địa điểm tham quan;女性|じょせい|phụ nữ;男性|だんせい|nam giới;動物|どうぶつ|động vật;空気|くうき|không khí;料金|りょうきん|chi phí;無料|むりょう|miễn phí;明るい|あかるい|sáng;便利|べんり|tiện lợi;一年中|いちねんじゅう|suốt năm',
'受付|うけつけ|quầy tiếp nhận;広場|ひろば|quảng trường;問題|もんだい|vấn đề;同じ|おなじ|giống nhau;集まります|あつまります|tập trung;始まります|はじまります|bắt đầu;終わります|おわります|kết thúc;中止します|ちゅうしします|hủy bỏ;教えます|おしえます|chỉ dạy',
'祭り|まつり|lễ hội;日本祭|にほんさい|lễ hội Nhật Bản;会場|かいじょう|địa điểm tổ chức;入場料|にゅうじょうりょう|phí vào cửa;参加者|さんかしゃ|người tham gia;急ぎます|いそぎます|vội;決めます|きめます|quyết định;知ります|しります|biết',
'正月|しょうがつ|năm mới;年末|ねんまつ|cuối năm;年始|ねんし|đầu năm;親|おや|cha mẹ;忙しい|いそがしい|bận;特別|とくべつ|đặc biệt;帰国|きこく|về nước;喜びます|よろこびます|vui mừng',
'幸せ|しあわせ|hạnh phúc;成長|せいちょう|trưởng thành;長生き|ながいき|sống lâu;願い事|ねがいごと|điều ước;合格|ごうかく|thi đỗ;試験|しけん|kỳ thi;大人|おとな|người lớn;成人式|せいじんしき|lễ trưởng thành;さいたま市|さいたまし|thành phố Saitama',
'商品|しょうひん|sản phẩm;電気製品|でんきせいひん|đồ điện;電子レンジ|でんしレンジ|lò vi sóng;そうじ機|そうじき|máy hút bụi;店員|てんいん|nhân viên cửa hàng;調子が悪い|ちょうしがわるい|hoạt động không tốt;動きます|うごきます|hoạt động;考えます|かんがえます|suy nghĩ;音が出ます|おとがでます|phát ra âm thanh',
'機能|きのう|chức năng;省エネ|しょうエネ|tiết kiệm năng lượng;日本製|にほんせい|sản xuất tại Nhật;重い|おもい|nặng;軽い|かるい|nhẹ;静か|しずか|yên tĩnh;早く|はやく|sớm;こっちの方|こっちのほう|phía này;洗います|あらいます|rửa;満足します|まんぞくします|hài lòng',
'京都|きょうと|Kyoto;神社|じんじゃ|đền Thần đạo;お寺|おてら|chùa;仏教|ぶっきょう|Phật giáo;歴史|れきし|lịch sử;世界|せかい|thế giới;中心|ちゅうしん|trung tâm;世紀|せいき|thế kỷ;日本的|にほんてき|mang phong cách Nhật;歴史的|れきしてき|mang tính lịch sử',
'飲食|いんしょく|ăn uống;禁止|きんし|cấm;説明|せつめい|giải thích;道具|どうぐ|dụng cụ;博物館|はくぶつかん|bảo tàng;必要|ひつよう|cần thiết;2階|にかい|tầng hai',
'油|あぶら|dầu;紙|かみ|giấy;温度|おんど|nhiệt độ;活動|かつどう|hoạt động;会議室|かいぎしつ|phòng họp;寒い|さむい|lạnh (thời tiết);出します|だします|đưa ra;度|ど|độ;点|てん|điểm',
'服|ふく|quần áo;自転車|じてんしゃ|xe đạp;自動車|じどうしゃ|ô tô;売ります|うります|bán;貸します|かします|cho mượn;返します|かえします|trả lại;変わります|かわります|thay đổi;子ども用|こどもよう|dành cho trẻ em',
'人生|じんせい|cuộc đời;歌手|かしゅ|ca sĩ;選手|せんしゅ|vận động viên;画家|がか|họa sĩ;作家|さっか|nhà văn;入学|にゅうがく|nhập học;卒業|そつぎょう|tốt nghiệp;病気|びょうき|bệnh;若い|わかい|trẻ;生まれます|うまれます|được sinh ra',
'思い出|おもいで|kỷ niệm;生活|せいかつ|cuộc sống;映画|えいが|phim;夫|おっと|chồng;妻|つま|vợ;両親|りょうしん|bố mẹ;不便|ふべん|bất tiện;選びます|えらびます|lựa chọn;寝ます|ねます|ngủ'
];
