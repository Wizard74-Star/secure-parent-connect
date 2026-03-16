export const IMAGES = {
  hero: 'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675509440_8fe753ef.jpg',
  community: 'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675595522_89e387e5.jpg',
  parents: [
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675527849_25b47371.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675536428_eed33384.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675538058_ea4b9ea7.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675530483_9c599f81.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675532019_9ada2452.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675540214_2f6a22da.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675536485_cf2bddbe.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675537250_aee53a7c.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675538005_5cd305b2.jpg',
  ],
  activities: [
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675561220_d4ba254a.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675560483_50815249.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675563585_bd45795b.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675567920_e707ed6c.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675569017_cb3da5ce.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675564442_1ea74187.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675566111_1f310a07.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675564126_7f18239f.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675569683_caa864be.jpg',
  ],
  headshots: [
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675619847_c4a75637.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675626988_d02a42b7.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675616238_ca9dae7d.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675617350_ea4f0476.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675618663_bcdb39b2.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69b82384f6ab027687ce02a8_1773675618488_0204c9be.jpg',
  ],
};

export interface Parent {
  id: string;
  full_name: string;
  email: string;
  avatar_url: string;
  bio: string;
  neighborhood: string;
  city: string;
  children_info: { name: string; age: number; gender: string }[];
  interests: string[];
  is_verified: boolean;
  verification_level: 'basic' | 'verified' | 'premium';
  credits: number;
  membership_status: 'free' | 'premium';
  created_at: string;
}

export interface Playdate {
  id: string;
  host_id: string;
  host_name: string;
  host_avatar: string;
  host_verified: boolean;
  title: string;
  description: string;
  location: string;
  address: string;
  date_time: string;
  duration_minutes: number;
  age_range_min: number;
  age_range_max: number;
  activity_type: string;
  max_spots: number;
  spots_taken: number;
  image_url: string;
  is_active: boolean;
}

export interface CommunityPost {
  id: string;
  author_id: string;
  author_name: string;
  author_avatar: string;
  author_verified: boolean;
  content: string;
  post_type: 'general' | 'recommendation' | 'playdate_announcement' | 'question' | 'tip';
  likes_count: number;
  comments_count: number;
  image_url?: string;
  created_at: string;
  liked?: boolean;
}

export interface Message {
  id: string;
  sender_id: string;
  sender_name: string;
  sender_avatar: string;
  receiver_id: string;
  content: string;
  is_read: boolean;
  created_at: string;
}

export interface CreditTransaction {
  id: string;
  amount: number;
  type: 'earned' | 'spent';
  description: string;
  created_at: string;
}

export const ACTIVITY_TYPES = [
  'Park Play', 'Arts & Crafts', 'Sports', 'Swimming', 'Music', 'Science',
  'Nature Walk', 'Library', 'Cooking', 'Dance', 'Board Games', 'Outdoor Adventure'
];

export const NEIGHBORHOODS = [
  'Downtown', 'Westside', 'Eastside', 'North Hills', 'South Bay',
  'Midtown', 'Lakewood', 'Riverside', 'Sunset Park', 'Oak Grove'
];

export const INTERESTS = [
  'Outdoor Activities', 'Arts & Crafts', 'Sports', 'Music', 'Reading',
  'Cooking', 'Science', 'Dance', 'Board Games', 'Gardening', 'Yoga', 'Photography'
];

