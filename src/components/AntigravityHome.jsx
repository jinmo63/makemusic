import React, { useState } from 'react';
import AudioPlayer from './AudioPlayer';

const AntigravityHome = () => {
    const [formData, setFormData] = useState({
        name: '',
        brandName: '',
        phone: '',
        email: '',
        address: '',
        category: '☕ 카페 · 디저트 (베이커리, 펍)',
        mood: '',
        refLink: 'https://www.youtube.com/watch?v=THfG21opTpA',
        file: null
    });

    const [isSubmitting, setIsSubmitting] = useState(false);

    // REPLACE WITH YOUR GOOGLE APPS SCRIPT WEB APP URL
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbwEws0GdUnJ6r-3HpDpzWctjavXs2auXR5rx1BROZ9ImoVVyjE4N2dGp1IKnTLA40_gew/exec";

    const handleSubmit = async () => {
        if (!formData.name || !formData.phone) {
            alert('필수 정보(성명, 연락처)를 입력해주세요.');
            return;
        }

        setIsSubmitting(true);

        try {
            let fileData = null;
            if (formData.file) {
                const reader = new FileReader();
                fileData = await new Promise((resolve, reject) => {
                    reader.onload = (e) => resolve({
                        name: formData.file.name,
                        type: formData.file.type,
                        data: e.target.result.split(',')[1] // Get base64 part
                    });
                    reader.onerror = reject;
                    reader.readAsDataURL(formData.file);
                });
            }

            const payload = {
                ...formData,
                file: fileData
            };

            // Using 'no-cors' mode to ensure data is sent even if response is opaque
            await fetch(SCRIPT_URL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "text/plain;charset=utf-8",
                },
                body: JSON.stringify(payload),
            });

            alert(`상담 신청이 완료되었습니다!\n\n성명: ${formData.name}\n연락처: ${formData.phone}\n\n전문 매니저가 곧 연락드리겠습니다.`);
            window.location.href = "/";

        } catch (error) {
            console.error("Submission error:", error);
            alert(`서버 연결에 실패했습니다. 오류 내용: ${error.message}`);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleAddressSearch = () => {
        new window.daum.Postcode({
            oncomplete: function (data) {
                // 팝업에서 검색결과 항목을 클릭했을때 실행할 코드를 작성하는 부분.

                // 각 주소의 노출 규칙에 따라 주소를 조합한다.
                // 내려오는 변수가 값이 없는 경우엔 공백('')값을 가지므로, 이를 참고하여 분기 한다.
                var addr = ''; // 주소 변수
                var extraAddr = ''; // 참고항목 변수

                //사용자가 선택한 주소 타입에 따라 해당 주소 값을 가져온다.
                if (data.userSelectedType === 'R') { // 사용자가 도로명 주소를 선택했을 경우
                    addr = data.roadAddress;
                } else { // 사용자가 지번 주소를 선택했을 경우(J)
                    addr = data.jibunAddress;
                }

                // 사용자가 선택한 주소가 도로명 타입일때 참고항목을 조합한다.
                if (data.userSelectedType === 'R') {
                    // 법정동명이 있을 경우 추가한다. (법정리는 제외)
                    // 법정동의 경우 마지막 문자가 "동/로/가"로 끝난다.
                    if (data.bname !== '' && /[동|로|가]$/g.test(data.bname)) {
                        extraAddr += data.bname;
                    }
                    // 건물명이 있고, 공동주택일 경우 추가한다.
                    if (data.buildingName !== '' && data.apartment === 'Y') {
                        extraAddr += (extraAddr !== '' ? ', ' + data.buildingName : data.buildingName);
                    }
                    // 표시할 참고항목이 있을 경우, 괄호까지 추가한 최종 문자열을 만든다.
                    if (extraAddr !== '') {
                        extraAddr = ' (' + extraAddr + ')';
                    }
                    // 조합된 참고항목을 해당 필드에 넣는다.
                    addr += extraAddr;

                } else {
                    // document.getElementById("sample6_extraAddress").value = '';
                }

                // 우편번호와 주소 정보를 해당 필드에 넣는다.
                // document.getElementById('sample6_postcode').value = data.zonecode;
                // document.getElementById("sample6_address").value = addr;

                // Update React State
                setFormData(prev => ({ ...prev, address: `(${data.zonecode}) ${addr}` }));

                // 커서를 상세주소 필드로 이동한다.
                // document.getElementById("sample6_detailAddress").focus();
            }
        }).open();
    };

    return (
        <div className="min-h-screen bg-white text-gray-900 font-sans selection:bg-blue-200 selection:text-blue-900">
            {/* ... navigation ... */}
            {/* ... rest of the component ... */}

            {/* Navigation */}
            <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
                <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">
                    <div className="text-2xl font-black tracking-tighter text-blue-600 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Make Music</div>
                    <div className="hidden md:flex space-x-10 text-base font-semibold text-gray-600">
                        <a href="#" className="hover:text-blue-600 transition-colors">서비스 소개</a>
                        <a href="#process" className="hover:text-blue-600 transition-colors">제작 과정</a>
                        <a href="#samples" className="hover:text-blue-600 transition-colors">포트폴리오</a>
                        <a href="#" className="hover:text-blue-600 transition-colors">가격 정책</a>
                    </div>
                    <button onClick={() => document.getElementById('order-form').scrollIntoView({ behavior: 'smooth' })}
                        className="bg-blue-600 text-white px-6 py-2.5 rounded-lg text-sm font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-200">
                        상담 신청하기
                    </button>
                </div>
            </nav>

            {/* 1. Hero Section */}
            <section className="relative pt-20 pb-32 overflow-hidden bg-gradient-to-br from-white via-blue-50 to-white">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    <div className="z-10 animate-fade-in-up">
                        <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-bold mb-6">
                            Brand Sound Identity
                        </div>
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-gray-900">
                            구매 전환율을 높이는<br />
                            <span className="text-blue-600">청각적 브랜딩</span>의 힘
                        </h1>
                        <p className="text-xl text-gray-600 mb-8 leading-relaxed">
                            고객의 기억에 오래 남는 브랜드는 소리부터 다릅니다.<br />
                            메이크 뮤직의 AI 사운드 솔루션으로<br />
                            당신의 브랜드만의 고유한 무드를 완성하세요.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <button onClick={() => document.getElementById('order-form').scrollIntoView({ behavior: 'smooth' })}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl shadow-blue-200 ring-4 ring-blue-50/50">
                                무료 견적 받기
                            </button>
                            <a href="/service_intro.html" target="_blank" className="px-10 py-4 rounded-xl font-bold text-lg border-2 border-gray-200 text-gray-600 hover:border-blue-600 hover:text-blue-600 transition-all bg-white flex items-center justify-center">
                                서비스 소개서 보기
                            </a>
                        </div>
                    </div>
                    <div className="relative">
                        {/* Abstract visual representation */}
                        <div className="absolute inset-0 bg-blue-600/5 rounded-full blur-3xl transform scale-90" />
                        <div className="relative bg-white p-8 rounded-3xl shadow-2xl border border-gray-100 transform rotate-2 hover:rotate-0 transition-transform duration-500 overflow-hidden group h-[500px]">
                            {/* Background Image with Overlay */}
                            <div className="absolute inset-0 z-0">
                                <img src="/assets/hero-bg.png" alt="Hero Background" className="w-full h-full object-cover opacity-100 transition-transform duration-700 group-hover:scale-105" />
                                <div className="absolute inset-0 bg-white/0"></div>
                            </div>


                            <div className="relative z-10 h-full flex flex-col justify-between">
                                <div className="flex items-center gap-4 mb-6 border-b border-gray-200/50 pb-4">
                                    <div className="w-12 h-12 bg-white/80 backdrop-blur rounded-full flex items-center justify-center text-blue-600 shadow-sm">
                                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3"></path></svg>
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg text-gray-900">AI Generated Track</h3>
                                        <p className="text-gray-600 text-sm font-medium">Brand: Anti-Cafe</p>
                                    </div>
                                </div>

                                {/* Functional Audio Player for Hero Section */}
                                {/* Functional Audio Player for Hero Section */}
                                <div className="w-full flex justify-end px-3 pb-6">
                                    <AudioPlayer title="파주 딸기당 체험장 ▶▶▶" src="/assets/ai-generated-track.mp3" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Process Section (Funnel Style) */}
            <section id="process" className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-24">
                        <span className="text-blue-600 font-bold tracking-wider text-sm uppercase bg-blue-50 px-4 py-1.5 rounded-full mb-6 inline-block">Systematic Workflow</span>
                        <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900 tracking-tight">제작 프로세스</h2>
                        <p className="text-gray-600 text-xl font-medium max-w-2xl mx-auto">체계적인 5단계 프로세스로 <span className="text-blue-600 font-bold">최상의 결과물</span>을 전달합니다.</p>
                    </div>

                    <div className="relative">
                        {/* Connecting Line */}
                        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-gray-100 -z-10 -translate-y-1/2" />

                        <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
                            {[
                                { id: '01', title: '정보 입력', desc: '브랜드의 핵심 가치와\n서비스 업종을 분석합니다.', icon: 'M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z', bgImage: '/assets/process-01.jpeg' },
                                { id: '02', title: '스타일 컨설팅', desc: '전문 매니저와 함께\n사운드 무드를 결정합니다.', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z', bgImage: '/assets/process-02.png' },
                                { id: '03', title: 'AI 생성', desc: '자체 개발 엔진으로\n초안 멜로디를 생성합니다.', icon: 'M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z', bgImage: '/assets/process-03.png' },
                                { id: '04', title: '전문가 마스터링', desc: '사운드 엔지니어가\n최종 퀄리티를 보정합니다.', icon: 'M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4', bgImage: '/assets/process-04.png' },
                                { id: '05', title: '최종 전달', desc: '저작권 걱정 없는\n완전한 음원을 제공합니다.', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z', bgImage: '/assets/process-05.png' }
                            ].map((item, idx) => (
                                <div key={idx} className="relative h-[400px] w-full rounded-2xl overflow-hidden group shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-800/20">
                                    {/* Background */}
                                    <div
                                        className={`absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 ${!item.bgImage ? `bg-gradient-to-b ${item.bgGradient}` : ''}`}
                                        style={item.bgImage ? { backgroundImage: `url(${item.bgImage})` } : {}}
                                    ></div>

                                    {/* Overlay for text readability */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90"></div>

                                    {/* Content */}
                                    <div className="absolute inset-x-0 bottom-0 p-8 flex flex-col items-center text-center z-10 pt-32">
                                        <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 mx-auto bg-white/10 backdrop-blur-md border border-white/20 text-white">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={item.icon}></path></svg>
                                        </div>
                                        <div className="text-blue-200 font-bold mb-2 text-sm uppercase tracking-wider">{item.id}</div>
                                        <h3 className="text-xl font-bold mb-3 text-white">{item.title}</h3>
                                        <p className="text-gray-200 text-sm whitespace-pre-line leading-relaxed opacity-90">{item.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Samples Section (Card Grid) */}
            <section id="samples" className="py-24 bg-gray-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="text-center mb-20">
                        <span className="text-blue-600 font-bold tracking-wider text-sm uppercase bg-blue-50 px-4 py-1.5 rounded-full mb-6 inline-block">Portfolio</span>
                        <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900 tracking-tight">업종별 제작 사례</h2>
                        <p className="text-gray-600 text-xl font-medium">실제 제작된 <span className="text-blue-600 font-bold">브랜드 사운드</span>를 확인해보세요.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "카페 음악 샘플", src: "/assets/luces_de_abril.mp3", bgImage: "/assets/cafe_image_1.png" },
                            { title: "치킨집 로고송 샘플", src: "/assets/uri_chicken_step.mp3", bgImage: "/assets/process-01.jpeg" },
                            { title: "매장음악", src: "/assets/youngjas_prime.mp3", bgImage: "/assets/beauty_salon.png" },
                            { title: "스타트업 홍보영상 BGM", src: "/assets/blue_wave.mp3", bgImage: "/assets/process-02.png" }
                        ].map((sample, idx) => (
                            <div key={idx} className="relative bg-white p-6 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 flex flex-col items-center justify-between h-[320px] overflow-hidden group">
                                {/* Background Image */}
                                <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
                                    style={{ backgroundImage: `url(${sample.bgImage || '/assets/hero-bg.png'})` }}
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors duration-300" />

                                <div className="relative z-10 w-16 h-16 rounded-full bg-white/20 backdrop-blur-md mb-4 flex items-center justify-center text-2xl text-white border border-white/30">
                                    🎵
                                </div>
                                <div className="relative z-10 mb-6 text-center">
                                    <h4 className="font-bold text-white text-lg mb-1 drop-shadow-md">{sample.title}</h4>
                                    <p className="text-xs text-blue-200 uppercase tracking-wide font-semibold">AI Generated</p>
                                </div>
                                <div className="relative z-10 w-full">
                                    <AudioPlayer title={sample.title} src={sample.src} minimal />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Order Form Section */}
            <section id="order-form" className="py-24 bg-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-50/50 -skew-x-12 translate-x-1/4 -z-10" />

                <div className="max-w-3xl mx-auto px-6">
                    <div className="bg-white border border-gray-200 rounded-3xl p-10 md:p-14 shadow-2xl relative">
                        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-t-3xl" />

                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold mb-3 text-gray-900">음악 제작 상담 신청</h2>
                            <p className="text-gray-500">간단한 정보를 입력해주시면 전문 매니저가 연락드립니다.</p>
                        </div>

                        <div className="space-y-10 animate-fade-in">
                            {/* Section 1: Basic Info */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">1</span>
                                    기본 정보
                                </h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">성명 (담당자) <span className="text-red-500">*</span></label>
                                        <input
                                            type="text"
                                            placeholder="신청하시는 분의 성함"
                                            value={formData.name || ''}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 p-4 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">상호 (기업/브랜드명) <span className="text-red-500">*</span></label>
                                        <input
                                            type="text"
                                            placeholder="업체 또는 브랜드명"
                                            value={formData.brandName}
                                            onChange={(e) => setFormData({ ...formData, brandName: e.target.value })}
                                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 p-4 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">연락처 <span className="text-red-500">*</span></label>
                                        <input
                                            type="tel"
                                            placeholder="010-0000-0000"
                                            value={formData.phone || ''}
                                            onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 p-4 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">이메일 주소 <span className="text-red-500">*</span></label>
                                        <input
                                            type="email"
                                            placeholder="example@email.com"
                                            value={formData.email || ''}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 p-4 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400"
                                        />
                                    </div>
                                    <div className="md:col-span-2">
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">업종 선택</label>
                                        <div className="relative">
                                            <select
                                                value={formData.category}
                                                onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                                className="w-full bg-gray-50 border border-gray-200 text-gray-900 p-4 rounded-xl appearance-none focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all text-base"
                                            >
                                                <option>☕ 카페 · 디저트 (베이커리, 펍)</option>
                                                <option>🍴 일반 음식점 (한식, 중식, 양식)</option>
                                                <option>💇 미용 · 뷰티 (헤어샵, 네일)</option>
                                                <option>💻 IT · 소프트웨어 (스타트업, SaaS)</option>
                                                <option>🛍️ 쇼핑 · 유통 (의류, 잡화, 가구)</option>
                                                <option>🎓 교육 · 학원 (입시, 예체능)</option>
                                                <option>🏥 병원 · 의료 (치과, 한의원)</option>
                                                <option>🏋️ 스포츠 · 여가 (헬스, 필라테스)</option>
                                                <option>🏢 전문 서비스 (법률, 부동산)</option>
                                                <option>📦 기타 (신규 업종)</option>
                                            </select>
                                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-8"></div>

                            {/* Section 2: Location */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">2</span>
                                    위치 및 배송 정보
                                </h3>
                                <div className="space-y-4">
                                    <label className="block text-sm font-semibold text-gray-700">주소</label>
                                    <div className="flex gap-3">
                                        <input
                                            type="text"
                                            readOnly
                                            placeholder="주소 찾기 버튼을 이용해주세요"
                                            value={formData.address || ''}
                                            className="flex-1 bg-gray-50 border border-gray-200 text-gray-900 p-4 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400"
                                        />
                                        <button
                                            onClick={handleAddressSearch}
                                            className="bg-gray-800 text-white px-6 py-4 rounded-xl font-bold hover:bg-gray-900 transition-colors whitespace-nowrap"
                                        >
                                            주소 찾기
                                        </button>
                                    </div>
                                    <input
                                        type="text"
                                        placeholder="상세 주소 입력"
                                        className="w-full bg-gray-50 border border-gray-200 text-gray-900 p-4 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400"
                                    />
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-8"></div>

                            {/* Section 3: Project Details */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">3</span>
                                    프로젝트 상세 설정
                                </h3>
                                <div className="space-y-8">
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-4">원하시는 분위기 (Mood)</label>
                                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                                            {['밝은', '차분한', '세련된', '힙한', '몽환적인', '강렬한', '사랑스러운', '미니멀한'].map(m => (
                                                <button
                                                    key={m}
                                                    onClick={() => setFormData({ ...formData, mood: m })}
                                                    className={`p-3 border rounded-lg font-medium text-sm transition-all ${formData.mood === m ? 'bg-blue-600 border-blue-600 text-white shadow-md' : 'bg-white border-gray-200 hover:border-blue-400 hover:text-blue-600 text-gray-600'}`}
                                                >
                                                    {m}
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-semibold text-gray-700 mb-2">참고 영상/음원 링크</label>
                                        <input
                                            type="url"
                                            placeholder="예: https://www.youtube.com/watch?v=THfG21opTpA"
                                            value={formData.refLink || ''}
                                            onChange={(e) => setFormData({ ...formData, refLink: e.target.value })}
                                            className="w-full bg-gray-50 border border-gray-200 text-gray-900 p-4 rounded-xl focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all placeholder:text-gray-400 mb-3"
                                        />
                                        {(() => {
                                            const getYouTubeId = (url) => {
                                                if (!url) return null;
                                                const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
                                                const match = url.match(regExp);
                                                return (match && match[2].length === 11) ? match[2] : null;
                                            };
                                            const videoId = getYouTubeId(formData.refLink);
                                            return videoId ? (
                                                <div className="relative pt-[56.25%] w-full rounded-xl overflow-hidden bg-black shadow-lg">
                                                    <iframe
                                                        className="absolute top-0 left-0 w-full h-full"
                                                        src={`https://www.youtube.com/embed/${videoId}`}
                                                        title="YouTube video player"
                                                        frameBorder="0"
                                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                                        allowFullScreen
                                                    ></iframe>
                                                </div>
                                            ) : null;
                                        })()}
                                    </div>
                                </div>
                            </div>

                            <div className="border-t border-gray-100 pt-8"></div>

                            {/* Section 4: Brand Assets */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                                    <span className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center mr-3 text-sm">4</span>
                                    브랜드 자산 업로드
                                </h3>
                                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-10 text-center hover:bg-blue-50/50 hover:border-blue-400 transition-all group cursor-pointer" onClick={() => document.getElementById('file-upload').click()}>
                                    <input type="file" id="file-upload" className="hidden" onChange={(e) => setFormData({ ...formData, file: e.target.files[0] })} />
                                    <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-500 group-hover:scale-110 transition-transform">
                                        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                                    </div>
                                    <h4 className="font-bold text-gray-900 mb-2">브랜드 사진 및 로고 첨부</h4>
                                    <p className="text-sm text-gray-500 mb-4">파일을 드래그하거나 클릭하여 업로드해주세요<br />(JPG, PNG, PDF)</p>
                                    <span className="inline-block bg-white border border-gray-200 px-4 py-2 rounded-lg text-sm font-semibold text-gray-600 group-hover:text-blue-600 group-hover:border-blue-300 transition-colors shadow-sm">
                                        {formData.file ? formData.file.name : '파일 선택'}
                                    </span>
                                </div>
                                <p className="text-xs text-gray-400 mt-3 ml-2">* 브랜드의 아이덴티티를 잘 나타내는 사진이나 로고를 첨부해주세요.</p>
                            </div>

                            <div className="pt-8">
                                <button
                                    onClick={handleSubmit}
                                    disabled={isSubmitting}
                                    className={`w-full bg-blue-600 hover:bg-blue-700 text-white p-5 rounded-xl font-bold text-xl transition-all shadow-xl shadow-blue-200 hover:shadow-2xl hover:-translate-y-1 flex items-center justify-center ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                                >
                                    {isSubmitting ? (
                                        <>
                                            <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            제출 중...
                                        </>
                                    ) : (
                                        '상담 신청 합니다'
                                    )}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 bg-gray-50 border-t border-gray-200 text-sm">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                        <div className="col-span-1 md:col-span-2">
                            <h4 className="text-blue-600 font-black text-xl mb-4">Make Music</h4>
                            <p className="text-gray-500 leading-relaxed mb-6">
                                메이크 뮤직은 AI 기술을 통해 브랜드의 고유한 소리를 찾아드립니다.<br />
                                청각적 경험 디자인으로 브랜드의 가치를 높이세요.
                            </p>
                            <div className="flex space-x-4">
                                {/* Social Icons Placeholder */}
                                <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                            </div>
                        </div>

                        <div>
                            <h5 className="font-bold text-gray-900 mb-4">Contact</h5>
                            <ul className="space-y-2 text-gray-500">
                                <li>contact@makemusic.kr</li>
                                <li>02-1234-5678</li>
                                <li>서울시 강남구 테헤란로 123</li>
                                <li><br />평일 10:00 - 18:00</li>
                            </ul>
                        </div>

                        <div>
                            <h5 className="font-bold text-gray-900 mb-4">Legal</h5>
                            <ul className="space-y-2 text-gray-500">
                                <li><a href="#" className="hover:text-blue-600">이용약관</a></li>
                                <li><a href="#" className="hover:text-blue-600 font-semibold">개인정보처리방침</a></li>
                                <li><a href="#" className="hover:text-blue-600">사업자정보확인</a></li>
                            </ul>
                        </div>
                    </div>

                    <div className="pt-8 border-t border-gray-200 text-center text-gray-400">
                        &copy; 2026 Make Music. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default AntigravityHome;
