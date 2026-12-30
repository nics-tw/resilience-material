---
description: "NIST SP 800-218A 中文譯本，在安全軟體開發框架（SSDF）的基礎上，針對生成式 AI 與雙用途基礎模型的開發，提出資料、模型權重與開發環境等資安防護實務。"
---

# NIST 生成式 AI 安全軟體開發實務

> 本文翻譯自：美國國家標準暨技術研究院（NIST）發布 Secure Software Development Practices for Generative AI and Dual-Use Foundation Models: An SSDF Community Profile（NIST SP 800-218A，2024 年 7 月），作者：Booth H, Souppaya M, Vassilev A, Ogata M, Stanley M, Scarfone K  
> 原文連結：https://doi.org/10.6028/NIST.SP.800-218A  
> 翻譯日期：2026-12-03
>
> 授權：原文為美國國家標準暨技術研究院（National Institute of Standards and Technology, NIST）之出版品；本譯文依 NIST 著作權政策翻譯，非美國政府官方譯本。Republished courtesy of the National Institute of Standards and Technology.  
> 更動：未收錄原文之封面、出版資訊、電腦系統技術報告說明、目次、致讀者說明、商標資訊、致謝及專利揭露聲明。
>
> 譯文與原文如有歧異，以原文為準。

<h2 id="abstract" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>摘要</h2>

本文件於安全軟體開發框架（Secure Software Development Framework, SSDF）1.1 版所定義的安全軟體開發實務與任務的基礎上，加入整個軟體開發生命週期中 AI 模型開發專屬的實務、任務、建議事項、考量事項、註記及資訊性參考資料，以擴充其內容。這些增補內容以 SSDF 社群概況的形式記載，用以支援行政命令（Executive Order, EO）14110《<em>安全、可靠且值得信賴之人工智慧開發與使用</em>》；該行政命令要求 NIST「研擬一份配套資源，以補充［SSDF］，納入適用於生成式 AI 及雙用途基礎模型之安全開發實務」。本文件旨在對 AI 模型生產者、使用這些模型之 AI 系統的生產者，以及這些 AI 系統的採購者有所助益。本文件應與 NIST 特別出版品（Special Publication, SP）800-218《<em>Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities</em>》搭配使用。

<h2 id="keywords" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>關鍵字</h2>

人工智慧；人工智慧模型；網路安全風險管理；生成式 AI；安全軟體開發；安全軟體開發框架（SSDF）；軟體採購；軟體開發；軟體安全。

<h2 id="audience" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>目標讀者</h2>

本文件的主要目標讀者有三類：

- AI 模型生產者——正在開發其自有生成式 AI 及雙用途基礎模型（依 EO 14110 之定義）的組織
- AI 系統生產者——正在開發運用生成式 AI 或雙用途基礎模型之軟體的組織
- AI 系統採購者<sup>1</sup>——正在採購使用一個或多個 AI 系統之產品或服務的組織

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 1：選用「生產者」（producer）與「採購者」（acquirer）這兩個用語，是為了與 NIST SP 800-218 中的目標讀者說明保持一致。</p>

有興趣進一步了解 AI 模型安全軟體開發實務的個人，也可能從本文件中獲益。

本文件並不預期讀者為安全軟體開發或 AI 模型開發的專家，但落實這些建議實務可能需要具備此類專業知識。

## 1. 簡介 {#introduction}