export const sampleParents: Parent[] = [
  {
    id: 'p1', full_name: 'Sarah Mitchell', email: 'sarah@example.com',
    avatar_url: IMAGES.headshots[0], bio: 'Mom of two energetic boys. Love outdoor adventures and arts & crafts. Always looking for fun playdates in the park!',
    neighborhood: 'Westside', city: 'Portland', children_info: [{ name: 'Liam', age: 5, gender: 'boy' }, { name: 'Noah', age: 3, gender: 'boy' }],
    interests: ['Outdoor Activities', 'Arts & Crafts', 'Sports'], is_verified: true, verification_level: 'verified', credits: 120, membership_status: 'premium', created_at: '2025-08-15'
  },
  {
    id: 'p2', full_name: 'Marcus Johnson', email: 'marcus@example.com',
    avatar_url: IMAGES.headshots[1], bio: 'Single dad raising a wonderful daughter. We enjoy science experiments, nature walks, and building things together.',
    neighborhood: 'Downtown', city: 'Portland', children_info: [{ name: 'Zoe', age: 7, gender: 'girl' }],
    interests: ['Science', 'Nature Walk', 'Board Games'], is_verified: true, verification_level: 'premium', credits: 200, membership_status: 'premium', created_at: '2025-06-20'
  },
  {
    id: 'p3', full_name: 'Emily Chen', email: 'emily@example.com',
    avatar_url: IMAGES.headshots[2], bio: 'Homeschooling mom of three. Passionate about creating enriching social experiences for our kids.',
    neighborhood: 'North Hills', city: 'Portland', children_info: [{ name: 'Mia', age: 8, gender: 'girl' }, { name: 'Ethan', age: 6, gender: 'boy' }, { name: 'Lily', age: 4, gender: 'girl' }],
    interests: ['Reading', 'Music', 'Cooking', 'Arts & Crafts'], is_verified: true, verification_level: 'verified', credits: 85, membership_status: 'premium', created_at: '2025-09-01'
  },
  {
    id: 'p4', full_name: 'David Rodriguez', email: 'david@example.com',
    avatar_url: IMAGES.headshots[3], bio: 'Stay-at-home dad who loves organizing group activities. Former teacher with a passion for education through play.',
    neighborhood: 'Eastside', city: 'Portland', children_info: [{ name: 'Sofia', age: 4, gender: 'girl' }, { name: 'Lucas', age: 2, gender: 'boy' }],
    interests: ['Sports', 'Outdoor Activities', 'Dance'], is_verified: true, verification_level: 'verified', credits: 150, membership_status: 'free', created_at: '2025-07-10'
  },
  {
    id: 'p5', full_name: 'Jessica Thompson', email: 'jessica@example.com',
    avatar_url: IMAGES.headshots[4], bio: 'Working mom who treasures weekend playdates. My twins keep me busy but I love connecting with other parents.',
    neighborhood: 'South Bay', city: 'Portland', children_info: [{ name: 'Ava', age: 6, gender: 'girl' }, { name: 'Emma', age: 6, gender: 'girl' }],
    interests: ['Swimming', 'Dance', 'Music'], is_verified: false, verification_level: 'basic', credits: 50, membership_status: 'free', created_at: '2025-11-05'
  },
  {
    id: 'p6', full_name: 'Michael Park', email: 'michael@example.com',
    avatar_url: IMAGES.headshots[5], bio: 'Tech dad who believes in balanced screen time. We love building robots, playing soccer, and exploring nature.',
    neighborhood: 'Midtown', city: 'Portland', children_info: [{ name: 'James', age: 9, gender: 'boy' }, { name: 'Oliver', age: 5, gender: 'boy' }],
    interests: ['Science', 'Sports', 'Board Games', 'Outdoor Activities'], is_verified: true, verification_level: 'premium', credits: 300, membership_status: 'premium', created_at: '2025-05-18'
  },
  {
    id: 'p7', full_name: 'Amanda Foster', email: 'amanda@example.com',
    avatar_url: IMAGES.parents[0], bio: 'Pediatric nurse and mom of one. Safety-conscious and always up for creative play sessions.',
    neighborhood: 'Lakewood', city: 'Portland', children_info: [{ name: 'Charlotte', age: 3, gender: 'girl' }],
    interests: ['Arts & Crafts', 'Yoga', 'Gardening'], is_verified: true, verification_level: 'verified', credits: 95, membership_status: 'free', created_at: '2025-10-12'
  },
  {
    id: 'p8', full_name: 'Robert Kim', email: 'robert@example.com',
    avatar_url: IMAGES.parents[1], bio: 'Weekend warrior dad. Love taking the kids on adventures - hiking, biking, and exploring new playgrounds.',
    neighborhood: 'Riverside', city: 'Portland', children_info: [{ name: 'Henry', age: 7, gender: 'boy' }, { name: 'Grace', age: 4, gender: 'girl' }],
    interests: ['Outdoor Activities', 'Sports', 'Photography'], is_verified: true, verification_level: 'verified', credits: 175, membership_status: 'premium', created_at: '2025-08-28'
  },
  {
    id: 'p9', full_name: 'Lisa Nguyen', email: 'lisa@example.com',
    avatar_url: IMAGES.parents[2], bio: 'Bilingual mom raising multicultural kids. Love cooking playdates and cultural exchange activities.',
    neighborhood: 'Sunset Park', city: 'Portland', children_info: [{ name: 'Aiden', age: 5, gender: 'boy' }],
    interests: ['Cooking', 'Music', 'Dance', 'Reading'], is_verified: false, verification_level: 'basic', credits: 30, membership_status: 'free', created_at: '2026-01-15'
  },
  {
    id: 'p10', full_name: 'Chris Williams', email: 'chris@example.com',
    avatar_url: IMAGES.parents[3], bio: 'Retired military, now full-time dad. Structured but fun - we love obstacle courses and team sports!',
    neighborhood: 'Oak Grove', city: 'Portland', children_info: [{ name: 'Jack', age: 8, gender: 'boy' }, { name: 'Ella', age: 6, gender: 'girl' }, { name: 'Ben', age: 3, gender: 'boy' }],
    interests: ['Sports', 'Outdoor Activities', 'Board Games'], is_verified: true, verification_level: 'premium', credits: 250, membership_status: 'premium', created_at: '2025-04-22'
  },
];

