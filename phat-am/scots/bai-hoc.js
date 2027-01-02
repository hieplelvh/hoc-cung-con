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
 * long:   truyện dài hơn, cùng dạng với story, có trò Đọc truyện dài
 * tell:   {t, vi, steps} bài kể về mình; steps cùng dạng với frames, ghép lại theo thứ tự thành một đoạn văn
 * web:    tên bài trên web học của trung tâm, hiện cạnh nút mở web
 */
window.BAI = [
{
  id: 'pocket-money', t: 'Pocket Money', vi: 'Tiền tiêu vặt', no: 'Bài 2, buổi 28 và 29', web: 'CK English 1-2, Lesson 2',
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
  long: {
    t: 'Mike and the Big Kite', vi: 'Mike và con diều lớn',
    lines: [
      ['Mike sees a big kite at the shop. “How much is the kite?” he asks. “It is twenty dollars,” says the man.', 'Mike thấy một con diều lớn ở cửa hàng. “Con diều giá bao nhiêu ạ?” bạn ấy hỏi. “Hai mươi đô la,” chú bán hàng nói.', 'kite'],
      ['At home, Mike opens his piggy bank. He sees five dollars inside. “I need more money,” he says.', 'Về nhà, Mike mở heo đất. Bạn ấy thấy bên trong có năm đô la. “Mình cần thêm tiền,” bạn ấy nói.', 'piggy'],
      ['Dad smiles. “You can save your pocket money,” he says. “It takes time, but you can do it.”', 'Bố mỉm cười. “Con có thể để dành tiền tiêu vặt,” bố nói. “Sẽ mất thời gian, nhưng con làm được.”', 'pocket'],
      ['Every week, Mike puts three dollars inside the piggy bank. He does not buy candy.', 'Mỗi tuần, Mike bỏ ba đô la vào heo đất. Bạn ấy không mua kẹo.', 'dollars'],
      ['After school, Mike helps Dad. They plant seeds together. On Sunday, he helps Mom. They cook together.', 'Sau giờ học, Mike giúp bố. Hai bố con cùng gieo hạt. Chủ nhật, bạn ấy giúp mẹ. Hai mẹ con cùng nấu ăn.', 'seed'],
      ['One day, his friend Dee is sad. She has no money for lunch. Mike gives her two dollars.', 'Một hôm, bạn Dee buồn. Bạn ấy không có tiền ăn trưa. Mike đưa cho bạn ấy hai đô la.', 'purse'],
      ['Now Mike has to wait one more week. But he feels happy.', 'Giờ Mike phải đợi thêm một tuần nữa. Nhưng bạn ấy thấy vui.', 'week'],
      ['After six weeks, Mike has twenty-one dollars. He and Dad ride to the shop. Mike buys the kite!', 'Sau sáu tuần, Mike có hai mươi mốt đô la. Bạn ấy và bố đạp xe đến cửa hàng. Mike mua được con diều!', 'bike'],
      ['Mike and Dee run with the kite. It goes up, up, up! “Thank you for sharing,” says Dee.', 'Mike và Dee chạy cùng con diều. Diều bay lên cao, cao mãi! “Cảm ơn cậu đã chia sẻ,” Dee nói.', 'kite']
    ],
    qs: [
      ['What does Mike want to buy?', 'A big kite', ['A bike', 'A doll'], 'Mike muốn mua gì?'],
      ['How much is the kite?', 'Twenty dollars', ['Five dollars', 'Nine dollars'], 'Con diều giá bao nhiêu?'],
      ['How much does Mike save every week?', 'Three dollars', ['Two dollars', 'Ten dollars'], 'Mỗi tuần Mike để dành bao nhiêu?'],
      ['What do Mike and Dad do together?', 'They plant seeds', ['They cook', 'They read'], 'Mike và bố cùng làm gì?'],
      ['When does Mike help Mom?', 'On Sunday', ['On Monday', 'On Friday'], 'Mike giúp mẹ khi nào?'],
      ['Why is Dee sad?', 'She has no money for lunch', ['She has no kite', 'She has no candy'], 'Vì sao Dee buồn?'],
      ['How does Mike feel after he helps Dee?', 'Happy', ['Sad', 'Angry'], 'Mike thấy thế nào sau khi giúp Dee?'],
      ['How long does Mike save his money?', 'Six weeks', ['Two weeks', 'Nine weeks'], 'Mike để dành tiền trong bao lâu?']
    ]
  },
  tell: {
    t: 'My Day', vi: 'Một ngày của con',
    steps: [
      { t: 'I wake up at ___.', vi: 'Con thức dậy lúc ___.', o: [['six', 'sáu giờ'], ['six thirty', 'sáu giờ rưỡi'], ['seven', 'bảy giờ']] },
      { t: 'I go to school ___.', vi: 'Con đi học ___.', o: [['by motorbike', 'bằng xe máy'], ['by car', 'bằng ô tô'], ['by bike', 'bằng xe đạp'], ['on foot', 'bằng cách đi bộ']] },
      { t: 'After school, I ___.', vi: 'Sau giờ học, con ___.', o: [['read books', 'đọc sách'], ['ride my bike', 'đi xe đạp'], ['play with my friends', 'chơi với các bạn'], ['do my homework', 'làm bài tập']] },
      { t: 'At home, I help ___.', vi: 'Ở nhà, con giúp ___.', o: [['my mom', 'mẹ'], ['my dad', 'bố'], ['my grandma', 'bà']] },
      { t: 'We ___ together.', vi: 'Hai người cùng nhau ___.', o: [['cook', 'nấu ăn'], ['clean the house', 'dọn nhà'], ['wash the dishes', 'rửa bát'], ['water the plants', 'tưới cây']] },
      { t: 'I save my pocket money to buy ___.', vi: 'Con để dành tiền tiêu vặt để mua ___.', o: [['a book', 'một quyển sách'], ['a ball', 'một quả bóng'], ['a kite', 'một con diều'], ['a bike', 'một chiếc xe đạp']] },
      { t: 'At night, I ___.', vi: 'Buổi tối, con ___.', o: [['read a story', 'đọc truyện'], ['talk with my family', 'nói chuyện với cả nhà'], ['go to bed at nine', 'đi ngủ lúc chín giờ']] }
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
