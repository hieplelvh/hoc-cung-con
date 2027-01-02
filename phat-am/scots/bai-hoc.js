/* Nội dung từng bài tiếng Anh. Thêm bài mới: thêm một khối {…} vào ĐẦU mảng, trang tự tạo thẻ từ, trò chơi và bài ôn.
 * Giữ nguyên id của bài cũ vì điểm của con lưu theo id.
 * words:  w từ, ipa, vi nghĩa, pic tên hình trong PIC (index.html) hoặc tên tệp trong hinh/ (không ghi .svg), s câu mẫu, sv nghĩa câu mẫu
 * sounds: w = [từ, phần được tô màu, nghĩa, hình, 1 nếu hình khó đoán thì không đưa vào trò Nghe chọn hình]
 * pairs:  hai từ dễ nghe nhầm
 * sents:  [câu, nghĩa] dùng để đọc và xếp câu (mỗi câu chỉ có một cách xếp đúng)
 * fill:   [câu có ___, đáp án, [2 từ gây nhiễu], nghĩa]
 * story:  lines [câu, nghĩa, hình]; qs [câu hỏi, đáp án, [2 đáp án sai], nghĩa câu hỏi]
 * shop:   [tên, hình] cho trò đi chợ (bỏ trống thì không có trò này); talk: [hỏi, đáp, nghĩa]
 * Các phần dưới đây có thể bỏ trống, trang sẽ ẩn phần và trò chơi tương ứng:
 * frames: mẫu câu {t: câu có ___, vi, o: [[từ thay vào, nghĩa]]} cho mục Đặt câu
 * make:   [câu hỏi, câu trả lời đủ ý, nghĩa câu hỏi] cho trò Trả lời đủ câu (câu trả lời chỉ có một cách xếp đúng)
 * hear:   [đoạn hội thoại, câu hỏi, đáp án, [2 đáp án sai], nghĩa đoạn]; đáp án bắt đầu bằng @ là tên hình
 * yn:     [câu mô tả, hình, 1 đúng / 0 sai, giải thích]
 */