export const samplePlaydates: Playdate[] = [
  {
    id: 'pd1', host_id: 'p1', host_name: 'Sarah Mitchell', host_avatar: IMAGES.headshots[0], host_verified: true,
    title: 'Morning Park Adventure', description: 'Join us for a fun morning at Westside Park! We\'ll have bubbles, chalk, and snacks. Perfect for toddlers and preschoolers.',
    location: 'Westside Park', address: '123 Park Ave, Portland', date_time: '2026-03-20T10:00:00', duration_minutes: 120,
    age_range_min: 2, age_range_max: 5, activity_type: 'Park Play', max_spots: 6, spots_taken: 3, image_url: IMAGES.activities[0], is_active: true
  },
  {
    id: 'pd2', host_id: 'p2', host_name: 'Marcus Johnson', host_avatar: IMAGES.headshots[1], host_verified: true,
    title: 'Science Explorers Club', description: 'Hands-on science experiments for curious minds! This week: volcano eruptions and slime making.',
    location: 'Community Center', address: '456 Main St, Portland', date_time: '2026-03-21T14:00:00', duration_minutes: 90,
    age_range_min: 5, age_range_max: 9, activity_type: 'Science', max_spots: 8, spots_taken: 5, image_url: IMAGES.activities[1], is_active: true
  },
  {
    id: 'pd3', host_id: 'p3', host_name: 'Emily Chen', host_avatar: IMAGES.headshots[2], host_verified: true,
    title: 'Creative Arts Workshop', description: 'Painting, drawing, and mixed media fun! All supplies provided. Let your little artists shine.',
    location: 'Art Studio Downtown', address: '789 Creative Blvd, Portland', date_time: '2026-03-22T09:30:00', duration_minutes: 120,
    age_range_min: 4, age_range_max: 10, activity_type: 'Arts & Crafts', max_spots: 10, spots_taken: 7, image_url: IMAGES.activities[2], is_active: true
  },
  {
    id: 'pd4', host_id: 'p4', host_name: 'David Rodriguez', host_avatar: IMAGES.headshots[3], host_verified: true,
    title: 'Mini Soccer Stars', description: 'Fun, non-competitive soccer for beginners. Learn basic skills while making friends!',
    location: 'Eastside Sports Field', address: '321 Sports Way, Portland', date_time: '2026-03-23T10:00:00', duration_minutes: 60,
    age_range_min: 3, age_range_max: 6, activity_type: 'Sports', max_spots: 12, spots_taken: 8, image_url: IMAGES.activities[3], is_active: true
  },
  {
    id: 'pd5', host_id: 'p5', host_name: 'Jessica Thompson', host_avatar: IMAGES.headshots[4], host_verified: false,
    title: 'Splash & Play Swimming', description: 'Supervised pool time with games and floaties. Parents must stay poolside. Sunscreen provided!',
    location: 'South Bay Pool', address: '555 Aqua Dr, Portland', date_time: '2026-03-24T11:00:00', duration_minutes: 90,
    age_range_min: 4, age_range_max: 8, activity_type: 'Swimming', max_spots: 8, spots_taken: 4, image_url: IMAGES.activities[4], is_active: true
  },
  {
    id: 'pd6', host_id: 'p6', host_name: 'Michael Park', host_avatar: IMAGES.headshots[5], host_verified: true,
    title: 'Robot Building Workshop', description: 'Build simple robots with recycled materials! STEM learning disguised as pure fun.',
    location: 'Tech Hub Midtown', address: '888 Innovation St, Portland', date_time: '2026-03-25T13:00:00', duration_minutes: 120,
    age_range_min: 6, age_range_max: 12, activity_type: 'Science', max_spots: 8, spots_taken: 6, image_url: IMAGES.activities[5], is_active: true
  },
  {
    id: 'pd7', host_id: 'p7', host_name: 'Amanda Foster', host_avatar: IMAGES.parents[0], host_verified: true,
    title: 'Garden Explorers', description: 'Plant seeds, dig in dirt, and learn about nature. A sensory-rich experience for little ones.',
    location: 'Community Garden', address: '222 Green Lane, Portland', date_time: '2026-03-26T09:00:00', duration_minutes: 90,
    age_range_min: 2, age_range_max: 5, activity_type: 'Nature Walk', max_spots: 6, spots_taken: 2, image_url: IMAGES.activities[6], is_active: true
  },
  {
    id: 'pd8', host_id: 'p8', host_name: 'Robert Kim', host_avatar: IMAGES.parents[1], host_verified: true,
    title: 'Trail Hiking for Families', description: 'Easy 2-mile trail perfect for kids. Bring water and snacks. We\'ll spot birds and bugs along the way!',
    location: 'Forest Park Trail', address: '100 Trail Head Rd, Portland', date_time: '2026-03-27T08:30:00', duration_minutes: 150,
    age_range_min: 5, age_range_max: 12, activity_type: 'Outdoor Adventure', max_spots: 10, spots_taken: 4, image_url: IMAGES.activities[7], is_active: true
  },
  {
    id: 'pd9', host_id: 'p9', host_name: 'Lisa Nguyen', host_avatar: IMAGES.parents[2], host_verified: false,
    title: 'Kids Cooking Class', description: 'Make healthy snacks together! This week: fruit sushi rolls and smoothie bowls. Allergy-friendly options available.',
    location: 'Sunset Park Kitchen', address: '444 Culinary Way, Portland', date_time: '2026-03-28T15:00:00', duration_minutes: 90,
    age_range_min: 4, age_range_max: 10, activity_type: 'Cooking', max_spots: 8, spots_taken: 5, image_url: IMAGES.activities[8], is_active: true
  },
  {
    id: 'pd10', host_id: 'p10', host_name: 'Chris Williams', host_avatar: IMAGES.parents[3], host_verified: true,
    title: 'Obstacle Course Challenge', description: 'Fun outdoor obstacle course with climbing, crawling, and balancing. Medals for everyone!',
    location: 'Oak Grove Park', address: '777 Oak St, Portland', date_time: '2026-03-29T10:00:00', duration_minutes: 90,
    age_range_min: 5, age_range_max: 10, activity_type: 'Sports', max_spots: 15, spots_taken: 9, image_url: IMAGES.activities[0], is_active: true
  },
  {
    id: 'pd11', host_id: 'p1', host_name: 'Sarah Mitchell', host_avatar: IMAGES.headshots[0], host_verified: true,
    title: 'Storytime & Crafts', description: 'Read a story together then create art inspired by the book. This week: The Very Hungry Caterpillar!',
    location: 'Westside Library', address: '150 Book St, Portland', date_time: '2026-03-30T10:00:00', duration_minutes: 90,
    age_range_min: 2, age_range_max: 6, activity_type: 'Library', max_spots: 10, spots_taken: 6, image_url: IMAGES.activities[1], is_active: true
  },
  {
    id: 'pd12', host_id: 'p3', host_name: 'Emily Chen', host_avatar: IMAGES.headshots[2], host_verified: true,
    title: 'Music & Movement', description: 'Sing, dance, and play instruments! A joyful music session for toddlers and preschoolers.',
    location: 'North Hills Music Room', address: '333 Melody Ave, Portland', date_time: '2026-03-31T11:00:00', duration_minutes: 60,
    age_range_min: 1, age_range_max: 4, activity_type: 'Music', max_spots: 12, spots_taken: 8, image_url: IMAGES.activities[2], is_active: true
  },
  {
    id: 'pd13', host_id: 'p6', host_name: 'Michael Park', host_avatar: IMAGES.headshots[5], host_verified: true,
    title: 'Board Game Bonanza', description: 'Classic and modern board games for kids and families. Snacks provided. Come make new friends!',
    location: 'Midtown Game Cafe', address: '999 Fun St, Portland', date_time: '2026-04-01T14:00:00', duration_minutes: 120,
    age_range_min: 6, age_range_max: 12, activity_type: 'Board Games', max_spots: 8, spots_taken: 3, image_url: IMAGES.activities[3], is_active: true
  },
  {
    id: 'pd14', host_id: 'p4', host_name: 'David Rodriguez', host_avatar: IMAGES.headshots[3], host_verified: true,
    title: 'Dance Party Fridays', description: 'High-energy dance party with kid-friendly music. Learn simple choreography and freestyle!',
    location: 'Eastside Dance Studio', address: '567 Rhythm Rd, Portland', date_time: '2026-04-03T16:00:00', duration_minutes: 60,
    age_range_min: 3, age_range_max: 8, activity_type: 'Dance', max_spots: 15, spots_taken: 10, image_url: IMAGES.activities[4], is_active: true
  },
  {
    id: 'pd15', host_id: 'p8', host_name: 'Robert Kim', host_avatar: IMAGES.parents[1], host_verified: true,
    title: 'Nature Photography Walk', description: 'Bring a camera or phone! Kids learn to photograph nature. We\'ll print the best shots afterward.',
    location: 'Riverside Nature Reserve', address: '200 River Rd, Portland', date_time: '2026-04-04T09:00:00', duration_minutes: 120,
    age_range_min: 7, age_range_max: 12, activity_type: 'Nature Walk', max_spots: 8, spots_taken: 2, image_url: IMAGES.activities[5], is_active: true
  },
  {
    id: 'pd16', host_id: 'p2', host_name: 'Marcus Johnson', host_avatar: IMAGES.headshots[1], host_verified: true,
    title: 'Lego Building Challenge', description: 'Bring your own Legos or use ours! Themed building challenges with prizes for creativity.',
    location: 'Downtown Play Space', address: '400 Block St, Portland', date_time: '2026-04-05T13:00:00', duration_minutes: 120,
    age_range_min: 4, age_range_max: 10, activity_type: 'Arts & Crafts', max_spots: 10, spots_taken: 7, image_url: IMAGES.activities[6], is_active: true
  },
  {
    id: 'pd17', host_id: 'p7', host_name: 'Amanda Foster', host_avatar: IMAGES.parents[0], host_verified: true,
    title: 'Yoga for Little Ones', description: 'Gentle yoga poses and mindfulness for kids. Mats provided. Parents welcome to join!',
    location: 'Lakewood Wellness Center', address: '600 Calm St, Portland', date_time: '2026-04-06T10:00:00', duration_minutes: 45,
    age_range_min: 3, age_range_max: 7, activity_type: 'Sports', max_spots: 10, spots_taken: 5, image_url: IMAGES.activities[7], is_active: true
  },
  {
    id: 'pd18', host_id: 'p10', host_name: 'Chris Williams', host_avatar: IMAGES.parents[3], host_verified: true,
    title: 'Backyard Movie Night', description: 'Outdoor movie screening with popcorn and blankets. Family-friendly film TBA. Starts at sunset!',
    location: 'Oak Grove Community Yard', address: '800 Oak St, Portland', date_time: '2026-04-07T19:00:00', duration_minutes: 120,
    age_range_min: 3, age_range_max: 12, activity_type: 'Board Games', max_spots: 20, spots_taken: 12, image_url: IMAGES.activities[8], is_active: true
  },
];

