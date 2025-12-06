import { Topic, VocabItem, SentenceItem } from './types';

// --- Data for Global Success Grade 3 (Full 20 Units) ---

export const THEME_COLORS: Record<string, string> = {
  red: 'bg-red-500',
  orange: 'bg-orange-500',
  green: 'bg-emerald-500',
  blue: 'bg-blue-500',
  yellow: 'bg-yellow-500',
  purple: 'bg-purple-500',
  pink: 'bg-pink-500',
};

export const THEME_BG_SOFT: Record<string, string> = {
  red: 'bg-red-50',
  orange: 'bg-orange-50',
  green: 'bg-emerald-50',
  blue: 'bg-blue-50',
  yellow: 'bg-yellow-50',
  purple: 'bg-purple-50',
  pink: 'bg-pink-50',
};

// Helper to create topic data cleanly
const createTopic = (
  id: string, 
  number: number, 
  title: string, 
  vnTitle: string, 
  icon: string, 
  color: Topic['colorTheme'], 
  vocab: Omit<VocabItem, 'id' | 'color'>[], 
  sentences: Omit<SentenceItem, 'id'>[]
): Topic => {
  // Map color theme to tailwind classes for vocab items
  const colorMap: Record<string, string> = {
    red: 'bg-red-50 text-red-500',
    orange: 'bg-orange-50 text-orange-500',
    green: 'bg-green-50 text-green-500',
    blue: 'bg-blue-50 text-blue-500',
    yellow: 'bg-yellow-50 text-yellow-600',
    purple: 'bg-purple-50 text-purple-500',
    pink: 'bg-pink-50 text-pink-500',
  };

  const itemColor = colorMap[color];

  return {
    id,
    title,
    subtitle: `Unit ${number}: ${vnTitle}`,
    icon,
    colorTheme: color,
    vocab: vocab.map((v, idx) => ({
      ...v,
      id: `${id}_v_${idx}`,
      color: itemColor
    })),
    sentences: sentences.map((s, idx) => ({
      ...s,
      id: `${id}_s_${idx}`
    }))
  };
};