window.BAI = [
{
  id: 'pocket-money', t: 'Pocket Money', vi: 'Tiền tiêu vặt', no: 'Bài 2, buổi 28 và 29',
  words: [
    { w: 'buy', ipa: '/baɪ/', vi: 'mua', pic: 'buy', s: 'I want to buy a kite.', sv: 'Con muốn mua một con diều.' },
    { w: 'candy', ipa: '/ˈkændi/', vi: 'kẹo', pic: 'candy', s: 'The candy is sweet.', sv: 'Kẹo rất ngọt.' },
    { w: 'doll', ipa: '/dɑːl/', vi: 'búp bê', pic: 'doll', s: 'She has a doll.', sv: 'Bạn ấy có một con búp bê.' },
    { w: 'dollars', ipa: '/ˈdɑːlərz/', vi: 'đô la', pic: 'dollars', s: 'I have five dollars.', sv: 'Con có năm đô la.' },
    { w: 'inside', ipa: '/ɪnˈsaɪd/', vi: 'bên trong', pic: 'inside', s: 'The ball is inside the box.', sv: 'Quả bóng ở bên trong cái hộp.' },
    { w: 'piggy bank', ipa: '/ˈpɪɡi bæŋk/', vi: 'heo đất', pic: 'piggy', s: 'My piggy bank is full.', sv: 'Heo đất của con đầy rồi.' },
    { w: 'pocket money', ipa: '/ˈpɑːkɪt ˌmʌni/', vi: 'tiền tiêu vặt', pic: 'pocket', s: 'I save my pocket money.', sv: 'Con để dành tiền tiêu vặt.' },
    { w: 'purse', ipa: '/pɜːrs/', vi: 'cái ví', pic: 'purse', s: 'Mom has a red purse.', sv: 'Mẹ có một cái ví đỏ.' }
  ],
  sounds: [
    { id: 'ee', name: 'ee', ipa: '/iː/', how: 'Hai chữ e đứng cạnh nhau đọc thành một âm dài. Con cười rộng hai khoé miệng và kéo dài hơi: “iii”.',
      w: [['bee', 'ee', 'con ong', 'bee'], ['see', 'ee', 'nhìn thấy', 'see'], ['feet', 'ee', 'hai bàn chân', 'feet'], ['seed', 'ee', 'hạt giống', 'seed'], ['week', 'ee', 'tuần lễ', 'week'], ['jeep', 'ee', 'xe jeep', 'jeep'], ['need', 'ee', 'cần', 'need', 1], ['deep', 'ee', 'sâu', 'deep', 1]] },
    { id: 'i_e', name: 'i_e', ipa: '/aɪ/', how: 'Chữ e ở cuối không đọc, nó làm chữ i đọc thành “ai”. Con đọc rõ cả âm cuối: bike có /k/, time có /m/.',
      w: [['bike', 'i.e', 'xe đạp', 'bike'], ['kite', 'i.e', 'con diều', 'kite'], ['five', 'i.e', 'số năm', 'five'], ['nine', 'i.e', 'số chín', 'nine'], ['time', 'i.e', 'thời gian', 'time'], ['dime', 'i.e', 'đồng 10 xu', 'dime'], ['ride', 'i.e', 'cưỡi, đi xe', 'ride'], ['hide', 'i.e', 'trốn', 'hide']] }
  ],
  pairs: [['feet', 'fit'], ['deep', 'dip'], ['sheep', 'ship'], ['seed', 'side'], ['need', 'nine'], ['kite', 'kit'], ['hide', 'hid'], ['ride', 'rid'], ['dime', 'dim'], ['bite', 'bit']],
  sents: [
    ['I want to buy candy.', 'Con muốn mua kẹo.'],
    ['The doll is nine dollars.', 'Con búp bê giá chín đô la.'],
    ['The money is inside the purse.', 'Tiền ở bên trong cái ví.'],
    ['My piggy bank is green.', 'Heo đất của con màu xanh lá.'],
    ['I need five dollars.', 'Con cần năm đô la.'],
    ['She has pocket money.', 'Bạn ấy có tiền tiêu vặt.'],
    ['We ride to the shop.', 'Chúng con đạp xe đến cửa hàng.'],
    ['I see five bees.', 'Con nhìn thấy năm con ong.']
  ],
  fill: [
    ['I want to ___ a doll.', 'buy', ['purse', 'inside'], 'Con muốn mua một con búp bê.'],
    ['The coins are ___ the piggy bank.', 'inside', ['buy', 'candy'], 'Những đồng xu ở bên trong heo đất.'],
    ['Mom puts her money in her ___.', 'purse', ['buy', 'inside'], 'Mẹ cất tiền vào ví của mẹ.'],
    ['The kite is five ___.', 'dollars', ['doll', 'inside'], 'Con diều giá năm đô la.'],
    ['I eat the ___. It is sweet.', 'candy', ['purse', 'dollars'], 'Con ăn kẹo. Kẹo ngọt.'],
    ['Dad gives me ___ every week.', 'pocket money', ['inside', 'buy'], 'Mỗi tuần bố cho con tiền tiêu vặt.'],
    ['My ___ looks like a pig.', 'piggy bank', ['purse', 'candy'], 'Heo đất của con trông giống con lợn.'],
    ['She plays with her ___.', 'doll', ['inside', 'buy'], 'Bạn ấy chơi với búp bê.'],
    ['I ___ a bee.', 'see', ['nine', 'feet'], 'Con nhìn thấy một con ong.'],
    ['I ___ my bike.', 'ride', ['kite', 'seed'], 'Con đi xe đạp.'],
    ['I have two ___.', 'feet', ['hide', 'deep'], 'Con có hai bàn chân.']
  ],
  story: {
    t: 'Dee and the Green Piggy Bank', vi: 'Dee và chú heo đất màu xanh',
    lines: [
      ['Dee is seven. She has a green piggy bank.', 'Dee bảy tuổi. Bạn ấy có một chú heo đất màu xanh lá.', 'piggyg'],
      ['Every week, Dee gets five dollars. It is her pocket money.', 'Mỗi tuần, Dee được năm đô la. Đó là tiền tiêu vặt của bạn ấy.', 'pocket'],
      ['She puts three dollars inside the piggy bank. She puts two dollars in her purse.', 'Bạn ấy bỏ ba đô la vào heo đất và cất hai đô la vào ví.', 'purse'],
      ['Dee and Mom ride to the shop. Dee sees a doll. The doll is nine dollars!', 'Dee và mẹ đạp xe đến cửa hàng. Dee thấy một con búp bê. Búp bê giá chín đô la!', 'doll'],
      ['Dee has two dollars. She buys candy. She shares it with Mike.', 'Dee có hai đô la. Bạn ấy mua kẹo và chia cho Mike.', 'candy'],
      ['At home, Dee looks at her piggy bank. “I can save,” she says. “Next time, I will buy the doll!”', 'Về nhà, Dee nhìn heo đất. “Mình có thể để dành,” bạn ấy nói. “Lần sau, mình sẽ mua búp bê!”', 'piggyg']
    ],
    qs: [
      ['What color is the piggy bank?', 'Green', ['Red', 'Blue'], 'Heo đất màu gì?'],
      ['How many dollars does Dee get every week?', 'Five', ['Two', 'Nine'], 'Mỗi tuần Dee được mấy đô la?'],
      ['How many dollars go inside the piggy bank?', 'Three', ['Five', 'Seven'], 'Dee bỏ mấy đô la vào heo đất?'],
      ['How much is the doll?', 'Nine dollars', ['Two dollars', 'Five dollars'], 'Con búp bê giá bao nhiêu?'],
      ['What does Dee buy at the shop?', 'Candy', ['A doll', 'A purse'], 'Dee mua gì ở cửa hàng?'],
      ['Who does Dee share with?', 'Mike', ['Mom', 'Dad'], 'Dee chia kẹo cho ai?'],
      ['Why does Dee save her money?', 'To buy the doll', ['To buy a bike', 'To buy candy'], 'Dee để dành tiền để làm gì?']
    ]
  },
  frames: [
    { t: 'I want to buy ___.', vi: 'Con muốn mua ___.', o: [['candy', 'kẹo'], ['a doll', 'một con búp bê'], ['a purse', 'một cái ví'], ['a kite', 'một con diều'], ['a piggy bank', 'một con heo đất']] },
    { t: 'The ___ is nine dollars.', vi: '___ giá chín đô la.', o: [['doll', 'Con búp bê'], ['purse', 'Cái ví'], ['kite', 'Con diều'], ['piggy bank', 'Con heo đất']] },
    { t: 'The money is inside the ___.', vi: 'Tiền ở bên trong ___.', o: [['piggy bank', 'con heo đất'], ['purse', 'cái ví'], ['box', 'cái hộp']] },
    { t: 'I have ___ dollars.', vi: 'Con có ___ đô la.', o: [['two', 'hai'], ['five', 'năm'], ['nine', 'chín'], ['ten', 'mười']] },
    { t: 'I need money to buy ___.', vi: 'Con cần tiền để mua ___.', o: [['a bike', 'một chiếc xe đạp'], ['a book', 'một quyển sách'], ['a ball', 'một quả bóng'], ['candy', 'kẹo']] }
  ],
  make: [
    ['What does Dee have?', 'She has a green piggy bank.', 'Dee có gì?'],
    ['How much money does Dee get?', 'She gets five dollars every week.', 'Dee được bao nhiêu tiền?'],
    ['Where does Dee put three dollars?', 'She puts them inside the piggy bank.', 'Dee bỏ ba đô la vào đâu?'],
    ['Where do Dee and Mom go?', 'They ride to the shop.', 'Dee và mẹ đi đâu?'],
    ['How much is the doll?', 'The doll is nine dollars.', 'Con búp bê giá bao nhiêu?'],
    ['What does Dee buy?', 'She buys candy at the shop.', 'Dee mua gì?'],
    ['Who does Dee share the candy with?', 'She shares it with Mike.', 'Dee chia kẹo cho ai?'],
    ['What will Dee buy next time?', 'She will buy the doll.', 'Lần sau Dee sẽ mua gì?']
  ],
  hear: [
    ['What do you want to buy, Dee? I want to buy candy, please.', 'What does Dee want to buy?', '@candy', ['@doll', '@purse'], 'Con muốn mua gì, Dee? Con muốn mua kẹo ạ.'],
    ['How much is the kite? It is seven dollars.', 'How much is the kite?', 'Seven dollars', ['Five dollars', 'Nine dollars'], 'Con diều giá bao nhiêu? Bảy đô la.'],
    ['Where is my money, Mom? It is inside the purse.', 'Where is the money?', '@purse', ['@piggy', '@pocket'], 'Tiền của con đâu mẹ? Ở trong ví.'],
    ['Do you have a bike, Mike? No, I don’t. I have a kite.', 'What does Mike have?', '@kite', ['@bike', '@jeep'], 'Mike có xe đạp không? Không ạ. Con có con diều.'],
    ['What time is it, Dad? It is nine. Time for bed.', 'What time is it?', '@nine', ['@five', '@week'], 'Mấy giờ rồi bố? Chín giờ. Đến giờ đi ngủ.'],
    ['I have ten dollars. The ball is six dollars. I can buy the ball!', 'What can he buy?', '@ball', ['@bike', '@doll'], 'Mình có mười đô la. Quả bóng giá sáu đô la. Mình mua được quả bóng!'],
    ['Is the doll inside the box? No. The doll is on my bed.', 'Where is the doll?', 'On the bed', ['Inside the box', 'At the shop'], 'Búp bê ở trong hộp à? Không. Búp bê ở trên giường của con.']
  ],
  yn: [
    ['This is a purse.', 'purse', 1, 'Đây là cái ví.'],
    ['The piggy bank is green.', 'piggyg', 1, 'Heo đất màu xanh lá.'],
    ['This is a kite.', 'bike', 0, 'Đây là xe đạp: This is a bike.'],
    ['The ball is inside the box.', 'inside', 1, 'Quả bóng ở bên trong cái hộp.'],
    ['The purse is green.', 'purse', 0, 'Cái ví màu đỏ: The purse is red.'],
    ['I can see five bees.', 'bee', 0, 'Chỉ có một con ong: I can see one bee.'],
    ['The money is inside the pocket.', 'pocket', 1, 'Tiền ở bên trong túi.'],
    ['This is candy.', 'dollars', 0, 'Đây là tiền đô la: These are dollars.'],
    ['The doll has brown hair.', 'doll', 1, 'Búp bê có tóc nâu.'],
    ['This is the number five.', 'nine', 0, 'Đây là số chín: This is the number nine.']
  ],
  shop: [['doll', 'doll'], ['candy', 'candy'], ['purse', 'purse'], ['piggy bank', 'piggy'], ['kite', 'kite'], ['bike', 'bike'], ['jeep', 'jeep'], ['ball', 'ball'], ['book', 'book']],
  talk: [
    ['What do you want to buy?', 'I want to buy candy.', 'Con muốn mua gì? – Con muốn mua kẹo.'],
    ['How much is the doll?', 'It is nine dollars.', 'Búp bê giá bao nhiêu? – Chín đô la ạ.'],
    ['Where is your money?', 'It is inside my piggy bank.', 'Tiền của con ở đâu? – Ở trong heo đất ạ.'],
    ['Do you have pocket money?', 'Yes, I do.', 'Con có tiền tiêu vặt không? – Dạ có ạ. (Không có thì nói: No, I don’t.)']
  ]
}
];