export const samplePosts: CommunityPost[] = [
  {
    id: 'post1', author_id: 'p1', author_name: 'Sarah Mitchell', author_avatar: IMAGES.headshots[0], author_verified: true,
    content: 'Had the most amazing playdate at Westside Park today! The kids made instant friends and we parents got to actually have a conversation. This is what community is all about!',
    post_type: 'general', likes_count: 24, comments_count: 8, image_url: IMAGES.activities[0], created_at: '2026-03-15T14:30:00'
  },
  {
    id: 'post2', author_id: 'p2', author_name: 'Marcus Johnson', author_avatar: IMAGES.headshots[1], author_verified: true,
    content: 'Looking for recommendations: Best indoor play spaces for rainy days? My daughter is 7 and loves climbing and creative play.',
    post_type: 'question', likes_count: 12, comments_count: 15, created_at: '2026-03-15T10:15:00'
  },
  {
    id: 'post3', author_id: 'p3', author_name: 'Emily Chen', author_avatar: IMAGES.headshots[2], author_verified: true,
    content: 'Pro tip for new parents on the platform: Start with smaller playdates (2-3 families) before joining larger groups. It helps kids warm up and parents get to know each other better.',
    post_type: 'tip', likes_count: 45, comments_count: 12, created_at: '2026-03-14T16:00:00'
  },
  {
    id: 'post4', author_id: 'p6', author_name: 'Michael Park', author_avatar: IMAGES.headshots[5], author_verified: true,
    content: 'Just discovered an amazing new playground at Midtown Park - it has inclusive equipment for kids of all abilities! Highly recommend checking it out.',
    post_type: 'recommendation', likes_count: 38, comments_count: 6, image_url: IMAGES.activities[3], created_at: '2026-03-14T09:45:00'
  },
  {
    id: 'post5', author_id: 'p4', author_name: 'David Rodriguez', author_avatar: IMAGES.headshots[3], author_verified: true,
    content: 'Announcing our weekly Mini Soccer Stars program! Every Saturday at 10am at Eastside Sports Field. Ages 3-6. Free for community members!',
    post_type: 'playdate_announcement', likes_count: 56, comments_count: 20, image_url: IMAGES.activities[4], created_at: '2026-03-13T11:00:00'
  },
  {
    id: 'post6', author_id: 'p7', author_name: 'Amanda Foster', author_avatar: IMAGES.parents[0], author_verified: true,
    content: 'As a pediatric nurse, here are my top 5 safety tips for outdoor playdates: 1) Always have a first aid kit 2) Check playground equipment before play 3) Sunscreen every 2 hours 4) Keep emergency contacts handy 5) Set clear boundaries with kids beforehand.',
    post_type: 'tip', likes_count: 89, comments_count: 25, created_at: '2026-03-12T13:30:00'
  },
  {
    id: 'post7', author_id: 'p8', author_name: 'Robert Kim', author_avatar: IMAGES.parents[1], author_verified: true,
    content: 'Weekend hiking trip was a huge success! 8 families, 15 kids, and everyone had a blast on the Forest Park trail. Photos coming soon!',
    post_type: 'general', likes_count: 32, comments_count: 9, image_url: IMAGES.activities[7], created_at: '2026-03-11T18:00:00'
  },
  {
    id: 'post8', author_id: 'p9', author_name: 'Lisa Nguyen', author_avatar: IMAGES.parents[2], author_verified: false,
    content: 'Anyone interested in starting a multicultural cooking playdate group? Kids can learn about different cuisines while having fun in the kitchen!',
    post_type: 'question', likes_count: 28, comments_count: 14, created_at: '2026-03-10T15:20:00'
  },
];

