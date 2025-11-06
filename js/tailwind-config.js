/**
 * Tailwind CSS Configuration
 * 集中管理所有Tailwind配置和自定义样式
 */

// Tailwind CSS 配置
window.tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: '#1E3A8A', // 深蓝色主色调
                secondary: '#3B82F6', // 中蓝色
                accent: '#F97316', // 橙色强调色
                neutral: '#F8FAFC', // 浅色背景
                dark: '#0F172A', // 深色文本
                light: '#F5F5F5',
                highlight: '#D4A373',
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
                display: ['Montserrat', 'sans-serif']
            },
            animation: {
                'fade-in': 'fadeIn 0.8s ease-in-out',
                'slide-up': 'slideUp 0.8s ease-out',
                'fade-in-up': 'fadeInUp 0.8s ease-out',
                'pulse-slow': 'pulse 3s ease-in-out infinite',
                'float': 'float 6s ease-in-out infinite',
            },
            keyframes: {
                fadeIn: {
                    '0%': { opacity: '0' },
                    '100%': { opacity: '1' }
                },
                slideUp: {
                    '0%': { transform: 'translateY(20px)', opacity: '0' },
                    '100%': { transform: 'translateY(0)', opacity: '1' }
                },
                fadeInUp: {
                    from: {
                        opacity: 0,
                        transform: 'translateY(30px)'
                    },
                    to: {
                        opacity: 1,
                        transform: 'translateY(0)'
                    }
                },
                pulse: {
                    '0%, 100%': {
                        transform: 'scale(1)'
                    },
                    '50%': {
                        transform: 'scale(1.05)'
                    }
                },
                float: {
                    '0%, 100%': {
                        transform: 'translateY(0)'
                    },
                    '50%': {
                        transform: 'translateY(-10px)'
                    }
                }
            }
        }
    }
};

// 自定义工具类
const customUtilities = `
@layer utilities {
    .content-auto {
        content-visibility: auto;
    }
    .scrollbar-hide {
        -ms-overflow-style: none;
        scrollbar-width: none;
    }
    .scrollbar-hide::-webkit-scrollbar {
        display: none;
    }
    .text-shadow {
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }
    .text-shadow-lg {
        text-shadow: 0 4px 8px rgba(0, 0, 0, 0.25);
    }
    .bg-gradient-blue {
        background: linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%);
    }
    .nav-item {
        @apply text-primary font-medium hover:text-accent transition-colors;
    }
    .btn-primary {
        @apply bg-accent hover:bg-accent/90 text-white font-semibold py-3 px-8 rounded-lg transition-all hover:shadow-lg hover:-translate-y-1;
    }
    .btn-secondary {
        @apply bg-white border border-primary text-primary hover:bg-primary/5 font-semibold py-3 px-8 rounded-lg transition-all hover:shadow-lg;
    }
    .case-card {
        @apply bg-white rounded-xl shadow-md overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-2;
    }
    .testimonial-card {
        @apply bg-white rounded-xl shadow-md p-6 transition-all duration-300 hover:shadow-xl;
    }
    .animate-fadeInUp {
        animation: fadeInUp 0.8s ease-out forwards;
    }
    .animate-pulse-slow {
        animation: pulse 3s ease-in-out infinite;
    }
    .animate-float {
        animation: float 6s ease-in-out infinite;
    }
    .animate-on-scroll {
        opacity: 1;
        animation: fadeInUp 0.8s ease-out forwards;
    }
    .navbar-scrolled {
        @apply bg-white/95 shadow-md backdrop-blur-sm;
    }
    .swiper-thumbnail.active {
        @apply border-primary;
    }
    .specs-table td {
        @apply py-3 border-b border-gray-200;
    }
    .specs-table tr:last-child td {
        @apply border-b-0;
    }
    .faq-answer {
        max-height: 0;
        overflow: hidden;
        transition: max-height 0.3s ease-out;
    }
    .faq-answer:not(.hidden) {
        max-height: 1000px;
    }
    .product-card {
        transition: all 0.3s ease;
    }
    .product-card:hover {
        transform: translateY(-10px);
    }
    .feature-card {
        transition: all 0.3s ease;
    }
    .feature-card:hover {
        background-color: #F8FAFC;
        box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1);
    }
    .filter-btn.active {
        background-color: #1E3A8A;
        color: white;
    }
    .backdrop-blur-sm {
        backdrop-filter: blur(4px);
    }
    .form-input {
        @apply w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-gray-900 placeholder-gray-500;
    }
    .form-textarea {
        @apply w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary/20 focus:border-primary transition-colors text-gray-900 placeholder-gray-500 resize-none;
    }
    @media (max-width: 768px) {
        .form-input, .form-textarea {
            @apply px-3 py-2.5 text-base;
        }
        .form-label {
            @apply text-sm mb-1;
        }
    }
}`;

// 将自定义样式添加到页面
function addCustomStyles() {
    const styleElement = document.createElement('style');
    styleElement.type = 'text/tailwindcss';
    styleElement.innerHTML = customUtilities;
    document.head.appendChild(styleElement);
}

// 添加额外的CSS样式
const additionalStyles = `
/* Base Styles */
html {
    scroll-behavior: smooth;
    -webkit-scroll-behavior: smooth; /* Safari */
}

body {
    font-family: 'Inter', system-ui, sans-serif;
}

/* Swiper Styles */
.swiper-slide {
    width: auto;
    max-width: 100%;
    box-sizing: border-box;
}

.swiper-wrapper {
    display: flex;
}

.product-swiper {
    width: 100%;
    overflow: hidden;
    position: relative;
}

/* Mobile Swiper Optimization */
@media (max-width: 640px) {
    .swiper-slide {
        width: 100% !important;
        max-width: 100vw !important;
        box-sizing: border-box !important;
    }
    
    .swiper-wrapper {
        display: flex !important;
        width: auto !important;
    }
    
    .product-swiper {
        width: 100% !important;
        overflow: hidden !important;
        position: relative !important;
    }
    
    .swiper-pagination-bullet {
        width: 12px !important;
        height: 12px !important;
        margin: 0 6px !important;
        opacity: 0.8;
    }
    
    .swiper-pagination-bullet-active {
        width: 28px !important;
        border-radius: 6px !important;
        opacity: 1;
        background-color: #1E3A8A;
    }
    
    .swiper-button-prev,
    .swiper-button-next {
        width: 40px !important;
        height: 40px !important;
        background-color: rgba(255, 255, 255, 0.9);
        border-radius: 50%;
        box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
        color: #1E3A8A;
    }
    
    .swiper-button-prev::after,
    .swiper-button-next::after {
        font-size: 16px !important;
        font-weight: bold;
    }
    
    .swiper-thumbnail {
        border-width: 1.5px !important;
    }
}

/* Responsive Adjustments */
@media (max-width: 768px) {
    .product-grid {
        grid-template-columns: 1fr;
    }
}
`;

// 将额外的CSS样式添加到页面
function addAdditionalStyles() {
    const styleElement = document.createElement('style');
    styleElement.innerHTML = additionalStyles;
    document.head.appendChild(styleElement);
}

// 初始化函数
function initTailwindConfig() {
    addCustomStyles();
    addAdditionalStyles();
}

// 当DOM加载完成后初始化
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTailwindConfig);
} else {
    initTailwindConfig();
}