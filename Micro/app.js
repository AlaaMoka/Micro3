// حالة التطبيق
        let currentUser = null;
        let currentVideo = null;
        let likedVideos = JSON.parse(localStorage.getItem('likedVideos')) || [];
        let savedVideos = JSON.parse(localStorage.getItem('savedVideos')) || [];
        let watchHistory = JSON.parse(localStorage.getItem('watchHistory')) || [];
        let userVideos = JSON.parse(localStorage.getItem('userVideos')) || [];
        let userChannel = JSON.parse(localStorage.getItem('userChannel')) || null;
        let isEnglish = false;
        let sidebarCollapsed = false;

        // نصوص للغة العربية والإنجليزية
        const translations = {
            ar: {
                home: "الصفحة الرئيسية",
                trending: "الأكثر شيوعاً",
                subscriptions: "الاشتراكات",
                myChannel: "قناتي",
                studio: "استوديو المنشئ",
                history: "التاريخ",
                liked: "مقاطع أعجبتني",
                settings: "الإعدادات",
                help: "المساعدة",
                searchPlaceholder: "ابحث في Micro...",
                login: "تسجيل الدخول",
                signup: "إنشاء حساب",
                upload: "رفع فيديو",
                views: "مشاهدة",
                subscribers: "مشترك",
                videos: "فيديوهات",
                watchTime: "دقائق المشاهدة",
                suggestedVideos: "الفيديوهات المقترحة",
                noVideos: "لا توجد فيديوهات حتى الآن",
                beFirst: "كن أول من يرفع فيديو على المنصة!",
                manageVideos: "إدارة الفيديوهات",
                channelCustomize: "تخصيص القناة",
                aboutChannel: "حول القناة",
                joinDate: "تاريخ الانضمام",
                country: "البلد",
                editDescription: "تعديل الوصف",
                editDetails: "تعديل التفاصيل",
                videoManagement: "إدارة الفيديوهات",
                noVideosManage: "لا توجد فيديوهات لإدارتها بعد",
                analytics: "التحليلات",
                content: "المحتوى",
                comments: "التعليقات",
                noAnalytics: "لا توجد بيانات تحليلية بعد",
                goToManage: "الانتقال إلى إدارة الفيديوهات",
                noComments: "لا توجد تعليقات لإدارتها بعد",
                noSubscriptions: "لست مشتركاً في أي قنوات بعد",
                emptyHistory: "سجل المشاهدة فارغ",
                noLikedVideos: "لم تعجب بأي فيديو بعد",
                settingsTitle: "الإعدادات",
                generalSettings: "الإعدادات العامة",
                darkMode: "الوضع الليلي",
                autoplay: "التشغيل التلقائي",
                autoQuality: "جودة تلقائية",
                privacySettings: "إعدادات الخصوصية",
                saveHistory: "حفظ سجل المشاهدة",
                safeSearch: "البحث الآمن",
                helpTitle: "مركز المساعدة",
                howToUse: "كيفية استخدام Micro",
                faq: "الأسئلة الشائعة",
                welcomeMicro: "مرحباً بك في Micro",
                arabicPlatform: "منصة الفيديو العربية الرائدة",
                exploreNow: "استكشف الآن"
            },
            en: {
                home: "Home",
                trending: "Trending",
                subscriptions: "Subscriptions",
                myChannel: "My Channel",
                studio: "Creator Studio",
                history: "History",
                liked: "Liked Videos",
                settings: "Settings",
                help: "Help",
                searchPlaceholder: "Search in Micro...",
                login: "Sign In",
                signup: "Sign Up",
                upload: "Upload Video",
                views: "views",
                subscribers: "subscribers",
                videos: "videos",
                watchTime: "watch time (min)",
                suggestedVideos: "Suggested Videos",
                noVideos: "No videos yet",
                beFirst: "Be the first to upload a video on the platform!",
                manageVideos: "Manage Videos",
                channelCustomize: "Customize Channel",
                aboutChannel: "About Channel",
                joinDate: "Join Date",
                country: "Country",
                editDescription: "Edit Description",
                editDetails: "Edit Details",
                videoManagement: "Video Management",
                noVideosManage: "No videos to manage yet",
                analytics: "Analytics",
                content: "Content",
                comments: "Comments",
                noAnalytics: "No analytics data yet",
                goToManage: "Go to Video Management",
                noComments: "No comments to manage yet",
                noSubscriptions: "Not subscribed to any channels yet",
                emptyHistory: "Watch history is empty",
                noLikedVideos: "Haven't liked any videos yet",
                settingsTitle: "Settings",
                generalSettings: "General Settings",
                darkMode: "Dark Mode",
                autoplay: "Autoplay",
                autoQuality: "Auto Quality",
                privacySettings: "Privacy Settings",
                saveHistory: "Save Watch History",
                safeSearch: "Safe Search",
                helpTitle: "Help Center",
                howToUse: "How to use Micro",
                faq: "Frequently Asked Questions",
                welcomeMicro: "Welcome to Micro",
                arabicPlatform: "The leading Arabic video platform",
                exploreNow: "Explore Now"
            }
        };

        // تهيئة التطبيق
        document.addEventListener('DOMContentLoaded', function() {
            initEventListeners();
            checkLoginStatus();
            loadUserVideos();
            updateChannelInfo();
            updateUIForLanguage();
            checkSidebarState();
        });

        // تحميل الفيديوهات التي رفعها المستخدم
        function loadUserVideos() {
            const savedVideos = JSON.parse(localStorage.getItem('userVideos')) || [];
            userVideos = savedVideos;
        }

        // تحديث معلومات القناة
        function updateChannelInfo() {
            if (!userChannel) return;
            
            document.getElementById('channel-name').textContent = userChannel.name;
            document.getElementById('channel-handle').textContent = `@${userChannel.handle}`;
            document.getElementById('channel-subs').textContent = `${userChannel.subscribers} ${isEnglish ? translations.en.subscribers : translations.ar.subscribers}`;
            document.getElementById('channel-videos').textContent = `${userVideos.length} ${isEnglish ? translations.en.videos : translations.ar.videos}`;
            
            // حساب إجمالي المشاهدات
            const totalViews = userVideos.reduce((total, video) => total + parseInt(video.views), 0);
            document.getElementById('channel-views').textContent = `${totalViews} ${isEnglish ? translations.en.views : translations.ar.views}`;
            
            // تحديث إحصائيات استوديو المنشئ
            document.getElementById('total-views').textContent = totalViews;
            document.getElementById('subscribers-count').textContent = userChannel.subscribers;
            document.getElementById('videos-count').textContent = userVideos.length;
            
            // حساب وقت المشاهدة (افتراضي: 5 دقائق لكل مشاهدة)
            const watchTime = totalViews * 5;
            document.getElementById('watch-time').textContent = watchTime;
            
            // تحديث صورة القناة إذا كانت موجودة
            if (userChannel.avatar) {
                document.getElementById('channel-avatar').innerHTML = `<img src="${userChannel.avatar}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;"><input type="file" id="avatar-upload" accept="image/*">`;
            }
            
            // تحديث غلاف القناة إذا كان موجوداً
            if (userChannel.banner) {
                document.getElementById('channel-banner').innerHTML = `<img src="${userChannel.banner}" style="width: 100%; height: 100%; object-fit: cover;"><input type="file" id="banner-upload" accept="image/*">`;
            }
        }

        // تحديث واجهة المستخدم للغة المحددة
        function updateUIForLanguage() {
            const t = isEnglish ? translations.en : translations.ar;
            
            // تحديث عناصر القائمة
            document.querySelectorAll('.sidebar-item').forEach((item, index) => {
                const items = ['home', 'trending', 'subscriptions', 'myChannel', 'studio', 'history', 'liked', 'settings', 'help'];
                if (index < items.length) {
                    item.querySelector('span').textContent = t[items[index]];
                }
            });
            
            // تحديث عناصر أخرى
            document.getElementById('search-input').placeholder = t.searchPlaceholder;
            document.getElementById('signin-btn').innerHTML = `<i class="fas fa-user"></i> ${t.login}`;
            document.getElementById('upload-btn').innerHTML = `<i class="fas fa-upload"></i> ${t.upload}`;
            document.getElementById('manage-videos').innerHTML = `<i class="fas fa-film"></i> ${t.manageVideos}`;
            document.getElementById('customize-channel').innerHTML = `<i class="fas fa-paint-brush"></i> ${t.channelCustomize}`;
            
            // تحديث عناوين الصفحات
            document.querySelectorAll('h2').forEach((heading, index) => {
                const headings = ['my-channel-page', 'manage-videos-page', 'creator-studio-page', 'settings-page', 'help-page'];
                const texts = ['myChannel', 'videoManagement', 'studio', 'settingsTitle', 'helpTitle'];
                
                const pageId = heading.closest('.page')?.id;
                const headingIndex = headings.indexOf(pageId);
                
                if (headingIndex !== -1) {
                    heading.textContent = t[texts[headingIndex]];
                }
            });
            
            // تحديث اتجاه الصفحة
            document.dir = isEnglish ? 'ltr' : 'rtl';
            document.lang = isEnglish ? 'en' : 'ar';
        }

        // التحقق من حالة الشريط الجانبي
        function checkSidebarState() {
            const savedState = localStorage.getItem('sidebarCollapsed');
            if (savedState === 'true') {
                toggleSidebar();
            }
        }

        // تبديل حالة الشريط الجانبي
        function toggleSidebar() {
            const sidebar = document.getElementById('sidebar');
            sidebar.classList.toggle('collapsed');
            sidebarCollapsed = !sidebarCollapsed;
            localStorage.setItem('sidebarCollapsed', sidebarCollapsed);
        }

        // تهيئة مستمعي الأحداث
        function initEventListeners() {
            // إغلاق مشغل الفيديو
            document.getElementById('close-player').addEventListener('click', closeVideoPlayer);
            
            // فتح نافذة تسجيل الدخول
            document.getElementById('signin-btn').addEventListener('click', openAuthModal);
            
            // إغلاق نافذة تسجيل الدخول
            document.getElementById('close-auth-modal').addEventListener('click', closeAuthModal);
            
            // التبديل بين تبويبات تسجيل الدخول وإنشاء حساب
            document.querySelectorAll('.auth-tab').forEach(tab => {
                tab.addEventListener('click', () => switchAuthTab(tab.dataset.tab));
            });
            
            // تسجيل الدخول
            document.getElementById('login-btn').addEventListener('click', login);
            
            // إنشاء حساب
            document.getElementById('register-btn').addEventListener('click', register);
            
            // تسجيل الدخول باستخدام Google
            document.getElementById('google-login').addEventListener('click', () => socialLogin('google'));
            
            // تسجيل الدخول باستخدام Facebook
            document.getElementById('facebook-login').addEventListener('click', () => socialLogin('facebook'));
            
            // تصفية الفيديوهات حسب الفئة
            document.querySelectorAll('.category-btn').forEach(btn => {
                btn.addEventListener('click', () => filterVideos(btn.dataset.category));
            });
            
            // الإعجاب بالفيديو
            document.getElementById('like-btn').addEventListener('click', toggleLike);
            
            // حفظ الفيديو
            document.getElementById('save-btn').addEventListener('click', toggleSave);
            
            // مشاركة الفيديو
            document.getElementById('share-btn').addEventListener('click', shareVideo);
            
            // رفع فيديو
            document.getElementById('upload-btn').addEventListener('click', () => showPage('upload'));
            document.getElementById('submit-upload').addEventListener('click', uploadVideo);
            document.getElementById('first-upload-btn').addEventListener('click', () => showPage('upload'));
            
            // معاينة صورة المصغرة
            document.getElementById('video-thumbnail').addEventListener('change', handleThumbnailPreview);
            
            // التنقل بين الصفحات
            document.querySelectorAll('.sidebar-item').forEach(item => {
                item.addEventListener('click', () => showPage(item.dataset.page));
            });
            
            // الانتقال إلى الصفحة الرئيسية عند النقر على الشعار
            document.getElementById('logo').addEventListener('click', () => showPage('home'));
            
            // تبديل الوضع الليلي/النهاري
            document.getElementById('theme-toggle').addEventListener('click', toggleTheme);
            
            // تبديل اللغة
            document.getElementById('language-toggle').addEventListener('click', toggleLanguage);
            
            // إظهار/إخفاء الشريط الجانبي
            document.getElementById('menu-toggle').addEventListener('click', toggleSidebar);
            
            // تبويبات الصفحات
            document.querySelectorAll('.tab').forEach(tab => {
                tab.addEventListener('click', () => switchTab(tab));
            });
            
            // إدارة القناة
            document.getElementById('customize-channel').addEventListener('click', customizeChannel);
            document.getElementById('manage-videos').addEventListener('click', () => showPage('manage-videos'));
            document.getElementById('go-to-manage-videos').addEventListener('click', () => showPage('manage-videos'));
            document.getElementById('edit-channel-description').addEventListener('click', editChannelDescription);
            document.getElementById('edit-channel-details').addEventListener('click', editChannelDetails);
            
            // تحميل الصور للقناة
            document.getElementById('avatar-upload').addEventListener('change', handleAvatarUpload);
            document.getElementById('banner-upload').addEventListener('change', handleBannerUpload);
            
            // البحث مع التصحيح التلقائي
            document.getElementById('search-btn').addEventListener('click', searchVideos);
            document.getElementById('search-input').addEventListener('keypress', (e) => {
                if (e.key === 'Enter') searchVideos();
            });
            document.getElementById('search-input').addEventListener('input', suggestSearch);
        }

        // إغلاق مشغل الفيديو
        function closeVideoPlayer() {
            document.getElementById('video-player').style.display = 'none';
            if (document.getElementById('main-video')) {
                document.getElementById('main-video').pause();
            }
            currentVideo = null;
        }

        // فتح نافذة تسجيل الدخول
        function openAuthModal() {
            if (currentUser) {
                if (confirm(isEnglish ? 'Do you want to sign out?' : 'هل تريد تسجيل الخروج؟')) {
                    logout();
                }
                return;
            }
            document.getElementById('auth-modal').style.display = 'flex';
        }

        // إغلاق نافذة تسجيل الدخول
        function closeAuthModal() {
            document.getElementById('auth-modal').style.display = 'none';
        }

        // التبديل بين تبويبات تسجيل الدخول وإنشاء حساب
        function switchAuthTab(tab) {
            document.querySelectorAll('.auth-tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.auth-form').forEach(f => f.classList.remove('active'));
            
            document.querySelector(`.auth-tab[data-tab="${tab}"]`).classList.add('active');
            document.getElementById(`${tab}-form`).classList.add('active');
        }

        // التحقق من حالة تسجيل الدخول
        function checkLoginStatus() {
            const savedUser = localStorage.getItem('currentUser');
            const savedTheme = localStorage.getItem('theme');
            const savedChannel = localStorage.getItem('userChannel');
            const savedLanguage = localStorage.getItem('language');
            
            if (savedUser) {
                currentUser = JSON.parse(savedUser);
                updateUIAfterLogin();
            }
            
            if (savedChannel) {
                userChannel = JSON.parse(savedChannel);
            }
            
            if (savedTheme === 'light') {
                document.body.classList.add('light-mode');
                document.getElementById('theme-toggle').innerHTML = '<i class="fas fa-sun"></i>';
            }
            
            if (savedLanguage === 'en') {
                isEnglish = true;
                document.getElementById('language-toggle').innerHTML = '<i class="fas fa-language"></i>';
            }
        }

        // تسجيل الدخول
        function login() {
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            
            if (!email || !password) {
                showNotification(isEnglish ? 'Please fill all fields' : 'يرجى ملء جميع الحقول', 'error');
                return;
            }
            
            // محاكاة عملية تسجيل الدخول
            currentUser = {
                email: email,
                name: email.split('@')[0]
            };
            
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            closeAuthModal();
            showNotification(isEnglish ? 'Signed in successfully' : 'تم تسجيل الدخول بنجاح', 'success');
            updateUIAfterLogin();
        }

        // إنشاء حساب
        function register() {
            const name = document.getElementById('name').value;
            const email = document.getElementById('new-email').value;
            const password = document.getElementById('new-password').value;
            const confirmPassword = document.getElementById('confirm-password').value;
            const channelName = document.getElementById('channel-name-input').value || name;
            
            if (!name || !email || !password || !confirmPassword) {
                showNotification(isEnglish ? 'Please fill all fields' : 'يرجى ملء جميع الحقول', 'error');
                return;
            }
            
            if (password !== confirmPassword) {
                showNotification(isEnglish ? 'Passwords do not match' : 'كلمات المرور غير متطابقة', 'error');
                return;
            }
            
            // محاكاة عملية إنشاء حساب
            currentUser = {
                email: email,
                name: name
            };
            
            // إنشاء قناة للمستخدم
            userChannel = {
                name: channelName,
                handle: generateHandle(channelName),
                subscribers: 0,
                joinDate: new Date().toLocaleDateString(isEnglish ? 'en-US' : 'ar-AR'),
                description: isEnglish ? "No channel description yet." : "لم يتم إضافة وصف للقناة بعد.",
                country: isEnglish ? "Not specified" : "غير محدد",
                avatar: null,
                banner: null
            };
            
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            localStorage.setItem('userChannel', JSON.stringify(userChannel));
            closeAuthModal();
            showNotification(isEnglish ? 'Account and channel created successfully' : 'تم إنشاء الحساب والقناة بنجاح', 'success');
            updateUIAfterLogin();
            updateChannelInfo();
        }

        // توليد معرف للقناة
        function generateHandle(name) {
            return name.replace(/\s+/g, '').toLowerCase() + Math.floor(Math.random() * 1000);
        }

        // تسجيل الدخول عبر وسائل التواصل الاجتماعي
        function socialLogin(provider) {
            // محاكاة تسجيل الدخول الاجتماعي
            currentUser = {
                email: `${provider}@example.com`,
                name: `${isEnglish ? 'User' : 'مستخدم'} ${provider}`
            };
            
            // إنشاء قناة تلقائية
            userChannel = {
                name: isEnglish ? `${provider} Channel` : `قناة ${provider}`,
                handle: `${provider}${Math.floor(Math.random() * 1000)}`,
                subscribers: 0,
                joinDate: new Date().toLocaleDateString(isEnglish ? 'en-US' : 'ar-AR'),
                description: isEnglish ? `My ${provider} channel` : `قناة ${provider} الخاصة بي`,
                country: isEnglish ? "Not specified" : "غير محدد",
                avatar: null,
                banner: null
            };
            
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            localStorage.setItem('userChannel', JSON.stringify(userChannel));
            closeAuthModal();
            showNotification(isEnglish ? `Signed in with ${provider} successfully` : `تم التسجيل باستخدام ${provider} بنجاح`, 'success');
            updateUIAfterLogin();
            updateChannelInfo();
        }

        // تسجيل الخروج
        function logout() {
            currentUser = null;
            userChannel = null;
            localStorage.removeItem('currentUser');
            localStorage.removeItem('userChannel');
            document.getElementById('signin-btn').innerHTML = `<i class="fas fa-user"></i> ${isEnglish ? translations.en.login : translations.ar.login}`;
            showNotification(isEnglish ? 'Signed out successfully' : 'تم تسجيل الخروج بنجاح', 'success');
        }

        // تحديث واجهة المستخدم بعد تسجيل الدخول
        function updateUIAfterLogin() {
            document.getElementById('signin-btn').innerHTML = `<i class="fas fa-user"></i> ${currentUser.name}`;
        }

        // تبديل الوضع الليلي/النهاري
        function toggleTheme() {
            const body = document.body;
            const themeToggle = document.getElementById('theme-toggle');
            
            body.classList.toggle('light-mode');
            
            if (body.classList.contains('light-mode')) {
                themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('theme', 'light');
            } else {
                themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.setItem('theme', 'dark');
            }
        }

        // تبديل اللغة
        function toggleLanguage() {
            isEnglish = !isEnglish;
            localStorage.setItem('language', isEnglish ? 'en' : 'ar');
            updateUIForLanguage();
            showNotification(isEnglish ? 'Language changed to English' : 'تم تغيير اللغة إلى العربية', 'success');
        }

        // عرض صفحة معينة
        function showPage(pageId) {
            document.querySelectorAll('.page').forEach(page => page.classList.remove('active'));
            document.getElementById(`${pageId}-page`).classList.add('active');
            
            // تحديث العنصر النشط في الشريط الجانبي
            document.querySelectorAll('.sidebar-item').forEach(item => {
                item.classList.remove('active');
                if (item.dataset.page === pageId) {
                    item.classList.add('active');
                }
            });
            
            // إذا كانت صفحة القناة، قم بتحميل فيديوهات القناة
            if (pageId === 'my-channel') {
                renderChannelVideos();
            }
            
            // إذا كانت صفحة إدارة الفيديوهات، قم بتحميلها
            if (pageId === 'manage-videos') {
                renderManageVideos();
            }
        }

        // عرض فيديوهات القناة
        function renderChannelVideos() {
            const channelGrid = document.getElementById('channel-video-grid');
            channelGrid.innerHTML = '';
            
            if (userVideos.length === 0) {
                channelGrid.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-video" style="font-size: 3rem; margin-bottom: 1rem; color: #aaa;"></i>
                        <h3>${isEnglish ? translations.en.noVideos : translations.ar.noVideos}</h3>
                        <p>${isEnglish ? translations.en.beFirst : translations.ar.beFirst}</p>
                    </div>
                `;
                return;
            }
            
            userVideos.forEach(video => {
                const videoCard = document.createElement('div');
                videoCard.className = 'video-card';
                videoCard.setAttribute('data-video-id', video.id);
                
                videoCard.innerHTML = `
                    <div class="thumbnail">
                        <img src="${video.thumbnail}" alt="${video.title}">
                        <div class="video-duration">${video.duration}</div>
                    </div>
                    <div class="video-info">
                        <div class="channel-icon">${video.channel.charAt(0)}</div>
                        <div class="video-details">
                            <h3>${video.title}</h3>
                            <div class="video-meta">
                                <span>${video.channel}</span>
                                <span>• ${video.views} ${isEnglish ? translations.en.views : translations.ar.views} • ${video.date}</span>
                            </div>
                        </div>
                    </div>
                `;
                
                videoCard.addEventListener('click', () => playVideo(video));
                channelGrid.appendChild(videoCard);
            });
        }

        // عرض إدارة الفيديوهات
        function renderManageVideos() {
            const videoList = document.getElementById('video-list');
            videoList.innerHTML = '';
            
            if (userVideos.length === 0) {
                videoList.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-video" style="font-size: 3rem; margin-bottom: 1rem; color: #aaa;"></i>
                        <h3>${isEnglish ? translations.en.noVideosManage : translations.ar.noVideosManage}</h3>
                    </div>
                `;
                return;
            }
            
            userVideos.forEach(video => {
                const videoItem = document.createElement('div');
                videoItem.className = 'video-item';
                
                videoItem.innerHTML = `
                    <div class="video-item-thumbnail">
                        <img src="${video.thumbnail}" alt="${video.title}">
                    </div>
                    <div class="video-item-info">
                        <h3>${video.title}</h3>
                        <div class="video-item-meta">
                            <span>${video.views} ${isEnglish ? translations.en.views : translations.ar.views} • ${video.date}</span>
                        </div>
                    </div>
                    <div class="video-item-actions">
                        <button class="btn btn-secondary btn-sm edit-video" data-id="${video.id}">
                            <i class="fas fa-edit"></i> ${isEnglish ? 'Edit' : 'تعديل'}
                        </button>
                        <button class="btn btn-danger btn-sm delete-video" data-id="${video.id}">
                            <i class="fas fa-trash"></i> ${isEnglish ? 'Delete' : 'حذف'}
                        </button>
                    </div>
                `;
                
                videoItem.querySelector('.edit-video').addEventListener('click', (e) => {
                    e.stopPropagation();
                    editVideo(video.id);
                });
                
                videoItem.querySelector('.delete-video').addEventListener('click', (e) => {
                    e.stopPropagation();
                    deleteVideo(video.id);
                });
                
                videoList.appendChild(videoItem);
            });
        }

        // التبديل بين التبويبات
        function switchTab(tab) {
            const tabContainer = tab.closest('.tab-container');
            tabContainer.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            tabContainer.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            
            tab.classList.add('active');
            document.getElementById(`${tab.dataset.tab}-tab`).classList.add('active');
        }

        // تخصيص القناة
        function customizeChannel() {
            // في تطبيق حقيقي، هنا سيتم فتح نافذة تخصيص القناة
            showNotification(isEnglish ? 'Channel customization opened' : 'تم فتح تخصيص القناة', 'info');
        }

        // تعديل وصف القناة
        function editChannelDescription() {
            const newDescription = prompt(isEnglish ? 'Enter new channel description:' : 'أدخل الوصف الجديد للقناة:', userChannel.description);
            if (newDescription !== null) {
                userChannel.description = newDescription;
                localStorage.setItem('userChannel', JSON.stringify(userChannel));
                document.getElementById('channel-description').textContent = newDescription;
                showNotification(isEnglish ? 'Channel description updated' : 'تم تحديث وصف القناة', 'success');
            }
        }

        // تعديل تفاصيل القناة
        function editChannelDetails() {
            const newCountry = prompt(isEnglish ? 'Enter country:' : 'أدخل البلد:', userChannel.country);
            if (newCountry !== null) {
                userChannel.country = newCountry;
                localStorage.setItem('userChannel', JSON.stringify(userChannel));
                document.getElementById('channel-country').textContent = newCountry;
                showNotification(isEnglish ? 'Channel details updated' : 'تم تحديث تفاصيل القناة', 'success');
            }
        }

        // تحميل صورة الملف الشخصي
        function handleAvatarUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = function(e) {
                userChannel.avatar = e.target.result;
                localStorage.setItem('userChannel', JSON.stringify(userChannel));
                document.getElementById('channel-avatar').innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; border-radius: 50%; object-fit: cover;"><input type="file" id="avatar-upload" accept="image/*">`;
                document.getElementById('avatar-upload').addEventListener('change', handleAvatarUpload);
                showNotification(isEnglish ? 'Profile picture updated' : 'تم تحديث صورة الملف الشخصي', 'success');
            };
            reader.readAsDataURL(file);
        }

        // تحميل صورة الغلاف
        function handleBannerUpload(event) {
            const file = event.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = function(e) {
                userChannel.banner = e.target.result;
                localStorage.setItem('userChannel', JSON.stringify(userChannel));
                document.getElementById('channel-banner').innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover;"><input type="file" id="banner-upload" accept="image/*">`;
                document.getElementById('banner-upload').addEventListener('change', handleBannerUpload);
                showNotification(isEnglish ? 'Banner updated' : 'تم تحديث صورة الغلاف', 'success');
            };
            reader.readAsDataURL(file);
        }

        // اقتراحات البحث
        function suggestSearch() {
            // في تطبيق حقيقي، هنا سيتم جلب الاقتراحات من الخادم
            // هذه مجرد محاكاة بسيطة
            const query = document.getElementById('search-input').value.toLowerCase();
            if (query.length < 2) return;
            
            // محاكاة الاقتراحات
            const suggestions = ['برمجة', 'ألعاب', 'موسيقى', 'تعليم', 'رياضة'];
            const filtered = suggestions.filter(s => s.includes(query));
            
            // في تطبيق حقيقي، هنا سيتم عرض الاقتراحات في قائمة منسدلة
        }

        // بحث الفيديوهات
        function searchVideos() {
            const query = document.getElementById('search-input').value.toLowerCase();
            if (!query) return;
            
            // دمج فيديوهات النظام مع فيديوهات المستخدم
            const allVideos = [...userVideos];
            
            // محاكاة البحث مع التصحيح التلقائي
            const correctedQuery = correctSpelling(query);
            const filteredVideos = allVideos.filter(video => 
                video.title.toLowerCase().includes(correctedQuery) || 
                video.channel.toLowerCase().includes(correctedQuery) ||
                video.category.toLowerCase().includes(correctedQuery) ||
                (video.tags && video.tags.some(tag => tag.toLowerCase().includes(correctedQuery)))
            );
            
            const videoGrid = document.getElementById('video-grid');
            videoGrid.innerHTML = '';
            
            if (filteredVideos.length === 0) {
                videoGrid.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem; color: #aaa;"></i>
                        <h3>${isEnglish ? 'No results found' : 'لم يتم العثور على نتائج'}</h3>
                        <p>${isEnglish ? 'Try different keywords' : 'جرب كلمات مفتاحية مختلفة'}</p>
                    </div>
                `;
                return;
            }
            
            filteredVideos.forEach(video => {
                const videoCard = document.createElement('div');
                videoCard.className = 'video-card';
                videoCard.setAttribute('data-video-id', video.id);
                
                videoCard.innerHTML = `
                    <div class="thumbnail">
                        <img src="${video.thumbnail}" alt="${video.title}">
                        <div class="video-duration">${video.duration}</div>
                    </div>
                    <div class="video-info">
                        <div class="channel-icon">${video.channel.charAt(0)}</div>
                        <div class
						                        <div class="video-details">
                            <h3>${video.title}</h3>
                            <div class="video-meta">
                                <span>${video.channel}</span>
                                <span>• ${video.views} ${isEnglish ? translations.en.views : translations.ar.views} • ${video.date}</span>
                            </div>
                        </div>
                    </div>
                `;
                
                videoCard.addEventListener('click', () => playVideo(video));
                videoGrid.appendChild(videoCard);
            });
        }

        // تصحيح الأخطاء الإملائية في البحث (محاكاة بسيطة)
        function correctSpelling(query) {
            const corrections = {
                'برمجه': 'برمجة',
                'برمجة': 'برمجة',
                'العاب': 'ألعاب',
                'ألعاب': 'ألعاب',
                'موسيقي': 'موسيقى',
                'موسيقى': 'موسيقى',
                'تعليم': 'تعليم',
                'رياضه': 'رياضة',
                'رياضة': 'رياضة'
            };
            
            return corrections[query] || query;
        }

        // معاينة صورة المصغرة
        function handleThumbnailPreview(event) {
            const file = event.target.files[0];
            if (!file) return;
            
            const reader = new FileReader();
            reader.onload = function(e) {
                document.getElementById('upload-preview').innerHTML = `<img src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover;">`;
            };
            reader.readAsDataURL(file);
        }

        // رفع فيديو
        function uploadVideo() {
            if (!currentUser) {
                showNotification(isEnglish ? 'Please sign in to upload videos' : 'يرجى تسجيل الدخول لرفع الفيديوهات', 'error');
                return;
            }
            
            const title = document.getElementById('video-title').value;
            const description = document.getElementById('video-description').value;
            const category = document.getElementById('video-category').value;
            const thumbnailFile = document.getElementById('video-thumbnail').files[0];
            const videoFile = document.getElementById('video-file').files[0];
            const tags = document.getElementById('video-tags').value;
            const visibility = document.getElementById('video-visibility').value;
            
            if (!title || !description || !category || !thumbnailFile || !videoFile) {
                showNotification(isEnglish ? 'Please fill all fields' : 'يرجى ملء جميع الحقول', 'error');
                return;
            }
            
            // محاكاة الرفع
            showNotification(isEnglish ? 'Uploading video...' : 'جاري رفع الفيديو...');
            
            // إنشاء كائن الفيديو الجديد
            const newVideo = {
                id: Date.now(), // استخدام الطابع الزمني كمعرف فريد
                title: title,
                channel: userChannel.name,
                views: "0",
                date: isEnglish ? "Now" : "الآن",
                duration: "0:00",
                category: category,
                thumbnail: URL.createObjectURL(thumbnailFile),
                videoSrc: URL.createObjectURL(videoFile),
                likes: 0,
                dislikes: 0,
                comments: [],
                tags: tags.split(',').map(tag => tag.trim()),
                visibility: visibility
            };
            
            // إضافة الفيديو إلى قائمة فيديوهات المستخدم
            userVideos.unshift(newVideo); // إضافة في البداية لعرضها أولاً
            localStorage.setItem('userVideos', JSON.stringify(userVideos));
            
            setTimeout(() => {
                showNotification(isEnglish ? 'Video uploaded successfully' : 'تم رفع الفيديو بنجاح', 'success');
                
                // مسح الحقول
                document.getElementById('video-title').value = '';
                document.getElementById('video-description').value = '';
                document.getElementById('video-thumbnail').value = '';
                document.getElementById('video-file').value = '';
                document.getElementById('video-tags').value = '';
                document.getElementById('upload-preview').innerHTML = '<i class="fas fa-cloud-upload-alt" style="font-size: 3rem;"></i><p>' + (isEnglish ? 'Click to upload video or drag and drop file here' : 'انقر لتحميل فيديو أو اسحب وأفلت الملف هنا') + '</p>';
                
                // العودة إلى الصفحة الرئيسية وعرض الفيديو الجديد
                showPage('home');
                renderVideos();
                updateChannelInfo();
            }, 2000);
        }

        // تشغيل الفيديو
        function playVideo(video) {
            currentVideo = video;
			
            // حفظ في سجل المشاهدة
            if (!watchHistory.some(v => v.id === video.id)) {
                watchHistory.unshift(video);
                localStorage.setItem('watchHistory', JSON.stringify(watchHistory));
            }
            
            // تحديث واجهة المشغل
            document.getElementById('video-player').style.display = 'flex';
            document.getElementById('main-video').src = video.videoSrc;
            document.getElementById('player-title').textContent = video.title;
            document.getElementById('player-views').textContent = `${video.views} ${isEnglish ? translations.en.views : translations.ar.views}`;
            document.getElementById('player-date').textContent = video.date;
            document.getElementById('like-count').textContent = formatNumber(video.likes);
            document.getElementById('comments-count').textContent = video.comments.length;
            
            // تحديث حالة الإعجاب
            const isLiked = likedVideos.includes(video.id);
            document.getElementById('like-btn').classList.toggle('active', isLiked);
            
            // تحديث حالة الحفظ
            const isSaved = savedVideos.some(v => v.id === video.id);
            document.getElementById('save-btn').classList.toggle('active', isSaved);
            document.getElementById('save-btn').querySelector('span').textContent = isSaved ? (isEnglish ? 'Saved' : 'تم الحفظ') : (isEnglish ? 'Save' : 'حفظ');
            
            // عرض التعليقات
            renderComments(video.comments);
        }

        // عرض التعليقات
        function renderComments(comments) {
            const commentsContainer = document.getElementById('comments-container');
            commentsContainer.innerHTML = '';
            
            if (comments.length === 0) {
                commentsContainer.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-comments" style="font-size: 2rem; margin-bottom: 1rem; color: #aaa;"></i>
                        <p>${isEnglish ? 'No comments yet. Be the first to comment!' : 'لا توجد تعليقات بعد. كن أول من يعلق!'}</p>
                    </div>
                `;
                return;
            }
            
            comments.forEach(comment => {
                const commentElement = document.createElement('div');
                commentElement.className = 'comment';
                commentElement.innerHTML = `
                    <div class="comment-avatar">
                        <div class="channel-icon">${comment.avatar}</div>
                    </div>
                    <div class="comment-content">
                        <h4>${comment.name} <span>• ${comment.time}</span></h4>
                        <p>${comment.text}</p>
                    </div>
                `;
                commentsContainer.appendChild(commentElement);
            });
        }

        // الإعجاب بالفيديو
        function toggleLike() {
            if (!currentUser) {
                showNotification(isEnglish ? 'Please sign in to like videos' : 'يرجى تسجيل الدخول للإعجاب بالفيديوهات', 'error');
                return;
            }
            
            if (!currentVideo) return;
            
            const index = likedVideos.indexOf(currentVideo.id);
            const likeBtn = document.getElementById('like-btn');
            
            if (index === -1) {
                // إضافة الإعجاب
                likedVideos.push(currentVideo.id);
                likeBtn.classList.add('active');
                currentVideo.likes++;
                showNotification(isEnglish ? 'Liked video' : 'تم الإعجاب بالفيديو');
            } else {
                // إزالة الإعجاب
                likedVideos.splice(index, 1);
                likeBtn.classList.remove('active');
                currentVideo.likes--;
                showNotification(isEnglish ? 'Removed like from video' : 'تم إزالة الإعجاب بالفيديو');
            }
            
            document.getElementById('like-count').textContent = formatNumber(currentVideo.likes);
            localStorage.setItem('likedVideos', JSON.stringify(likedVideos));
            
            // تحديث الفيديو في القائمة
            const videoIndex = userVideos.findIndex(v => v.id === currentVideo.id);
            if (videoIndex !== -1) {
                userVideos[videoIndex].likes = currentVideo.likes;
                localStorage.setItem('userVideos', JSON.stringify(userVideos));
            }
        }

        // حفظ الفيديو
        function toggleSave() {
            if (!currentUser) {
                showNotification(isEnglish ? 'Please sign in to save videos' : 'يرجى تسجيل الدخول لحفظ الفيديوهات', 'error');
                return;
            }
            
            if (!currentVideo) return;
            
            const index = savedVideos.findIndex(v => v.id === currentVideo.id);
            const saveBtn = document.getElementById('save-btn');
            
            if (index === -1) {
                // حفظ الفيديو
                savedVideos.push(currentVideo);
                saveBtn.classList.add('active');
                saveBtn.querySelector('span').textContent = isEnglish ? 'Saved' : 'تم الحفظ';
                showNotification(isEnglish ? 'Video saved to watch later' : 'تم حفظ الفيديو في قائمة المشاهدة لاحقاً');
            } else {
                // إزالة الحفظ
                savedVideos.splice(index, 1);
                saveBtn.classList.remove('active');
                saveBtn.querySelector('span').textContent = isEnglish ? 'Save' : 'حفظ';
                showNotification(isEnglish ? 'Video removed from watch later' : 'تم إزالة الفيديو من قائمة المشاهدة لاحقاً');
            }
            
            localStorage.setItem('savedVideos', JSON.stringify(savedVideos));
        }

        // مشاركة الفيديو
        function shareVideo() {
            if (!currentVideo) return;
            
            // محاكاة المشاركة
            const shareUrl = `https://micro.com/video/${currentVideo.id}`;
            navigator.clipboard.writeText(shareUrl).then(() => {
                showNotification(isEnglish ? 'Video link copied to clipboard' : 'تم نسخ رابط الفيديو إلى الحافظة');
            });
        }

        // تعديل الفيديو
        function editVideo(videoId) {
            const video = userVideos.find(v => v.id === videoId);
            if (!video) return;
            
            // في تطبيق حقيقي، هنا سيتم فتح نموذج التعديل
            showNotification(isEnglish ? 'Edit video feature coming soon' : 'ميزة تعديل الفيديو قريباً', 'info');
        }

        // حذف الفيديو
        function deleteVideo(videoId) {
            if (confirm(isEnglish ? 'Are you sure you want to delete this video?' : 'هل أنت متأكد من أنك تريد حذف هذا الفيديو؟')) {
                const index = userVideos.findIndex(v => v.id === videoId);
                if (index !== -1) {
                    userVideos.splice(index, 1);
                    localStorage.setItem('userVideos', JSON.stringify(userVideos));
                    renderManageVideos();
                    renderChannelVideos();
                    updateChannelInfo();
                    showNotification(isEnglish ? 'Video deleted successfully' : 'تم حذف الفيديو بنجاح', 'success');
                    
                    // إذا كان الفيديو المحذوف هو المعروض حالياً، أغلق المشغل
                    if (currentVideo && currentVideo.id === videoId) {
                        closeVideoPlayer();
                    }
                }
            }
        }

        // عرض الفيديوهات
        function renderVideos(filterCategory = 'all') {
            const videoGrid = document.getElementById('video-grid');
            videoGrid.innerHTML = '';
            
            const filteredVideos = filterCategory === 'all' 
                ? userVideos 
                : userVideos.filter(video => video.category === filterCategory);
            
            if (filteredVideos.length === 0) {
                videoGrid.innerHTML = `
                    <div class="empty-state">
                        <i class="fas fa-video" style="font-size: 3rem; margin-bottom: 1rem; color: #aaa;"></i>
                        <h3>${isEnglish ? translations.en.noVideos : translations.ar.noVideos}</h3>
                        <p>${isEnglish ? translations.en.beFirst : translations.ar.beFirst}</p>
                        <button class="btn btn-primary" id="first-upload-btn">${isEnglish ? translations.en.upload : translations.ar.upload}</button>
                    </div>
                `;
                document.getElementById('first-upload-btn').addEventListener('click', () => showPage('upload'));
                return;
            }
            
            filteredVideos.forEach(video => {
                const videoCard = document.createElement('div');
                videoCard.className = 'video-card';
                videoCard.setAttribute('data-video-id', video.id);
                
                videoCard.innerHTML = `
                    <div class="thumbnail">
                        <img src="${video.thumbnail}" alt="${video.title}">
                        <div class="video-duration">${video.duration}</div>
                    </div>
                    <div class="video-info">
                        <div class="channel-icon">${video.channel.charAt(0)}</div>
                        <div class="video-details">
                            <h3>${video.title}</h3>
                            <div class="video-meta">
                                <span>${video.channel}</span>
                                <span>• ${video.views} ${isEnglish ? translations.en.views : translations.ar.views} • ${video.date}</span>
                            </div>
                        </div>
                    </div>
                `;
                
                videoCard.addEventListener('click', () => playVideo(video));
                videoGrid.appendChild(videoCard);
            });
        }

        // تصفية الفيديوهات حسب الفئة
        function filterVideos(category) {
            document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
            document.querySelector(`.category-btn[data-category="${category}"]`).classList.add('active');
            renderVideos(category);
        }

        // تنسيق الأرقام (مثل 1.2K)
        function formatNumber(num) {
            if (num >= 1000000) {
                return (num / 1000000).toFixed(1) + 'M';
            } else if (num >= 1000) {
                return (num / 1000).toFixed(1) + 'K';
            }
            return num;
        }

        // عرض الإشعارات
        function showNotification(message, type = 'info') {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.className = 'notification';
            
            if (type === 'error') {
                notification.classList.add('error');
            } else if (type === 'warning') {
                notification.classList.add('warning');
            }
            
            notification.style.display = 'block';
            
            setTimeout(() => {
                notification.style.display = 'none';
            }, 3000);
        }

        // إغلاق النوافذ عند النقر خارجها
        window.addEventListener('click', (e) => {
            if (e.target === document.getElementById('video-player')) {
                closeVideoPlayer();
            }
            if (e.target === document.getElementById('auth-modal')) {
                closeAuthModal();
            }
        });

        // جعل السحب والإفلات يعمل لرفع الفيديوهات
        const uploadPreview = document.getElementById('upload-preview');
        if (uploadPreview) {
            uploadPreview.addEventListener('dragover', (e) => {
                e.preventDefault();
                uploadPreview.style.border = '2px dashed #3ea6ff';
            });

            uploadPreview.addEventListener('dragleave', () => {
                uploadPreview.style.border = 'none';
            });

            uploadPreview.addEventListener('drop', (e) => {
                e.preventDefault();
                uploadPreview.style.border = 'none';
                
                const files = e.dataTransfer.files;
                if (files.length > 0) {
                    const videoFile = document.getElementById('video-file');
                    videoFile.files = files;
                    
                    const reader = new FileReader();
                    reader.onload = function(e) {
                        uploadPreview.innerHTML = `<video src="${e.target.result}" style="width: 100%; height: 100%; object-fit: cover;"></video>`;
                    };
                    reader.readAsDataURL(files[0]);
                }
            });
        }