export const sampleMessages: Message[] = [
  { id: 'm1', sender_id: 'p2', sender_name: 'Marcus Johnson', sender_avatar: IMAGES.headshots[1], receiver_id: 'current', content: 'Hey! Would love to join your park playdate this Saturday. Is there still room?', is_read: false, created_at: '2026-03-16T09:30:00' },
  { id: 'm2', sender_id: 'p3', sender_name: 'Emily Chen', sender_avatar: IMAGES.headshots[2], receiver_id: 'current', content: 'Thanks for the wonderful arts workshop yesterday! My kids haven\'t stopped talking about it.', is_read: true, created_at: '2026-03-15T20:15:00' },
  { id: 'm3', sender_id: 'p4', sender_name: 'David Rodriguez', sender_avatar: IMAGES.headshots[3], receiver_id: 'current', content: 'I\'m organizing a big sports day next month. Would you be interested in co-hosting?', is_read: false, created_at: '2026-03-15T14:00:00' },
  { id: 'm4', sender_id: 'p6', sender_name: 'Michael Park', sender_avatar: IMAGES.headshots[5], receiver_id: 'current', content: 'The robot workshop was amazing! Let\'s plan another one for next month.', is_read: true, created_at: '2026-03-14T16:45:00' },
  { id: 'm5', sender_id: 'p7', sender_name: 'Amanda Foster', sender_avatar: IMAGES.parents[0], receiver_id: 'current', content: 'Hi there! I saw you\'re in the Westside area too. Would love to connect for a playdate sometime.', is_read: false, created_at: '2026-03-14T11:20:00' },
  { id: 'm6', sender_id: 'p8', sender_name: 'Robert Kim', sender_avatar: IMAGES.parents[1], receiver_id: 'current', content: 'Great meeting you at the hiking event! Let\'s plan another trail adventure soon.', is_read: true, created_at: '2026-03-13T19:00:00' },
];

