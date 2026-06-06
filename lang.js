// 语言数据
const translations = {
    'zh-CN': {
        index: {
            title: '安仔记账 技术支持',
            welcome: '欢迎使用 安仔记账。我们致力于为你提供稳定、清晰的账目记录与分析体验。',
            contact: '📩 联系我们',
            contactDesc: '如果你遇到问题、建议或反馈，请通过以下方式与我们联系：',
            email: '📧 邮箱：',
            faq: '❓ 常见问题',
            faq1q: 'Q: 如何备份账单？',
            faq1a: 'A: 请在 App 内设置 → 备份管理 中查看相关功能。',
            faq2q: 'Q: 隐私政策在哪里查看？',
            faq2a: 'A: 请点击顶部菜单的"隐私政策"链接，或访问 <a href="privacy.html">隐私政策</a> 页面。',
            otherHelp: '🛠 其他帮助',
            otherHelpDesc: '如需更多帮助，请在邮件中附上你的设备信息和问题描述，我们会尽快回复。'
        },
        privacy: {
            title: '安仔记账 隐私政策',
            effectiveDate: '生效日期：',
            introTitle: '1. 简介',
            intro: '欢迎使用 安仔记账（以下简称"本应用"）。我们非常重视用户的隐私与数据安全。本隐私政策旨在向您说明我们如何处理您的信息。',
            dataCollectionTitle: '2. 数据收集说明',
            dataCollection: '本应用 <strong>不会收集您的身份信息</strong>（如姓名、邮箱、电话号码等），也不会将您的身份信息与所收集的信息关联。<br><br>您在本应用中记录的账目、流水、备注等业务数据 <strong>仅保存在您的设备本地</strong>，不会上传至我们的服务器，也不会用于云同步。<br><br>为改进应用体验与稳定性，本应用会 <strong>匿名收集</strong> 以下信息：<ul><li><strong>使用行为信息</strong>：如功能使用频率、页面访问等，用于了解应用的使用情况；</li><li><strong>崩溃与诊断信息</strong>：如应用崩溃时的错误日志、设备型号、操作系统版本等，用于诊断和修复问题。</li></ul>上述信息 <strong>均不与您的个人身份关联</strong>，我们无法据此识别您的身份。',
            localStorageTitle: '3. 本地存储说明',
            localStorage: '本应用所保存的所有信息均储存在用户设备本地存储位置（例如本地数据库、系统存储等）。只有用户本人可以访问和管理这些本地数据，开发者无法访问这些内容。',
            permissionsTitle: '4. 应用权限',
            permissions: '本应用不会请求任何与广告相关的权限。除非用户在设备设置中自行开启某些系统权限，否则本应用不会访问您的联系人、位置、相册或其他设备敏感数据。',
            thirdPartyTitle: '5. 第三方服务',
            thirdParty: '本应用 <strong>不会集成第三方广告 SDK</strong>，也不会将您的账目等业务数据发送给第三方。所收集的使用与诊断信息，仅用于改进产品体验与排查问题。',
            contactTitle: '6. 联系方式',
            contactDesc: '如对本隐私政策有任何疑问或建议，请通过以下方式联系我们：',
            email: '📧 邮箱：',
            thanks: '感谢您使用 安仔记账！'
        }
    },
    'zh-HK': {
        index: {
            title: '安仔記賬 技術支援',
            welcome: '歡迎使用 安仔記賬。我們致力於為你提供穩定、清晰的賬目記錄與分析體驗。',
            contact: '📩 聯絡我們',
            contactDesc: '如果你遇到問題、建議或回饋，請透過以下方式與我們聯絡：',
            email: '📧 郵箱：',
            faq: '❓ 常見問題',
            faq1q: 'Q: 如何備份帳單？',
            faq1a: 'A: 請在 App 內設定 → 備份管理 中查看相關功能。',
            faq2q: 'Q: 隱私政策在哪裡查看？',
            faq2a: 'A: 請點擊頂部選單的"隱私政策"連結，或訪問 <a href="privacy.html">隱私政策</a> 頁面。',
            otherHelp: '🛠 其他幫助',
            otherHelpDesc: '如需更多幫助，請在郵件中附上你的設備資訊和問題描述，我們會儘快回覆。'
        },
        privacy: {
            title: '安仔記賬 隱私政策',
            effectiveDate: '生效日期：',
            introTitle: '1. 簡介',
            intro: '歡迎使用 安仔記賬（以下簡稱"本應用"）。我們非常重視用戶的隱私與數據安全。本隱私政策旨在向您說明我們如何處理您的資訊。',
            dataCollectionTitle: '2. 數據收集說明',
            dataCollection: '本應用 <strong>不會收集您的身份信息</strong>（如姓名、郵箱、電話號碼等），也不會將您的身份信息與所收集的資訊關聯。<br><br>您在本應用中記錄的賬目、流水、備註等業務數據 <strong>僅保存在您的設備本地</strong>，不會上傳至我們的伺服器，也不會用於雲同步。<br><br>為改進應用體驗與穩定性，本應用會 <strong>匿名收集</strong> 以下資訊：<ul><li><strong>使用行為資訊</strong>：如功能使用頻率、頁面訪問等，用於了解應用的使用情況；</li><li><strong>崩潰與診斷資訊</strong>：如應用崩潰時的錯誤日誌、設備型號、操作系統版本等，用於診斷和修復問題。</li></ul>上述資訊 <strong>均不與您的個人身份關聯</strong>，我們無法據此識別您的身份。',
            localStorageTitle: '3. 本地儲存說明',
            localStorage: '本應用所保存的所有資訊均儲存在用戶設備本地儲存位置（例如本地資料庫、系統儲存等）。只有用戶本人可以訪問和管理這些本地數據，開發者無法訪問這些內容。',
            permissionsTitle: '4. 應用權限',
            permissions: '本應用不會請求任何與廣告相關的權限。除非用戶在設備設定中自行開啟某些系統權限，否則本應用不會訪問您的聯絡人、位置、相冊或其他設備敏感數據。',
            thirdPartyTitle: '5. 第三方服務',
            thirdParty: '本應用 <strong>不會整合第三方廣告 SDK</strong>，也不會將您的賬目等業務數據發送給第三方。所收集的使用與診斷資訊，僅用於改進產品體驗與排查問題。',
            contactTitle: '6. 聯絡方式',
            contactDesc: '如對本隱私政策有任何疑問或建議，請透過以下方式與我們聯絡：',
            email: '📧 郵箱：',
            thanks: '感謝您使用 安仔記賬！'
        }
    },
    'en': {
        index: {
            title: 'Numilo Support',
            welcome: 'Welcome to Numilo. We are committed to providing you with a stable and clear accounting recording and analysis experience.',
            contact: '📩 Contact Us',
            contactDesc: 'If you encounter any issues, suggestions, or feedback, please contact us through the following methods:',
            email: '📧 Email: ',
            faq: '❓ FAQ',
            faq1q: 'Q: How to backup bills?',
            faq1a: 'A: Please check the Settings → Backup Management in the app for related features.',
            faq2q: 'Q: Where can I view the privacy policy?',
            faq2a: 'A: Please click the "Privacy Policy" link in the top menu, or visit the <a href="privacy.html">Privacy Policy</a> page.',
            otherHelp: '🛠 Other Help',
            otherHelpDesc: 'For more help, please include your device information and problem description in the email, and we will reply as soon as possible.'
        },
        privacy: {
            title: 'Numilo Privacy Policy',
            effectiveDate: 'Effective Date: ',
            introTitle: '1. Introduction',
            intro: 'Welcome to Numilo (hereinafter referred to as "this app"). We value user privacy and data security. This privacy policy aims to explain how we handle your information.',
            dataCollectionTitle: '2. Data Collection',
            dataCollection: 'This app <strong>does not collect your identity information</strong> (such as name, email, or phone number) and does not link your identity to the information we collect.<br><br>Business data you record in this app (such as accounts, transactions, and notes) is <strong>stored only on your device</strong>. It is not uploaded to our servers and is not used for cloud sync.<br><br>To improve app experience and stability, this app <strong>anonymously collects</strong> the following information:<ul><li><strong>Usage information</strong>: such as feature usage frequency and screen views, to understand how the app is used;</li><li><strong>Crash and diagnostic information</strong>: such as error logs when the app crashes, device model, and OS version, to diagnose and fix issues.</li></ul>This information is <strong>not linked to your personal identity</strong>, and we cannot identify you from it.',
            localStorageTitle: '3. Local Storage',
            localStorage: 'All information saved by this app is stored in the local storage location of the user\'s device (such as local database, system storage, etc.). Only the user can access and manage this local data, and the developer cannot access this content.',
            permissionsTitle: '4. App Permissions',
            permissions: 'This app does not request any permissions related to advertising. Unless the user enables certain system permissions in the device settings, this app will not access your contacts, location, photo album, or other sensitive device data.',
            thirdPartyTitle: '5. Third-Party Services',
            thirdParty: 'This app <strong>does not integrate third-party advertising SDKs</strong> and does not send your accounting or other business data to third parties. Collected usage and diagnostic information is used only to improve the product and troubleshoot issues.',
            contactTitle: '6. Contact',
            contactDesc: 'If you have any questions or suggestions about this privacy policy, please contact us through the following methods:',
            email: '📧 Email: ',
            thanks: 'Thank you for using Numilo!'
        }
    }
};