export const TOPICS: Topic[] = [
  createTopic('u1', 1, 'Hello', 'Xin chào', '👋', 'red', 
    [
      { word: 'Hello', translation: 'Xin chào', image: '👋' },
      { word: 'Hi', translation: 'Chào (thân mật)', image: '🙋' },
      { word: 'Goodbye', translation: 'Tạm biệt', image: '👋' },
      { word: 'Bye', translation: 'Tạm biệt (thân mật)', image: '🏃' },
      { word: 'How are you?', translation: 'Bạn khỏe không?', image: '❓' },
      { word: 'Fine', translation: 'Khỏe / Tốt', image: '👍' },
    ],
    [
      { speaker: 'Teacher', text: 'Hello, class.', translation: 'Chào cả lớp.', avatar: '👩‍🏫' },
      { speaker: 'Student', text: 'Hello, Mr. Huy.', translation: 'Chào thầy Huy ạ.', avatar: '👦' },
      { speaker: 'Student', text: 'How are you?', translation: 'Bạn có khỏe không?', avatar: '👧' },
      { speaker: 'Student', text: 'I\'m fine, thank you.', translation: 'Mình khỏe, cảm ơn bạn.', avatar: '👦' },
    ]
  ),
  createTopic('u2', 2, 'Our Names', 'Tên của chúng mình', '📛', 'blue',
    [
      { word: 'Name', translation: 'Tên', image: '🏷️' },
      { word: 'Spell', translation: 'Đánh vần', image: '🔤' },
      { word: 'How', translation: 'Như thế nào', image: '🤷' },
      { word: 'What', translation: 'Cái gì', image: '❓' },
    ],
    [
      { speaker: 'Student', text: 'What\'s your name?', translation: 'Tên bạn là gì?', avatar: '👦' },
      { speaker: 'Student', text: 'My name is Linh.', translation: 'Tên mình là Linh.', avatar: '👧' },
      { speaker: 'Student', text: 'How do you spell your name?', translation: 'Bạn đánh vần tên bạn thế nào?', avatar: '👦' },
      { speaker: 'Student', text: 'L-I-N-H.', translation: 'L-I-N-H.', avatar: '👧' },
    ]
  ),
  createTopic('u3', 3, 'Our Friends', 'Những người bạn', '👫', 'green',
    [
      { word: 'Teacher', translation: 'Giáo viên', image: '👩‍🏫' },
      { word: 'Friend', translation: 'Bạn bè', image: '🤝' },
      { word: 'This', translation: 'Đây (gần)', image: '👇' },
      { word: 'That', translation: 'Kia (xa)', image: '👉' },
      { word: 'Yes', translation: 'Đúng', image: '✅' },
      { word: 'No', translation: 'Không', image: '❌' },
    ],
    [
      { speaker: 'Student', text: 'Is this Mary?', translation: 'Đây có phải Mary không?', avatar: '👦' },
      { speaker: 'Student', text: 'Yes, it is.', translation: 'Đúng rồi.', avatar: '👧' },
      { speaker: 'Student', text: 'Is that Peter?', translation: 'Kia có phải Peter không?', avatar: '👦' },
      { speaker: 'Student', text: 'No, it isn\'t. It\'s Tony.', translation: 'Không phải. Đó là Tony.', avatar: '👧' },
    ]
  ),
  createTopic('u4', 4, 'Our Bodies', 'Cơ thể chúng mình', '💪', 'orange',
    [
      { word: 'Face', translation: 'Khuôn mặt', image: '😀' },
      { word: 'Hand', translation: 'Bàn tay', image: '✋' },
      { word: 'Ear', translation: 'Tai', image: '👂' },
      { word: 'Eye', translation: 'Mắt', image: '👁️' },
      { word: 'Hair', translation: 'Tóc', image: '💇' },
      { word: 'Mouth', translation: 'Miệng', image: '👄' },
      { word: 'Nose', translation: 'Mũi', image: '👃' },
      { word: 'Touch', translation: 'Chạm vào', image: '👆' },
    ],
    [
      { speaker: 'Student', text: 'What is this?', translation: 'Đây là cái gì?', avatar: '👦' },
      { speaker: 'Student', text: 'It\'s my nose.', translation: 'Đó là mũi của tớ.', avatar: '👧' },
      { speaker: 'Teacher', text: 'Touch your hair.', translation: 'Hãy chạm vào tóc của em.', avatar: '👨‍🏫' },
      { speaker: 'Teacher', text: 'Open your mouth.', translation: 'Hãy mở miệng ra.', avatar: '👨‍🏫' },
    ]
  ),
  createTopic('u5', 5, 'My Hobbies', 'Sở thích của tôi', '🎨', 'purple',
    [
      { word: 'Cooking', translation: 'Nấu ăn', image: '🍳' },
      { word: 'Dancing', translation: 'Nhảy múa', image: '💃' },
      { word: 'Drawing', translation: 'Vẽ tranh', image: '🖍️' },
      { word: 'Painting', translation: 'Tô màu', image: '🖌️' },
      { word: 'Running', translation: 'Chạy bộ', image: '🏃' },
      { word: 'Singing', translation: 'Ca hát', image: '🎤' },
      { word: 'Swimming', translation: 'Bơi lội', image: '🏊' },
      { word: 'Walking', translation: 'Đi bộ', image: '🚶' },
    ],
    [
      { speaker: 'Student', text: 'What is your hobby?', translation: 'Sở thích của bạn là gì?', avatar: '👦' },
      { speaker: 'Student', text: 'It\'s singing.', translation: 'Là ca hát.', avatar: '👧' },
      { speaker: 'Student', text: 'I like cooking.', translation: 'Mình thích nấu ăn.', avatar: '👦' },
      { speaker: 'Student', text: 'I like swimming.', translation: 'Mình thích bơi lội.', avatar: '👧' },
    ]
  ),
  createTopic('u6', 6, 'Our School', 'Trường học', '🏫', 'yellow',
    [
      { word: 'School', translation: 'Trường học', image: '🏫' },
      { word: 'Classroom', translation: 'Lớp học', image: '👨‍🏫' },
      { word: 'Library', translation: 'Thư viện', image: '📚' },
      { word: 'Playground', translation: 'Sân chơi', image: '🎡' },
      { word: 'Gym', translation: 'Phòng thể chất', image: '🏋️' },
      { word: 'Computer room', translation: 'Phòng máy tính', image: '💻' },
    ],
    [
      { speaker: 'Student', text: 'Is this our school?', translation: 'Đây có phải trường chúng ta không?', avatar: '👦' },
      { speaker: 'Student', text: 'Yes, it is.', translation: 'Đúng rồi.', avatar: '👧' },
      { speaker: 'Student', text: 'Let\'s go to the playground.', translation: 'Cùng ra sân chơi nào.', avatar: '👦' },
      { speaker: 'Student', text: 'OK, let\'s go.', translation: 'Được, đi thôi.', avatar: '👧' },
    ]
  ),
  createTopic('u7', 7, 'Classroom Instructions', 'Mệnh lệnh trong lớp', '🤫', 'pink',
    [
      { word: 'Open', translation: 'Mở', image: '📖' },
      { word: 'Close', translation: 'Đóng', image: '📕' },
      { word: 'Stand up', translation: 'Đứng lên', image: '🧍' },
      { word: 'Sit down', translation: 'Ngồi xuống', image: '🪑' },
      { word: 'Speak', translation: 'Nói', image: '🗣️' },
      { word: 'Come here', translation: 'Lại đây', image: '👇' },
    ],
    [
      { speaker: 'Teacher', text: 'Open your book, please!', translation: 'Các em hãy mở sách ra nào!', avatar: '👨‍🏫' },
      { speaker: 'Student', text: 'Yes, teacher.', translation: 'Vâng thưa thầy.', avatar: '👦' },
      { speaker: 'Teacher', text: 'May I come in?', translation: 'Em có thể vào lớp không ạ?', avatar: '👧' },
      { speaker: 'Teacher', text: 'Yes, you can.', translation: 'Được, em vào đi.', avatar: '👨‍🏫' },
    ]
  ),
  createTopic('u8', 8, 'My School Things', 'Dụng cụ học tập', '🎒', 'red',
    [
      { word: 'Pen', translation: 'Bút mực', image: '🖊️' },
      { word: 'Pencil', translation: 'Bút chì', image: '✏️' },
      { word: 'Ruler', translation: 'Thước kẻ', image: '📏' },
      { word: 'Rubber', translation: 'Cục tẩy', image: '🧼' },
      { word: 'School bag', translation: 'Cặp sách', image: '🎒' },
      { word: 'Book', translation: 'Quyển sách', image: '📚' },
      { word: 'Notebook', translation: 'Quyển vở', image: '📓' },
      { word: 'Pencil case', translation: 'Hộp bút', image: '👝' },
    ],
    [
      { speaker: 'Student', text: 'I have a pen.', translation: 'Mình có một cái bút mực.', avatar: '👦' },
      { speaker: 'Student', text: 'Do you have a ruler?', translation: 'Bạn có thước kẻ không?', avatar: '👧' },
      { speaker: 'Student', text: 'Yes, I do.', translation: 'Mình có.', avatar: '👦' },
      { speaker: 'Student', text: 'No, I don\'t.', translation: 'Mình không có.', avatar: '👧' },
    ]
  ),
  createTopic('u9', 9, 'Colours', 'Màu sắc', '🎨', 'blue',
    [
      { word: 'Red', translation: 'Màu đỏ', image: '🟥' },
      { word: 'Blue', translation: 'Màu xanh dương', image: '🟦' },
      { word: 'Green', translation: 'Màu xanh lá', image: '🟩' },
      { word: 'Yellow', translation: 'Màu vàng', image: '🟨' },
      { word: 'Orange', translation: 'Màu cam', image: '🟧' },
      { word: 'White', translation: 'Màu trắng', image: '⬜' },
      { word: 'Black', translation: 'Màu đen', image: '⬛' },
      { word: 'Brown', translation: 'Màu nâu', image: '🟫' },
    ],
    [
      { speaker: 'Student', text: 'Is this your school bag?', translation: 'Đây là cặp sách của bạn phải không?', avatar: '👦' },
      { speaker: 'Student', text: 'Yes, it is.', translation: 'Đúng rồi.', avatar: '👧' },
      { speaker: 'Student', text: 'What colour is it?', translation: 'Nó màu gì?', avatar: '👦' },
      { speaker: 'Student', text: 'It\'s orange.', translation: 'Nó màu cam.', avatar: '👧' },
    ]
  ),
  createTopic('u10', 10, 'Break Time', 'Giờ ra chơi', '⚽', 'green',
    [
      { word: 'Badminton', translation: 'Cầu lông', image: '🏸' },
      { word: 'Basketball', translation: 'Bóng rổ', image: '🏀' },
      { word: 'Chess', translation: 'Cờ vua', image: '♟️' },
      { word: 'Football', translation: 'Bóng đá', image: '⚽' },
      { word: 'Table tennis', translation: 'Bóng bàn', image: '🏓' },
      { word: 'Volleyball', translation: 'Bóng chuyền', image: '🏐' },
      { word: 'Word puzzle', translation: 'Trò giải ô chữ', image: '🔡' },
    ],
    [
      { speaker: 'Student', text: 'What do you do at break time?', translation: 'Bạn làm gì vào giờ ra chơi?', avatar: '👦' },
      { speaker: 'Student', text: 'I play football.', translation: 'Mình chơi bóng đá.', avatar: '👧' },
      { speaker: 'Student', text: 'Do you play chess?', translation: 'Bạn có chơi cờ vua không?', avatar: '👦' },
      { speaker: 'Student', text: 'No, I don\'t.', translation: 'Không, mình không chơi.', avatar: '👧' },
    ]
  ),
  createTopic('u11', 11, 'My Family', 'Gia đình', '👨‍👩‍👧‍👦', 'orange',
    [
      { word: 'Father', translation: 'Bố', image: '👨' },
      { word: 'Mother', translation: 'Mẹ', image: '👩' },
      { word: 'Brother', translation: 'Anh/Em trai', image: '👦' },
      { word: 'Sister', translation: 'Chị/Em gái', image: '👧' },
      { word: 'Grandfather', translation: 'Ông', image: '👴' },
      { word: 'Grandmother', translation: 'Bà', image: '👵' },
    ],
    [
      { speaker: 'Student', text: 'Who is that?', translation: 'Kia là ai?', avatar: '👦' },
      { speaker: 'Student', text: 'He is my father.', translation: 'Ông ấy là bố của mình.', avatar: '👧' },
      { speaker: 'Student', text: 'How old is he?', translation: 'Bố bạn bao nhiêu tuổi?', avatar: '👦' },
      { speaker: 'Student', text: 'He is forty years old.', translation: 'Bố mình 40 tuổi.', avatar: '👧' },
    ]
  ),
  createTopic('u12', 12, 'Jobs', 'Nghề nghiệp', '👮', 'purple',
    [
      { word: 'Doctor', translation: 'Bác sĩ', image: '👨‍⚕️' },
      { word: 'Driver', translation: 'Tài xế', image: '🚌' },
      { word: 'Farmer', translation: 'Nông dân', image: '🌾' },
      { word: 'Worker', translation: 'Công nhân', image: '👷' },
      { word: 'Teacher', translation: 'Giáo viên', image: '👩‍🏫' },
      { word: 'Cook', translation: 'Đầu bếp', image: '👨‍🍳' },
      { word: 'Nurse', translation: 'Y tá', image: '👩‍⚕️' },
    ],
    [
      { speaker: 'Student', text: 'What is his job?', translation: 'Chú ấy làm nghề gì?', avatar: '👦' },
      { speaker: 'Student', text: 'He is a driver.', translation: 'Chú ấy là tài xế.', avatar: '👧' },
      { speaker: 'Student', text: 'Is she a doctor?', translation: 'Cô ấy có phải bác sĩ không?', avatar: '👦' },
      { speaker: 'Student', text: 'Yes, she is.', translation: 'Đúng rồi.', avatar: '👧' },
    ]
  ),
  createTopic('u13', 13, 'My House', 'Ngôi nhà của tôi', '🏠', 'yellow',
    [
      { word: 'Bedroom', translation: 'Phòng ngủ', image: '🛏️' },
      { word: 'Bathroom', translation: 'Phòng tắm', image: '🚿' },
      { word: 'Dining room', translation: 'Phòng ăn', image: '🍽️' },
      { word: 'Kitchen', translation: 'Nhà bếp', image: '🍳' },
      { word: 'Living room', translation: 'Phòng khách', image: '🛋️' },
      { word: 'Garden', translation: 'Khu vườn', image: '🌳' },
      { word: 'House', translation: 'Ngôi nhà', image: '🏠' },
    ],
    [
      { speaker: 'Student', text: 'Where is the living room?', translation: 'Phòng khách ở đâu?', avatar: '👦' },
      { speaker: 'Student', text: 'It\'s here.', translation: 'Nó ở đây.', avatar: '👧' },
      { speaker: 'Student', text: 'Where is the kitchen?', translation: 'Nhà bếp ở đâu?', avatar: '👦' },
      { speaker: 'Student', text: 'It\'s there.', translation: 'Nó ở kia.', avatar: '👧' },
    ]
  ),
  createTopic('u14', 14, 'My Bedroom', 'Phòng ngủ của tôi', '🛏️', 'pink',
    [
      { word: 'Bed', translation: 'Cái giường', image: '🛏️' },
      { word: 'Chair', translation: 'Cái ghế', image: '🪑' },
      { word: 'Desk', translation: 'Cái bàn học', image: '✍️' },
      { word: 'Door', translation: 'Cửa ra vào', image: '🚪' },
      { word: 'Lamp', translation: 'Đèn ngủ', image: '🏮' },
      { word: 'Window', translation: 'Cửa sổ', image: '🪟' },
    ],
    [
      { speaker: 'Student', text: 'There is a bed in the room.', translation: 'Có một cái giường trong phòng.', avatar: '👦' },
      { speaker: 'Student', text: 'There are two chairs.', translation: 'Có hai cái ghế.', avatar: '👧' },
      { speaker: 'Student', text: 'Is there a lamp?', translation: 'Có cái đèn nào không?', avatar: '👦' },
      { speaker: 'Student', text: 'Yes, there is.', translation: 'Có chứ.', avatar: '👧' },
    ]
  ),
  createTopic('u15', 15, 'At The Dining Table', 'Tại bàn ăn', '🍽️', 'red',
    [
      { word: 'Beans', translation: 'Đậu', image: '🥜' },
      { word: 'Bread', translation: 'Bánh mì', image: '🍞' },
      { word: 'Eggs', translation: 'Trứng', image: '🥚' },
      { word: 'Fish', translation: 'Cá', image: '🐟' },
      { word: 'Juice', translation: 'Nước ép', image: '🧃' },
      { word: 'Meat', translation: 'Thịt', image: '🥩' },
      { word: 'Milk', translation: 'Sữa', image: '🥛' },
      { word: 'Rice', translation: 'Cơm', image: '🍚' },
    ],
    [
      { speaker: 'Student', text: 'Do you like milk?', translation: 'Bạn có thích sữa không?', avatar: '👦' },
      { speaker: 'Student', text: 'Yes, I do.', translation: 'Mình có.', avatar: '👧' },
      { speaker: 'Student', text: 'Would you like some rice?', translation: 'Bạn có muốn ăn chút cơm không?', avatar: '👦' },
      { speaker: 'Student', text: 'No, thanks.', translation: 'Không, cảm ơn.', avatar: '👧' },
    ]
  ),
  createTopic('u16', 16, 'My Pets', 'Thú cưng', '🐶', 'blue',
    [
      { word: 'Dog', translation: 'Con chó', image: '🐶' },
      { word: 'Cat', translation: 'Con mèo', image: '🐱' },
      { word: 'Bird', translation: 'Con chim', image: '🐦' },
      { word: 'Rabbit', translation: 'Con thỏ', image: '🐰' },
      { word: 'Goldfish', translation: 'Cá vàng', image: '🐠' },
      { word: 'Parrot', translation: 'Con vẹt', image: '🦜' },
    ],
    [
      { speaker: 'Student', text: 'Do you have any cats?', translation: 'Bạn có con mèo nào không?', avatar: '👦' },
      { speaker: 'Student', text: 'Yes, I do.', translation: 'Mình có.', avatar: '👧' },
      { speaker: 'Student', text: 'I have two cats.', translation: 'Mình có 2 con mèo.', avatar: '👧' },
    ]
  ),
  createTopic('u17', 17, 'Our Toys', 'Đồ chơi', '🧸', 'green',
    [
      { word: 'Car', translation: 'Ô tô', image: '🚗' },
      { word: 'Kite', translation: 'Cái diều', image: '🪁' },
      { word: 'Plane', translation: 'Máy bay', image: '✈️' },
      { word: 'Ship', translation: 'Tàu thủy', image: '🚢' },
      { word: 'Teddy bear', translation: 'Gấu bông', image: '🧸' },
      { word: 'Train', translation: 'Tàu hỏa', image: '🚂' },
      { word: 'Truck', translation: 'Xe tải', image: '🚚' },
      { word: 'Doll', translation: 'Búp bê', image: '🎎' },
    ],
    [
      { speaker: 'Student', text: 'I have a kite.', translation: 'Mình có một cái diều.', avatar: '👦' },
      { speaker: 'Student', text: 'He has a car.', translation: 'Cậu ấy có một cái ô tô.', avatar: '👧' },
      { speaker: 'Student', text: 'She has two dolls.', translation: 'Cô ấy có 2 con búp bê.', avatar: '👦' },
    ]
  ),
  createTopic('u18', 18, 'Playing and Doing', 'Vui chơi và hoạt động', '⛹️', 'orange',
    [
      { word: 'Cleaning', translation: 'Lau dọn', image: '🧹' },
      { word: 'Drawing', translation: 'Vẽ', image: '🖍️' },
      { word: 'Flying', translation: 'Thả (diều)', image: '🪁' },
      { word: 'Painting', translation: 'Tô màu', image: '🖌️' },
      { word: 'Reading', translation: 'Đọc sách', image: '📖' },
      { word: 'Watching', translation: 'Xem (TV)', image: '📺' },
    ],
    [
      { speaker: 'Student', text: 'What are you doing?', translation: 'Bạn đang làm gì thế?', avatar: '👦' },
      { speaker: 'Student', text: 'I\'m reading.', translation: 'Mình đang đọc sách.', avatar: '👧' },
      { speaker: 'Student', text: 'What is she doing?', translation: 'Cô ấy đang làm gì?', avatar: '👦' },
      { speaker: 'Student', text: 'She is singing.', translation: 'Cô ấy đang hát.', avatar: '👧' },
    ]
  ),
  createTopic('u19', 19, 'Outdoor Activities', 'Hoạt động ngoài trời', '🌳', 'purple',
    [
      { word: 'Cycling', translation: 'Đạp xe', image: '🚲' },
      { word: 'Flying a kite', translation: 'Thả diều', image: '🪁' },
      { word: 'Playing badminton', translation: 'Chơi cầu lông', image: '🏸' },
      { word: 'Playing football', translation: 'Chơi bóng đá', image: '⚽' },
      { word: 'Skating', translation: 'Trượt patin', image: '⛸️' },
      { word: 'Skipping', translation: 'Nhảy dây', image: '🤸' },
    ],
    [
      { speaker: 'Student', text: 'What is he doing?', translation: 'Cậu ấy đang làm gì?', avatar: '👦' },
      { speaker: 'Student', text: 'He\'s cycling.', translation: 'Cậu ấy đang đạp xe.', avatar: '👧' },
      { speaker: 'Student', text: 'She is skating in the park.', translation: 'Cô ấy đang trượt patin trong công viên.', avatar: '👦' },
    ]
  ),
  createTopic('u20', 20, 'At The Zoo', 'Sở thú', '🦁', 'yellow',
    [
      { word: 'Elephant', translation: 'Con voi', image: '🐘' },
      { word: 'Monkey', translation: 'Con khỉ', image: '🐒' },
      { word: 'Tiger', translation: 'Con hổ', image: '🐅' },
      { word: 'Parrot', translation: 'Con vẹt', image: '🦜' },
      { word: 'Peacock', translation: 'Con công', image: '🦚' },
      { word: 'Count', translation: 'Đếm', image: '🔢' },
    ],
    [
      { speaker: 'Student', text: 'What can you see?', translation: 'Bạn có thể nhìn thấy gì?', avatar: '👦' },
      { speaker: 'Student', text: 'I can see a tiger.', translation: 'Mình thấy một con hổ.', avatar: '👧' },
      { speaker: 'Student', text: 'What is the monkey doing?', translation: 'Con khỉ đang làm gì?', avatar: '👦' },
      { speaker: 'Student', text: 'It\'s counting.', translation: 'Nó đang tập đếm.', avatar: '👧' },
    ]
  ),
];