export const sampleTransactions: CreditTransaction[] = [
  { id: 't1', amount: 50, type: 'earned', description: 'Welcome bonus - new member', created_at: '2026-01-15' },
  { id: 't2', amount: 20, type: 'earned', description: 'Profile completion bonus', created_at: '2026-01-16' },
  { id: 't3', amount: -10, type: 'spent', description: 'Hosted playdate: Morning Park Adventure', created_at: '2026-02-01' },
  { id: 't4', amount: 15, type: 'earned', description: 'Attended playdate: Science Explorers', created_at: '2026-02-10' },
  { id: 't5', amount: 25, type: 'earned', description: 'Received 5-star review from Marcus J.', created_at: '2026-02-15' },
  { id: 't6', amount: -5, type: 'spent', description: 'RSVP to Creative Arts Workshop', created_at: '2026-02-20' },
  { id: 't7', amount: 30, type: 'earned', description: 'Monthly active member bonus', created_at: '2026-03-01' },
  { id: 't8', amount: 10, type: 'earned', description: 'Community post engagement reward', created_at: '2026-03-10' },
  { id: 't9', amount: -5, type: 'spent', description: 'RSVP to Mini Soccer Stars', created_at: '2026-03-12' },
  { id: 't10', amount: 20, type: 'earned', description: 'Referral bonus - invited Amanda F.', created_at: '2026-03-14' },
];