行政命令（Executive Order, EO）14110《<em>安全、可靠且值得信賴之人工智慧開發與使用</em>》[[1](#ref-1)] 第 4.1.a 節要求 NIST「研擬一份配套資源，以補充安全軟體開發框架（Secure Software Development Framework, SSDF），納入適用於[生成式 AI](#gl-generative-ai) 及[雙用途基礎模型](#gl-dual-use-foundation-model)之安全開發實務」。本文件即為該配套資源。

[AI 模型](#gl-ai-model)與 [AI 系統](#gl-ai-system)的軟體開發及使用，承襲了與其他數位系統相同的諸多風險。本社群所面臨的獨特挑戰，在於系統程式碼與系統資料之間的傳統界線日趨模糊，以及採用一般人類語言作為與系統互動的方式。AI 模型與系統、其組態參數（例如模型權重），以及與這些模型及系統互動之資料（例如訓練資料、使用者查詢等），可能形成封閉迴路，並遭操弄而產生非預期的功能。

AI 模型與系統的開發，目前仍偏向一門藝術，而非精確科學，開發人員須在多次迭代中與模型程式碼、訓練資料及其他參數互動。訓練資料集可能取自不明或不可信來源。模型權重及其他訓練參數可能遭受惡意竄改。部分模型的複雜程度，可能使其難以被完整檢視，進而讓任意程式碼得以在未被偵測的情況下執行。使用者查詢可能被精心設計以產生不當或令人反感之輸出，且若未經適當淨化，可能被用來發動注入式（injection-style）攻擊。本文件旨在識別因應這些新型風險所需之實務與任務。

### 1.1. 目的 {#purpose}

SSDF 提供一套共通語言，用於描述軟體開發生命週期中的安全軟體開發實務。本文件擴充 SSDF 1.1 版所定義的實務與任務，加入專門針對生成式 AI 與雙用途基礎模型開發的建議事項、考量事項、註記及資訊性參考資料（Informative References）。這些擴充內容以 <em>SSDF 社群概況</em>（Community Profile）的形式呈現，亦即針對特定使用情境而強化的 SSDF 實務與任務基準。例如，其中一項擴充內容為：「安全的程式碼儲存應涵蓋 AI 模型、模型權重、管線、獎勵模型，以及其他任何需要保護其機密性、完整性和／或可用性的 AI 模型元素。」

<strong>本文件補充了 SSDF 1.1 版已涵蓋的內容。本文件應與 NIST 特別出版品（Special Publication, SP）800-218《</strong><em><strong>Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities</strong></em><strong>》[[6](#ref-6)] 搭配使用，不應脫離 SP 800-218 單獨使用。</strong>讀者亦應運用 SP 800-218 中所定義的實作範例（Implementation Examples）與資訊性參考資料，進一步了解如何針對所有類型軟體開發落實各項 SSDF 實務與任務，因為這些內容一般而言同樣適用於 AI 模型與 AI 系統的開發。

### 1.2. 範圍 {#scope}

本文件的範圍涵蓋 <em>AI 模型開發</em>，包含 AI 模型的資料來源取得、設計、訓練、微調與評估，以及將 AI 模型納入並整合至其他軟體中。為與 SSDF 1.1 版及 EO 14110 保持一致，<strong>含 AI 模型之 AI 系統的部署與運作實務不在本範圍內</strong>。同樣地，雖然針對訓練資料及其他用於 AI 模型開發之資料形式的網路安全實務屬於本範圍，但資料治理與管理生命週期的其餘部分則不在本範圍內。

本文件中的實務與任務不區分人類撰寫與 AI 生成的原始碼，因為本文件假設所有原始碼在使用前都應進行弱點與其他問題的評估。

### 1.3. 專業知識來源 {#sources-of-expertise}

本文件整合並參考眾多專業來源，包括：

- NIST 關於可信賴與負責任 AI 的研究與出版品，包括 <em>Artificial Intelligence Risk Management Framework（AI RMF 1.0）</em> [[2](#ref-2)]、<em>Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations</em> [[3](#ref-3)]、<em>Towards a Standard for Identifying and Managing Bias in Artificial Intelligence</em> [[4](#ref-4)]，以及用於機器學習演算法安全性評估的 Dioptra 實驗測試平台 [[5](#ref-5)]。
- NIST 的 <em>SSDF 1.1 版</em> [[6](#ref-6)]，此為一套基礎、健全且安全的軟體開發實務。它提供共通語言，協助各利害關係人（包括軟體生產者與軟體採購者）之間的溝通。SSDF 亦曾用於支援 EO 14028《改善國家網路安全》（<em>Improving the Nation's Cybersecurity</em>） [[7](#ref-7)]，以強化軟體供應鏈安全。
- NIST 的一般網路安全資源，包括 <em>The NIST Cybersecurity Framework (CSF) 2.0</em> [[8](#ref-8)]、<em>Security and Privacy Controls for Information Systems and Organizations</em> [[9](#ref-9)]，以及 <em>Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations</em> [[10](#ref-10)]。
- 來自產業界與政府的 AI 模型開發者、AI 研究人員、AI 系統開發者及安全軟體實務工作者，具備 AI 模型獨特安全挑戰及其因應實務的專業知識。此類專業知識主要透過 NIST 於 [2024 年 1 月舉辦的研討會](https://www.nist.gov/news-events/events/nist-secure-software-development-framework-generative-ai-and-dual-use-foundation)匯集而成；會中講者及與會者分享了多項建議，說明如何調整安全軟體開發實務與任務，以因應 AI 模型開發及運用此類模型之軟體的獨特面向。

### 1.4. 文件架構 {#document-structure}

本文件結構如下：

- [第 2 節](#using-the-ssdf-community-profile)提供 SSDF 的補充背景說明，並闡述 SSDF 社群概況的定義及其用途。
- [第 3 節](#ssdf-community-profile)定義 AI 模型開發的 SSDF 社群概況。
- 參考資料章節列出本文件中所引用的全部參考資料。
- [附錄 A](#glossary)提供本文件中所使用之部分術語的詞彙表。

## 2. 使用 SSDF 社群概況 {#using-the-ssdf-community-profile}

AI 模型生產者（AI model producer）、AI 系統生產者（AI system producer）、AI 系統採購者（AI system acquirer）及其他利害關係人，皆可運用 SSDF，促進在整個軟體開發生命週期中，關於 AI 模型安全開發的溝通。<sup>2</sup> 遵循 SSDF 實務應能協助 AI 模型生產者減少 AI 模型中的弱點數量、降低未偵測或未處理的弱點遭利用所造成的潛在衝擊，並處理弱點的根本原因，以防止再次發生。AI 系統生產者在與 AI 模型生產者溝通對方的 AI 模型開發安全實務時，以及將 AI 模型整合至所開發的軟體時，可運用 SSDF 的共通詞彙。AI 系統採購者亦可使用 SSDF 用語，在採購流程等情境中，更有效地向 AI 模型生產者及 AI 系統生產者傳達其網路安全要求與需求。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 2：為與 SSDF 1.1 保持一致，本文件採用通用的軟體開發生命週期。鼓勵使用本文件的組織，依其所採用的機器學習專屬生命週期，調整本文件的內容。</p>

SSDF 社群概況並非檢核清單，而是一個起點，供組織規劃與落實以風險為基礎的方法，據以採用涉及 AI 模型的安全軟體開發實務。本文件的內容旨在因應情境調整與客製化，並非所有實務與任務皆適用於所有使用情境。組織應採取以風險為基礎的方法，從自身作為 AI 模型生產者、AI 系統生產者或 AI 系統採購者的角度，判斷哪些實務與任務具相關性、適當性，且能有效緩和對軟體開發實務的威脅。決定採用哪些實務與任務，以及各項要投入多少時間與資源時，應考量風險、成本、可行性與適用性等因素。成本模型可能需要更新，以有效納入 AI 模型開發所固有的成本。隨著組織因應 AI 模型或系統所衍生的新增或提升之能力與風險，以風險為基礎的安全軟體開發方法可能隨時間改變。

生成式 AI 與雙用途基礎模型（dual-use foundation model）在追蹤模型版本控管與血緣（lineage）方面帶來額外挑戰。用於定義模型架構與建置模型二進位檔案的原始碼，適合套用版本控管、血緣追蹤與可重現性的安全軟體工程實務。然而，最終的模型權重僅在模型完成訓練與微調後才確定；也正是從此處開始，資料收集、處理與訓練的各個環節難以全面追蹤。組織應對模型中可完整涵蓋的部分遵循安全軟體開發實務，並在難以取得此類安全保證的階段及對應產出物上，盡可能導入安全實務。組織應記錄未受安全軟體開發實務涵蓋的部分與產出物。

本文件中的實務、任務、建議事項與考量事項，可與其他軟體資產一同整合至持續整合／持續交付（continuous integration/continuous delivery, CI/CD）管線中的機器學習維運（machine learning operations, MLOps）。

本文件所列 SSDF 實務的落實責任，可能由多個組織共同承擔。例如，AI 模型可能由某一組織所生產，並在另一組織所託管的 AI 系統中執行，再由其他組織使用。

在這些情況下，可能會涉及責任共擔模型（shared responsibility model），由 AI 模型生產者、AI 系統生產者與 AI 系統採購者共同承擔責任。AI 系統採購者可與 AI 系統生產者及／或 AI 模型生產者簽訂協議，明確規範各方對每項實務與任務所負的責任，以及各方如何證明其符合該協議的規定。

SSDF 與本文件的限制在於，兩者僅處理網路安全風險管理。AI 系統面臨的風險類型眾多（例如資料隱私、智慧財產權與偏差），組織應將這些風險與網路安全風險一併納入成熟的企業風險管理（Enterprise Risk Management, ERM）計畫中加以管理。NIST 提供下列資源，協助識別與管理其他類型的風險：

- <em>AI Risk Management Framework（AI RMF）</em> [[2](#ref-2)] 及 <em>NIST AI RMF Playbook</em> [[11](#ref-11)]
- <em>Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations</em> [[3](#ref-3)]
- <em>Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile</em> [[12](#ref-12)]
- <em>Towards a Standard for Identifying and Managing Bias in Artificial Intelligence</em> [[4](#ref-4)]
- <em>Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations</em> [[10](#ref-10)]
- <em>NIST Privacy Framework: A Tool for Improving Privacy Through Enterprise Risk Management, Version 1.0</em> [[13](#ref-13)]
- <em>Integrating Cybersecurity and Enterprise Risk Management (ERM)</em> [[14](#ref-14)]

## 3. AI 模型開發之 SSDF 社群概況 {#ssdf-community-profile}

[表 1](#table-1) 定義了 AI 模型開發的 SSDF 社群概況。各欄位的意義如下：

- 「<strong>實務</strong>」欄包含該實務的名稱與唯一識別碼，後接簡要說明，闡述該實務的內容及其效益。

  「<strong>任務</strong>」欄指出執行一項實務時可能需要採取的一個或多個動作。每項任務包含一個唯一識別碼及簡要說明。

  所有實務與任務皆與 SSDF 1.1 版相同，除非明確標註為「修改自 SSDF 1.1」（Modified from SSDF 1.1）或「非 SSDF 1.1 之內容」（Not part of SSDF 1.1）。例如 PW.3 實務「於使用前確認訓練、測試、微調與對齊資料的完整性」（Confirm the Integrity of Training, Testing, Fine-Tuning, and Aligning Data Before Use）及其所有任務。

- 「<strong>優先等級</strong>」欄反映各任務<em>在本文件情境下</em>建議的相對重要性，旨在作為組織自行指派優先等級的起點：
  - <strong>高：</strong>相較於其他任務，對 AI 模型開發安全至關重要
  - <strong>中：</strong>直接支援 AI 模型開發安全
  - <strong>低：</strong>對安全軟體開發有助益，但通常不比其他多數任務重要
- 「<strong>建議、考量與註記（AI 模型開發專屬）</strong>」欄可能包含一個或多個項目，說明應採取之行動，或描述特定任務的額外考量。組織應依循第 2 節所述的以風險為基礎的方法，視需要調整、客製化及省略相關項目。

  每個項目的 ID 開頭為下列之一：

  - 「R」（建議事項：組織應執行的事項）
  - 「C」（考量事項：組織應考慮執行的事項）
  - 「N」（註記：除建議事項與考量事項之外的補充資訊）

  可在任務 ID 後附加 R、C 或 N 標示及其編號，以建立唯一識別碼（例如「PO.1.2.R1」為任務 PO.1.2 的第一項建議事項）。

  請注意，此欄位中若顯示「對 SSDF 1.1 無增補」（No additions to SSDF 1.1），代表本文件並未針對該任務提供 AI 模型開發專屬的建議事項、考量事項或註記。關於該安全開發任務的基準指引，請參閱 SSDF 1.1 版 [[6](#ref-6)]；如需該任務的其他相關資訊，請參閱本文件中的其他參考資料。

- 「<strong>資訊性參考資料</strong>」欄指向（對應）標準、指引及其他內容中的特定部分，這些內容包含要求、建議事項、考量事項，或其他有助於執行特定任務的支援資訊。資訊性參考資料來自以下來源：
  - <em>AI Risk Management Framework 1.0</em> [[2](#ref-2)]。目前已建立多項 AI RMF 與其他指引及標準之間的對照表（crosswalk）；現有的對照表請參閱 [https://airc.nist.gov/AI_RMF_Knowledge_Base/Crosswalks](https://airc.nist.gov/AI_RMF_Knowledge_Base/Crosswalks)。
  - <em>OWASP Top 10 for LLM Applications Version 1.1</em> [[15](#ref-15)]。每個識別碼代表前十大弱點類型之一，亦可能指向該弱點類型的一項個別預防與緩和策略。
  - <em>Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations</em> [[3](#ref-3)]。本報告概述機器學習攻擊階段的主要類型，以及攻擊者的目標、意圖與能力，並提供緩和與管理攻擊後果的相應方法。

NIST 也正在考慮於本文件未來版本中新增一欄實作範例。<strong>實作範例</strong>為一個句子，用以建議完成部分或全部任務的方式。「建議與考量」欄位描述「做什麼」，實作範例則描述「如何做」的選項。若於本文件新增此類範例，將可補充 SSDF 1.1 版中已定義的範例。如需進一步了解如何就額外的資訊性參考資料與實作範例提供意見，請參閱[原文](https://doi.org/10.6028/NIST.SP.800-218A)的「致讀者說明」（Note to Readers）。

<strong>注意：本文件補充 SSDF 1.1 版 [[6](#ref-6)] 既有內容，旨在與其搭配使用，不應單獨使用。</strong>提醒讀者，含 AI 模型之 AI 系統的部署與運作不在本文件範圍內，資料治理與管理生命週期的多數環節亦不在此範圍內。

部分 SSDF 實務與任務的編號並不連續。例如，PW.4 實務包含三項任務：PW.4.1、PW.4.2 與 PW.4.4。PW.4.3 原為 SSDF 1.0 版的任務，於 1.1 版已移至他處，因此該編號未再重複使用。

<Anchor id="table-1" />

<p className="caption"><strong>表 1. AI 模型開發之 SSDF 社群概況</strong></p>

<table>
<thead>
<tr><th style={{minWidth: '11em', backgroundColor: '#0070C0', color: '#ffffff'}}>實務</th><th style={{minWidth: '13em', backgroundColor: '#0070C0', color: '#ffffff'}}>任務</th><th style={{minWidth: '4.5em', backgroundColor: '#0070C0', color: '#ffffff'}}>優先等級</th><th style={{minWidth: '18em', backgroundColor: '#0070C0', color: '#ffffff'}}>建議[R]、考量[C]與註記[N]（AI 模型開發專屬）</th><th style={{minWidth: '8em', backgroundColor: '#0070C0', color: '#ffffff'}}>資訊性參考資料</th></tr>
</thead>
<tbody>
<tr><td colSpan={5} style={{backgroundColor: '#FBE4D5', color: '#1c1e21'}}><strong>準備組織（Prepare the Organization, PO）</strong></td></tr>
<tr><td rowSpan={3} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>定義軟體開發的安全需求（PO.1）：</strong>確保隨時掌握軟體開發的安全需求，以便在整個軟體開發生命週期（SDLC）中納入考量，並因需求資訊可一次蒐集且共享，而將重複作業降至最低。此涵蓋來自內部來源（例如組織的政策、業務目標與風險管理策略）與外部來源（例如適用的法律與法規）的需求。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.1.1：</strong>識別並記錄組織軟體開發基礎設施與流程的所有安全需求，並持續維護這些需求。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>將 AI 模型開發納入軟體開發基礎設施與流程的安全需求中。<br /><strong>R2：</strong>依照網路安全、隱私與可重現性的建議實務，識別並選擇適當的 AI 模型架構與訓練技術。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Map 1.3, 1.5, 1.6</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.1.2：</strong>識別並記錄組織自行開發之軟體須符合的所有安全需求，並持續維護這些需求。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>組織政策應支援組織自行開發軟體在 AI 模型開發安全方面的所有現行需求。這些需求應涵蓋 AI 模型開發、AI 模型維運與資料科學等領域。需求可能來自多種來源，包括法律、法規、合約與標準。<br /><strong>C1：</strong>考慮重複使用或擴充組織既有的資料分類政策與流程。<br /><strong>N1：</strong>AI 模型文件的可能形式包括資料卡、模型卡與系統卡。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 1.1, 1.2, 3.2, 4.1, 5.1, 6.1; Map 1.1</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.1.3：</strong>向所有將提供商用軟體元件供組織自身軟體使用的第三方，傳達相關需求。［修改自 SSDF 1.1］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>將 AI 模型開發安全納入針對第三方軟體元件所傳達的需求中。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Map 4.1, 4.2<br /><strong>OWASP:</strong> LLM05-1</td></tr>
<tr><td rowSpan={3} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>落實角色與職責（PO.2）：</strong>確保組織內外所有參與 SDLC 的人員，皆已準備好在整個 SDLC 過程中執行其與 SDLC 相關的角色與職責。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.2.1：</strong>視需要建立新角色並調整既有角色的職責，以涵蓋 SDLC 的所有環節。定期檢視並維護所定義的角色與職責，並視需要更新。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>在整個 SDLC 過程中，將 AI 模型開發安全納入與 SDLC 相關的角色與職責。這些角色與職責應包括（但不限於）AI 模型開發、AI 模型維運與資料科學。<br /><strong>N1：</strong>涉及 AI 系統生產者、AI 模型生產者及其他第三方供應商的角色與職責，可記載於協議中。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 2.1</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.2.2：</strong>為所有負有促進安全開發相關職責的人員提供角色導向訓練。定期檢視人員的熟練程度與角色導向訓練，並視需要更新訓練內容。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>角色導向訓練應包括了解 AI 模型的網路安全弱點與威脅，以及其可能的緩和措施。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 2.2<br /><strong>OWASP:</strong> LLM04-7</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.2.3：</strong>取得高階管理層或授權官員對安全開發的承諾，並將該承諾傳達給所有負有開發相關角色與職責的人員。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>領導層應對涉及 AI 模型的安全開發實務作出承諾。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 2.3</td></tr>
<tr><td rowSpan={3} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>落實支援性工具鏈（PO.3）：</strong>運用自動化來降低人力投入，並提升整個 SDLC 過程中安全實務的準確性、可重現性、易用性與全面性，同時提供記錄並展示這些實務運用情形的方式。工具鏈與工具可在組織的不同層級（例如全組織或特定專案）使用，並可專門用於 SDLC 的特定環節（例如建置管線）。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.3.1：</strong>指定各工具鏈中為緩和已識別風險而必須或應納入的工具或工具類型，以及工具鏈各元件之間應如何相互整合。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>規劃開發並落實自動化工具鏈，以保護 AI 模型開發並降低人力投入，尤其是在 AI 模型常見的規模下。<br /><strong>N1：</strong>理想情況下，自動化工具鏈將執行與保護 AI 模型開發相關的絕大部分工作。<br /><strong>N2：</strong>關於工具類型的資訊，請參閱 PO.4、PO.5、PS 與 PW。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.1<br /><strong>OWASP:</strong> LLM08</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.3.2：</strong>遵循建議的安全實務來部署、運作與維護工具及工具鏈。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>執行既定計畫，開發並落實自動化工具鏈，以保護 AI 模型開發並降低人力投入，尤其是在 AI 模型常見的規模下。<br /><strong>R2：</strong>根據風險程度，以相應的頻率驗證工具鏈的安全性。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.1<br /><strong>OWASP:</strong> LLM05-3, LLM05-9, LLM08, LLM09</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.3.3：</strong>設定工具，使其產生產出物，以佐證其對組織所定義之安全軟體開發實務的支援。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>N1：</strong><em>產出物</em>是「一項證據」[<a href="#ref-16">16</a>]。<em>證據</em>為「相信或不相信的依據；作為證明或確立真偽之基礎資料」[<a href="#ref-17">17</a>]。產出物提供安全軟體開發實務的紀錄。AI 模型開發特有的產出物範例包括訓練資料集之完整性與來源的證明。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.1</td></tr>
<tr><td rowSpan={2} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>定義並使用軟體安全檢查的準則（PO.4）：</strong>透過定義並使用在開發期間檢查軟體安全性的準則，協助確保 SDLC 所產出的軟體符合組織的期望。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.4.1：</strong>定義軟體安全檢查的準則，並在整個 SDLC 過程中加以追蹤。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>在整個 AI 開發生命週期中（延伸至傳統 SDLC 之外）落實防護機制（guardrails）與其他控制措施。<br /><strong>C1：</strong>對於超出依風險所訂門檻的軟體安全檢查，考慮要求由人為介入（human-in-the-loop）進行審查與核准。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.3, 2.7; Manage 1.1<br /><strong>OWASP:</strong> LLM01-2</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.4.2：</strong>落實流程、機制等，以蒐集並保護支援該準則所需的資訊。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>低</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>對 SSDF 1.1 無增補</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.3, 2.7; Manage 1.1<br /><strong>OWASP:</strong> LLM01-2</td></tr>
<tr><td rowSpan={3} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>落實並維護安全的軟體開發環境（PO.5）：</strong>確保軟體開發環境的所有元件皆受到嚴密保護，免於內部與外部威脅，以防止環境或其中所開發或維護之軟體遭到入侵。軟體開發環境的範例包括開發、AI 模型訓練、建置、測試與發行等環境。［修改自 SSDF 1.1］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.5.1：</strong>分隔並保護軟體開發所涉及的各個環境。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>C1：</strong>在可行範圍內，考慮將各執行環境彼此分隔，例如隔離、區隔、圍堵、經由 API 存取或其他方式。<br /><strong>R1：</strong>於模型開發期間，監控、追蹤並限制 AI 模型使用者的資源使用量與使用速率。<br /><strong>R2：</strong>AI 模型開發期間所使用的敏感資料（包括正式環境資料），僅能儲存於組織核准的環境，以及這些環境內經核准的位置。<br /><strong>R3：</strong>依最小權限原則保護環境中的所有訓練管線、模型註冊表（model registry）及其他元件。<br /><strong>R4：</strong>持續監控管線中與訓練相關的活動，以及模型註冊表中的模型變更。<br /><strong>R5：</strong>遵循建議實務以安全地設定各個環境。<br /><strong>R6：</strong>持續監控各環境是否存在明文機密資訊（secrets）。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM01-1, LLM01-4, LLM04, LLM08, LLM10</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.5.2：</strong>採用以風險為基礎的方法，保護並強化用於執行開發任務的開發端點（供軟體設計人員、開發人員、測試人員、建置人員等使用的端點）。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>對 SSDF 1.1 無增補</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM01-1, LLM05-3, LLM05-9, LLM08</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PO.5.3：</strong>持續監控軟體開發環境中的軟體執行效能與行為，以識別潛在的可疑活動及其他問題。［非 SSDF 1.1 之內容］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>對所有承載 AI 模型或相關資源（例如模型 API、權重、組態參數、訓練資料集）的開發環境元件，執行持續性的安全監控。<br /><strong>R2：</strong>當偵測到涉及 AI 模型的活動超過風險門檻或另有值得進一步調查之情形時，持續監控與分析工具應產生警示。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.4<br /><strong>OWASP:</strong> LLM03-7, LLM04, LLM05-8, LLM09, LLM10</td></tr>
<tr><td colSpan={5} style={{backgroundColor: '#FBE4D5', color: '#1c1e21'}}><strong>保護軟體（Protect Software, PS）</strong></td></tr>
<tr><td rowSpan={3} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>保護所有形式的程式碼與資料，免於未經授權的存取與竄改（PS.1）：</strong>協助防止程式碼與資料遭到未經授權變更（無論是無意或蓄意），以免此類變更規避或抵銷軟體預期的安全特性。對於並非預期供公開存取的程式碼與資料，此舉有助於防止軟體遭竊，並可能使攻擊者更難找出軟體中的弱點，或須耗費更多時間才能找出。［修改自 SSDF 1.1］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PS.1.1：</strong>依最小權限原則儲存所有形式的程式碼——包括原始碼、可執行碼與組態即程式碼（Configuration-as-Code）——使僅有經授權的人員、工具、服務等能夠存取。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>安全的程式碼儲存應涵蓋 AI 模型、模型權重、管線、獎勵模型，以及其他任何需要保護其機密性、完整性和／或可用性的 AI 模型元素。這些元素不一定要儲存於同一處或透過同一類型的機制儲存。<br /><strong>R2：</strong>遵循最小權限原則，將對 AI 模型與模型元素的直接存取降至最低，無論其儲存或執行於何處。<br /><strong>R3：</strong>將獎勵模型與 AI 模型及資料分開儲存。<br /><strong>R4：</strong>僅允許對模型權重進行間接存取。<br /><strong>C1：</strong>考慮完全禁止人員存取模型權重。<br /><strong>C2：</strong>考慮要求所有 AI 模型開發僅在組織核准的環境內進行。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM10</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PS.1.2：</strong>保護所有訓練、測試、微調與對齊資料，免於未經授權的存取與修改。［非 SSDF 1.1 之內容］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>持續監控訓練、測試、微調與對齊資料的機密性（僅限非公開資料）與完整性。<br /><strong>C1：</strong>若可行，考慮安全地儲存訓練、測試、微調與對齊資料，以供日後使用與參考。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM03, LLM06, LLM10</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PS.1.3：</strong>保護所有模型權重與組態參數資料，免於未經授權的存取與修改。［非 SSDF 1.1 之內容］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>將模型權重及組態參數，與訓練、測試、微調與對齊資料分開存放。<br /><strong>R2：</strong>持續監控模型權重與組態參數的機密性（僅限封閉模型）與完整性。<br /><strong>R3：</strong>遵循最小權限原則，於開發期間限制對 AI 模型權重、組態參數與服務的存取。<br /><strong>R4：</strong>針對模型權重，指定並落實與風險程度相稱的額外網路安全實務，例如加密、密碼雜湊、數位簽章、多方授權與實體隔離（air-gapped）環境。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM10</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>提供驗證軟體釋出完整性的機制（PS.2）：</strong>協助軟體採購者確認所取得的軟體為真實可信且未遭竄改。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PS.2.1：</strong>向軟體採購者提供軟體完整性驗證資訊。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>為 AI 模型及其元件、產出物與文件產生並提供密碼雜湊或數位簽章。<br /><strong>R2：</strong>為 AI 模型的變更提供數位簽章。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM05-6</td></tr>
<tr><td rowSpan={2} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>封存並保護各個軟體釋出版本（PS.3）：</strong>保存軟體釋出版本，以協助識別、分析並消除軟體釋出後所發現的弱點。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PS.3.1：</strong>安全地封存各個軟體釋出版本所須保留的必要檔案與支援資料（例如完整性驗證資訊、來源資料）。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>低</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>對支援資料集建立與模型訓練的基礎設施工具（例如預處理、轉換、蒐集）執行版本控管與追蹤。<br /><strong>R2：</strong>在所保留的資訊中，納入說明選擇該 AI 模型之理由的文件。<br /><strong>R3：</strong>納入整個訓練過程的說明文件，例如資料預處理與模型架構。<br /><strong>N1：</strong>此時可能需要將 AI 模型及其元件納入組織的資產清冊。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM10</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PS.3.2：</strong>蒐集、保護、維護並共享各個軟體釋出版本所有元件的來源資料（例如記載於軟體物料清單［SBOM］中，或透過軟體產出物供應鏈等級［SLSA］）。［修改自 SSDF 1.1］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>追蹤 AI 模型及其元件與衍生物的來源，包括用於建置該模型的訓練函式庫、框架與管線。<br /><strong>R2：</strong>追蹤以敏感資料（例如支付卡資料、受保護的健康資訊及其他類型的個人可識別資訊）訓練的 AI 模型，並判斷是否應將對這些模型的存取，限制於已可存取該訓練用敏感資料的人員。<br /><strong>C1：</strong>考慮揭露 AI 模型所使用之訓練、測試、微調與對齊資料的來源。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM03-1, LLM05-4, LLM05-5, LLM10</td></tr>
<tr><td colSpan={5} style={{backgroundColor: '#FBE4D5', color: '#1c1e21'}}><strong>產出受妥善保護的軟體（Produce Well-Secured Software, PW）</strong></td></tr>
<tr><td rowSpan={3} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>設計軟體以符合安全需求並緩和安全風險（PW.1）：</strong>識別並評估軟體的安全需求；判斷軟體在運作期間可能面臨哪些安全風險，以及軟體的設計與架構應如何緩和這些風險；並對以風險為基礎的分析顯示應放寬或豁免安全需求的任何情況提出正當理由。在軟體設計階段處理安全需求與風險（安全設計，secure by design），是提升軟體安全性的關鍵，也有助於提升開發效率。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.1.1：</strong>運用各種形式的風險建模——例如威脅建模、攻擊建模或攻擊面盤點——以協助評估軟體的安全風險。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>在風險建模中納入相關的 AI 模型特有弱點與威脅類型。此類弱點與威脅類型的範例包括：訓練資料投毒、輸入與輸出中的惡意程式碼或其他不當內容、對抗式 prompt 所引發的阻斷服務狀況、供應鏈攻擊、未經授權的資訊揭露、AI 模型權重遭竊，以及資料管線的組態錯誤。[<a href="#ref-3">3</a>]<br /><strong>C1：</strong>考慮於 AI 模型釋出後，針對未來的 AI 模型版本與衍生物定期更新風險建模。<br /><strong>C2：</strong>進行風險建模時，考慮確認 AI 模型並未處於在無人為介入的情況下作出重大安全決策的關鍵路徑上。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 4.1, 4.2; Map 5.1; Measure 1.1; Manage 1.2, 1.3<br /><strong>OWASP:</strong> LLM01, LLM02, LLM03, LLM04, LLM05, LLM06, LLM07, LLM08, LLM09, LLM10</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.1.2：</strong>追蹤並維護軟體的安全需求、風險與設計決策。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>對 SSDF 1.1 無增補</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 4.1, 4.2; Map 2.1, 2.2, 2.3, 3.2, 3.3, 4.1, 4.2, 5.2; Manage 1.2, 1.3, 1.4</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.1.3：</strong>在適當情況下，內建對使用標準化安全功能與服務的支援（例如使軟體能與既有的日誌管理、身分管理、存取控制與弱點管理系統整合），而非自行建立專屬的安全功能與服務實作。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>對 SSDF 1.1 無增補</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}></td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>審查軟體設計以驗證是否符合安全需求與風險資訊（PW.2）：</strong>協助確保軟體符合安全需求，並妥善處理已識別的風險資訊。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.2.1：</strong>由 1) 未參與設計的合格人員（一人或多人），以及 2) 於工具鏈中建立的自動化流程，審查軟體設計，以確認並強制其符合所有安全需求，且妥善處理已識別的風險資訊。［修改自 SSDF 1.1］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>對 SSDF 1.1 無增補</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.7; Manage 1.1</td></tr>
<tr><td rowSpan={3} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>於使用前確認訓練、測試、微調與對齊資料的完整性（PW.3）：</strong>防止可能對 AI 模型網路安全產生負面影響的資料，被納入 AI 模型的訓練、測試、微調與對齊過程中使用。［非 SSDF 1.1 之內容］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.3.1：</strong>在將資料用於 AI 模型訓練、測試、微調或對齊之前，分析其是否有資料投毒、偏差、同質性與竄改的跡象，並視需要緩和相關風險。［非 SSDF 1.1 之內容］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>於使用前驗證訓練、測試、微調與對齊資料的來源（若已知）與完整性。<br /><strong>R2：</strong>選擇並套用適當的方法來分析與變更 AI 模型的訓練、測試、微調與對齊資料。方法範例包括異常偵測、偏差偵測、資料清理、資料策展、資料過濾、資料淨化、事實查核與雜訊降低。<br /><strong>C1：</strong>考慮運用人為介入（human-in-the-loop）來檢視資料，例如採用探索式資料分析技術 [<a href="#ref-18">18</a>]。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.1; Manage 1.2, 1.3<br /><strong>OWASP:</strong> LLM03, LLM06</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.3.2：</strong>追蹤 AI 模型所使用之所有訓練、測試、微調與對齊資料的來源（若已知），並記錄哪些資料的來源未知。［非 SSDF 1.1 之內容］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>N1：</strong>由於來源未必已知，並非所有情況都能進行來源驗證。然而，就安全目的而言，盡可能追蹤並驗證來源，以及記錄來源未知的情形，仍有助益。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.1<br /><strong>OWASP:</strong> LLM03-1<br /><strong>Adv ML</strong></td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.3.3：</strong>在訓練與測試資料中納入對抗式樣本，以強化對攻擊的預防。［非 SSDF 1.1 之內容］</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>使用一套流程與相應的控制措施測試對抗式樣本，並對訓練與測試用途設置適當的防護機制。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM03-6, LLM05-7<br /><strong>Adv ML</strong></td></tr>
<tr><td rowSpan={3} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>可行時再利用已妥善保護的現有軟體，而非重複建置相同功能（PW.4）：</strong>藉由重複使用已檢查過其安全態勢的軟體模組與服務，降低軟體開發成本、加速開發，並減少為軟體引入額外安全弱點的可能性。對於實作安全功能的軟體（例如密碼模組與協定），此點尤為重要。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.4.1：</strong>自商用、開放原始碼及其他第三方開發者取得並維護妥善保護的軟體元件（例如軟體函式庫、模組、中介軟體、框架），供組織的軟體使用。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>C1：</strong>考慮使用既有的 AI 模型，而非建立新的模型。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM05</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.4.2：</strong>依循 SDLC 流程，於內部建立並維護妥善保護的軟體元件，以因應第三方軟體元件無法更妥善滿足的常見內部軟體開發需求。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>低</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>對 SSDF 1.1 無增補</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}></td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.4.4：</strong>驗證所取得的商用、開放原始碼及所有其他第三方軟體元件，在其整個生命週期中皆符合組織所定義的需求。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>於使用前，驗證既有 AI 模型或任何其他所取得之 AI 元件——包括訓練、測試、微調與對齊資料集；獎勵模型；調適層；以及組態參數——的完整性、來源與安全性。<br /><strong>R2：</strong>於使用前，掃描並徹底測試所取得的 AI 模型及其元件，檢查是否存在弱點與惡意內容。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>OWASP:</strong> LLM05-2, LLM05-6<br /><strong>Adv ML</strong></td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>遵循安全程式碼撰寫實務以建立原始碼（PW.5）：</strong>減少軟體中的安全弱點數量，並藉由將原始碼建立期間所引入的弱點（即達到或超過組織所定義弱點嚴重性準則者）降至最低，以降低成本。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.5.1：</strong>遵循所有適合開發語言與環境的安全程式碼撰寫實務，以符合組織的需求。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>擴充安全程式碼撰寫實務，以納入 AI 技術特有的考量。<br /><strong>R2：</strong>謹慎撰寫輸入（包括 prompt 與使用者資料）與輸出的處理程式碼。所有輸入與輸出都應在 AI 模型的情境中加以記錄、分析與驗證，並將有問題者淨化或捨棄。<br /><strong>R3：</strong>對輸入與輸出編碼，以防止未經授權程式碼的執行。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Manage 1.2, 1.3, 1.4<br /><strong>OWASP:</strong> LLM01, LLM02, LLM04-1, LLM06, LLM07, LLM09-9, LLM10</td></tr>
<tr><td rowSpan={2} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>設定編譯、直譯與建置流程以提升可執行檔安全性（PW.6）：</strong>在測試進行之前消除弱點，以減少軟體中的安全弱點數量並降低成本。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.6.1：</strong>使用具備提升可執行檔安全性功能的編譯器、直譯器與建置工具。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>低</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>C1：</strong>考慮使用安全的模型序列化機制，以減少或消除引入惡意內容的途徑。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}></td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.6.2：</strong>判斷應使用哪些編譯器、直譯器與建置工具功能，以及各項應如何設定，然後套用並使用經核准的組態。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>低</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>C1：</strong>考慮記錄編譯器、直譯器與建置工具的版本與功能，作為來源追蹤的一部分。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}></td></tr>
<tr><td rowSpan={2} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>審查與／或分析人類可讀程式碼，以識別弱點並驗證是否符合安全需求（PW.7）：</strong>協助識別弱點，以便在軟體釋出前予以修正，防止遭到利用。運用自動化方法可降低偵測弱點所需的人力與資源。人類可讀程式碼包括原始碼、指令碼，以及組織認定為人類可讀的任何其他形式程式碼。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.7.1：</strong>依組織所定義，判斷是否應採用程式碼<em>審查</em>（由人直接檢視程式碼以找出問題）與／或程式碼<em>分析</em>（使用工具找出程式碼中的問題，可以完全自動化，也可以與人搭配）。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>程式碼審查與分析的政策或指引，應涵蓋 AI 模型及其他相關元件的程式碼。<br /><strong>C1：</strong>除了測試 AI 模型之外，考慮掃描 AI 模型程式碼。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}></td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.7.2：</strong>依組織的安全程式碼撰寫標準執行程式碼審查與／或程式碼分析，並在開發團隊的工作流程或問題追蹤系統中，記錄並分級處置所有已發現的問題與建議的修補措施。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>依組織的程式碼審查與分析政策或指引，掃描所有 AI 模型，檢查是否存在惡意軟體、弱點、後門及其他安全問題。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.3, 2.7; Manage 1.1, 1.2, 1.3, 1.4<br /><strong>OWASP:</strong> LLM03-7d, LLM07-4</td></tr>
<tr><td rowSpan={2} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>測試可執行程式碼，以識別弱點並驗證是否符合安全需求（PW.8）：</strong>協助識別弱點，以便在軟體釋出前予以修正，防止遭到利用。運用自動化方法可降低偵測弱點所需的人力與資源，並提升可追溯性與可重複性。可執行程式碼包括二進位檔、直接執行的位元組碼與原始碼，以及組織認定為可執行的任何其他形式程式碼。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.8.1：</strong>判斷是否應進行可執行程式碼測試，以找出先前的審查、分析或測試未識別的弱點；若是，則判斷應採用哪些類型的測試。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>將 AI 模型納入程式碼測試政策與指引。可用於 AI 模型的程式碼測試形式有數種，包括單元測試、整合測試、滲透測試、紅隊演練、使用情境測試與對抗式測試。<br /><strong>C1：</strong>在可行情況下，考慮於開發管線中將測試自動化，作為迴歸測試的一部分。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}></td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.8.2：</strong>界定測試範圍、設計測試、執行測試並記錄結果，包括在開發團隊的工作流程或問題追蹤系統中，記錄並分級處置所有已發現的問題與建議的修補措施。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>依組織的程式碼測試政策或指引，測試所有 AI 模型是否存在弱點。<br /><strong>R2：</strong>當 AI 模型重新訓練，或新增資料來源時，重新測試 AI 模型。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.2, 2.3, 2.7; Manage 1.1, 1.2, 1.3, 1.4<br /><strong>OWASP:</strong> LLM03-7d, LLM05-7, LLM07-4</td></tr>
<tr><td rowSpan={2} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>設定軟體，使其預設即採用安全設定（PW.9）：</strong>協助在安裝時提升軟體的安全性，降低軟體以安全性薄弱設定部署、進而面臨較高遭入侵風險的可能性。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.9.1：</strong>藉由決定如何設定每一項影響安全或與安全相關的設定，以定義安全基準，使預設設定為安全，且不致削弱平台、網路基礎設施或服務所提供的安全功能。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>對 SSDF 1.1 無增補</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.7</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>PW.9.2：</strong>套用預設設定（若適用，則為多組預設設定），並記錄每一項設定，供軟體管理者使用。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>N1：</strong>記錄設定可於流程中較早階段執行，例如在定義安全基準時（參見 PW.9.1）。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Measure 2.7; Manage 1.2, 1.3, 1.4</td></tr>
<tr><td colSpan={5} style={{backgroundColor: '#FBE4D5', color: '#1c1e21'}}><strong>回應弱點（Respond to Vulnerabilities, RV）</strong></td></tr>
<tr><td rowSpan={3} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>持續識別並確認弱點（RV.1）：</strong>協助更快識別弱點，以便依風險更快予以修補，縮短攻擊者可乘之機的時間窗。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>RV.1.1：</strong>自軟體採購者、使用者與公開來源，蒐集有關軟體及其所使用第三方元件之潛在弱點的資訊，並調查所有可信的通報。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>記錄、監控並分析 AI 模型的所有輸入與輸出，以偵測可能的安全與效能問題（參見 PO.5.3）。<br /><strong>R2：</strong>讓 AI 模型的使用者知悉通報潛在安全與效能問題的機制。<br /><strong>N1：</strong>在此情境中，「使用者」是指正在使用某 AI 模型的 AI 系統生產者與採購者。<br /><strong>R3：</strong>監控弱點與事件資料庫，以取得與 AI 相關疑慮的資訊，包括與用於建置 AI 模型的機器學習框架與函式庫相關的疑慮。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 4.3, 5.1, 6.1, 6.2; Measure 1.2, 2.4, 2.5, 2.7, 3.1, 3.2, 3.3; Manage 4.1<br /><strong>OWASP:</strong> LLM03-7a, LLM09, LLM10</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>RV.1.2：</strong>審查、分析與／或測試軟體的程式碼，以識別或確認先前未偵測到之弱點的存在。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>頻繁掃描並測試 AI 模型，以識別先前未偵測到的弱點。<br /><strong>R2：</strong>持續性的掃描與測試主要依賴自動化，並視需要納入人為介入（human-in-the-loop）。<br /><strong>R3：</strong>定期對 AI 模型進行稽核。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 4.3; Measure 1.3, 2.4, 2.7, 3.1; Manage 4.1<br /><strong>OWASP:</strong> LLM03-7b, LLM03-7d</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>RV.1.3：</strong>制定處理弱點揭露與修補的政策，並落實支援該政策所需的角色、職責與流程。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>將 AI 模型弱點納入組織的弱點揭露與修補政策。<br /><strong>R2：</strong>讓 AI 模型的使用者知悉 AI 模型的固有限制，以及如何通報所遭遇的任何網路安全問題。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 4.3, 5.1, 6.1; Measure 3.1, 3.3; Manage 4.3</td></tr>
<tr><td rowSpan={2} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>評估、排定優先順序並修補弱點（RV.2）：</strong>協助確保依風險修補弱點，以縮短攻擊者可乘之機的時間窗。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>RV.2.1：</strong>分析每一項弱點，以蒐集有關風險的充分資訊，據以規劃其修補或其他風險回應。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>N1：</strong>此可能包括深入分析生成式 AI 與雙用途基礎模型的輸入與輸出，以偵測是否有偏離正常行為的情形。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 4.3, 5.1, 6.1; Measure 2.7, 3.1; Manage 1.2, 2.3, 4.1<br /><strong>Adv ML</strong></td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>RV.2.2：</strong>規劃並落實針對弱點的風險回應。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>高</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>R1：</strong>AI 模型的風險回應應考量重建模型可能所需的時間與費用。<br /><strong>R2：</strong>建立並落實準則與流程，以決定何時停止使用某 AI 模型，以及何時回復（roll back）至先前版本及其元件。<br /><strong>C1：</strong>考慮預作準備，以便隨時停止使用某 AI 模型，並在該 AI 模型的風險獲得充分處理前，透過其他方式維持運作。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 5.1, 5.2, 6.1; Measure 3.3; Manage 1.3, 2.1, 2.3, 2.4, 4.1</td></tr>
<tr><td rowSpan={4} data-span="once" style={{verticalAlign: 'top', backgroundColor: '#F2F2F2', color: '#1c1e21'}}><strong>分析弱點以識別其根本原因（RV.3）：</strong>協助降低未來弱點發生的頻率。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>RV.3.1：</strong>分析已識別的弱點，以判斷其根本原因。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>N1：</strong>事後審查訓練、測試、微調與對齊資料的能力，有助於識別部分根本原因。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 5.1, 6.1; Measure 2.7, 3.1; Manage 2.3, 4.1</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>RV.3.2：</strong>持續分析根本原因以識別模式，例如某項安全程式碼撰寫實務未被一致地遵循。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>對 SSDF 1.1 無增補</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 5.1, 6.1; Measure 2.7, 3.1; Manage 4.1, 4.3</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>RV.3.3：</strong>檢視軟體是否有類似弱點，以根除整類弱點，並主動修正，而非等待外部通報。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>對 SSDF 1.1 無增補</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 5.1, 5.2, 6.1; Measure 2.7, 3.1; Manage 4.1, 4.2, 4.3</td></tr>
<tr><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>RV.3.4：</strong>檢視 SDLC 流程，並在適當時更新，以防止根本原因在軟體更新或新建立之軟體中再次發生（或降低其再次發生的可能性）。</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>中</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}>對 SSDF 1.1 無增補</td><td style={{verticalAlign: 'top', backgroundColor: '#ffffff', color: '#1c1e21'}}><strong>AI RMF:</strong> Govern 5.2, 6.1; Measure 2.7, 3.1; Manage 4.2, 4.3</td></tr>
</tbody>
</table>

## 參考資料 {#references}

<Anchor id="ref-1" />

[1] Executive Order 14110 (2023) Safe, Secure, and Trustworthy Development and Use of Artificial Intelligence. (The White House, Washington, DC), DCPD-202300949, October 30, 2023. Available at [https://www.govinfo.gov/app/details/DCPD-202300949](https://www.govinfo.gov/app/details/DCPD-202300949) [譯註 1]

譯註 1：原文標示為「October 30, 2022」，惟該行政命令係於 2023 年 10 月 30 日發布，研判為誤植，本譯本逕予更正。

<Anchor id="ref-2" />

[2] National Institute of Standards and Technology (2023) Artificial Intelligence Risk Management Framework (AI RMF 1.0). (National Institute of Standards and Technology, Gaithersburg, MD) NIST Artificial Intelligence (AI) Report, NIST AI 100-1. [https://doi.org/10.6028/NIST.AI.100-1](https://doi.org/10.6028/NIST.AI.100-1)

<Anchor id="ref-3" />

[3] Vassilev A, Oprea A, Fordyce A, Anderson H (2024) Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations. (National Institute of Standards and Technology, Gaithersburg, MD) NIST Artificial Intelligence (AI) Report, NIST AI 100-2e2023. [https://doi.org/10.6028/NIST.AI.100-2e2023](https://doi.org/10.6028/NIST.AI.100-2e2023)

<Anchor id="ref-4" />

[4] Schwartz R, Vassilev A, Greene K, Perine L, Burt A, Hall P (2022) Towards a Standard for Identifying and Managing Bias in Artificial Intelligence. (National Institute of Standards and Technology, Gaithersburg, MD), NIST Special Publication (SP) 1270. [https://doi.org/10.6028/NIST.SP.1270](https://doi.org/10.6028/NIST.SP.1270)

<Anchor id="ref-5" />

[5] NIST (2024) Dioptra. (National Institute of Standards and Technology, Gaithersburg, MD.) Available at [https://pages.nist.gov/dioptra/](https://pages.nist.gov/dioptra/)

<Anchor id="ref-6" />

[6] Souppaya MP, Scarfone KA, Dodson DF (2022) Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities. (National Institute of Standards and Technology, Gaithersburg, MD), NIST Special Publication (SP) 800-218. [https://doi.org/10.6028/NIST.SP.800-218](https://doi.org/10.6028/NIST.SP.800-218)

<Anchor id="ref-7" />

[7] Executive Order 14028 (2021) Improving the Nation’s Cybersecurity. (The White House, Washington, DC), DCPD-202100401, May 12, 2021. Available at [https://www.govinfo.gov/app/details/DCPD-202100401](https://www.govinfo.gov/app/details/DCPD-202100401)

<Anchor id="ref-8" />

[8] National Institute of Standards and Technology (2024) The NIST Cybersecurity Framework (CSF) 2.0 (National Institute of Standards and Technology, Gaithersburg, MD). [https://doi.org/10.6028/NIST.CSWP.29](https://doi.org/10.6028/NIST.CSWP.29)

<Anchor id="ref-9" />

[9] Joint Task Force (2020) Security and Privacy Controls for Information Systems and Organizations. (National Institute of Standards and Technology, Gaithersburg, MD), NIST Special Publication (SP) 800-53, Rev. 5. Includes updates as of December 10, 2020. [https://doi.org/10.6028/NIST.SP.800-53r5](https://doi.org/10.6028/NIST.SP.800-53r5)

<Anchor id="ref-10" />

[10] Boyens JM, Smith AM, Bartol N, Winkler K, Holbrook A, Fallon M (2022) Cybersecurity Supply Chain Risk Management Practices for Systems and Organizations. (National Institute of Standards and Technology, Gaithersburg, MD), NIST Special Publication (SP) 800-161r1. [https://doi.org/10.6028/NIST.SP.800-161r1](https://doi.org/10.6028/NIST.SP.800-161r1)

<Anchor id="ref-11" />

[11] NIST (2023) NIST AI RMF Playbook. (National Institute of Standards and Technology, Gaithersburg, MD.) Available at [https://airc.nist.gov/AI_RMF_Knowledge_Base/Playbook](https://airc.nist.gov/AI_RMF_Knowledge_Base/Playbook)

<Anchor id="ref-12" />

[12] National Institute of Standards and Technology (2024) Artificial Intelligence Risk Management Framework: Generative Artificial Intelligence Profile. (National Institute of Standards and Technology, Gaithersburg, MD), NIST Artificial Intelligence (AI) Report, NIST AI 600-1. Available at [https://airc.nist.gov/docs/NIST.AI.600-1.GenAI-Profile.ipd.pdf](https://airc.nist.gov/docs/NIST.AI.600-1.GenAI-Profile.ipd.pdf)

<Anchor id="ref-13" />

[13] National Institute of Standards and Technology (2020) NIST Privacy Framework: A Tool for Improving Privacy Through Enterprise Risk Management, Version 1.0. (National Institute of Standards and Technology, Gaithersburg, MD), NIST Cybersecurity White Paper (CSWP) NIST CSWP 10. [https://doi.org/10.6028/NIST.CSWP.10](https://doi.org/10.6028/NIST.CSWP.10)

<Anchor id="ref-14" />

[14] Stine KM, Quinn SD, Witte GA, Gardner RK (2020) Integrating Cybersecurity and Enterprise Risk Management (ERM). (National Institute of Standards and Technology, Gaithersburg, MD), NIST Interagency or Internal Report (IR) 8286. [https://doi.org/10.6028/NIST.IR.8286](https://doi.org/10.6028/NIST.IR.8286)

<Anchor id="ref-15" />

[15] OWASP (2023) OWASP Top 10 for LLM Applications Version 1.1. Available at [https://llmtop10.com](https://llmtop10.com)

<Anchor id="ref-16" />

[16] Waltermire DA, Scarfone KA, Casipe M (2011) Specification for the Open Checklist Interactive Language (OCIL) Version 2.0. (National Institute of Standards and Technology, Gaithersburg, MD), NIST Interagency or Internal Report (IR) 7692. [https://doi.org/10.6028/NIST.IR.7692](https://doi.org/10.6028/NIST.IR.7692)

<Anchor id="ref-17" />

[17] Ross RS, McEvilley M, Winstead M (2022) Engineering Trustworthy Secure Systems. (National Institute of Standards and Technology, Gaithersburg, MD), NIST Special Publication (SP) NIST SP 800-160v1r1. [https://doi.org/10.6028/NIST.SP.800-160v1r1](https://doi.org/10.6028/NIST.SP.800-160v1r1)

<Anchor id="ref-18" />

[18] NIST/SEMATECH (2012) What is EDA? <em>Engineering Statistics Handbook</em>, eds Croarkin C, Tobias P (National Institute of Standards and Technology, Gaithersburg, MD), Section 1.1.1. Available at [https://www.itl.nist.gov/div898/handbook/eda/section1/eda11.htm](https://www.itl.nist.gov/div898/handbook/eda/section1/eda11.htm)

<Anchor id="ref-19" />

[19] Reznik L (2022) Intelligent Security Systems: How Artificial Intelligence, Machine Learning and Data Science Work For and Against Computer Security. (Wiley-IEEE Press.) Available at [https://ieeexplore.ieee.org/book/9562694](https://ieeexplore.ieee.org/book/9562694)

## 附錄 A 詞彙表 {#glossary}

<Anchor id="gl-artificial-intelligence" />

<strong>人工智慧（artificial intelligence）</strong>  
以機器為基礎的系統，可針對一組由人類定義的目標，做出影響真實或虛擬環境的預測、建議或決策。[[1](#ref-1)]

<Anchor id="gl-ai-model" />

<strong>人工智慧模型（artificial intelligence model）</strong>  
資訊系統中實作 AI 技術的元件，使用運算、統計或機器學習技術，從一組給定的輸入產生輸出。[[1](#ref-1)]

<Anchor id="gl-ai-red-teaming" />

<strong>人工智慧紅隊演練（artificial intelligence red-teaming）</strong>  
一種結構化的測試工作，用於發現 AI 系統中的瑕疵與弱點，通常在受控環境中進行，並與 AI 開發者協作執行。[[1](#ref-1)]

<Anchor id="gl-ai-system" />

<strong>人工智慧系統（artificial intelligence system）</strong>  
任何全部或部分使用 AI 運作的資料系統、軟體、硬體、應用程式、工具或公用程式。[[1](#ref-1)]

<Anchor id="gl-data-science" />

<strong>資料科學（data science）</strong>  
結合領域專業知識、程式設計技能，以及數學與統計知識，以從資料中萃取有意義洞察的領域。[[19](#ref-19)]

<Anchor id="gl-dual-use-foundation-model" />

<strong>雙用途基礎模型（dual-use foundation model）</strong>  
一種 AI 模型，其特性為：以廣泛資料訓練；通常採用自監督學習；包含至少數百億個參數；可應用於各種廣泛情境；且在執行對安全、國家經濟安全、國家公共衛生或公共安全（或上述任何組合）構成嚴重風險的任務時，展現出高水準的效能，或可輕易被修改以展現此類效能，例如：

<p style={{paddingLeft: '2em'}}>(i) 大幅降低非專家設計、合成、取得或使用化學、生物、放射性或核子（CBRN）武器的進入門檻；</p>

<p style={{paddingLeft: '2em'}}>(ii) 透過針對廣泛潛在網路攻擊目標的自動化弱點發掘與利用，達成強大的攻擊性網路作戰能力；或</p>

<p style={{paddingLeft: '2em'}}>(iii) 透過欺騙或混淆手段，使其得以規避人類控制或監督。</p>

即使這類模型在提供給終端使用者時，附帶試圖防止使用者利用相關不安全能力的技術防護措施，仍符合本定義。[[1](#ref-1)]

<Anchor id="gl-generative-ai" />

<strong>生成式 AI（generative artificial intelligence）</strong>  
模擬輸入資料之結構與特徵，以生成衍生合成內容的 AI 模型類別。其可包含影像、影片、音訊、文字及其他數位內容。[[1](#ref-1)]

<Anchor id="gl-model-weight" />

<strong>模型權重（model weight）</strong>  
AI 模型中的數值參數，協助決定模型對輸入所產生的輸出。[[1](#ref-1)]

<Anchor id="gl-provenance" />

<strong>來源（provenance）</strong>  
與指定資料之起源或出處相關的詮釋資料（metadata）。[[13](#ref-13)]
