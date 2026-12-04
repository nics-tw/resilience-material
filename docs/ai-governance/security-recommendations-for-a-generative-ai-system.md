---
description: "法國 ANSSI 生成式 AI 系統安全建議（ANSSI-PA-102）中文譯本，說明生成式 AI 的攻擊情境，並針對訓練、部署與營運階段提出資安防護措施。"
---

# 法國 ANSSI 生成式 AI 系統安全建議

> 本文翻譯自：法國國家資訊系統安全局（ANSSI）發布 Security recommendations for a generative AI system（ANSSI-PA-102，Version 1.0，2024 年 4 月 29 日）  
> 原文連結：https://cyber.gouv.fr/en/publications/security-recommendations-generative-ai-system  
> 翻譯日期：2026-11-23
>
> 授權：原文為法國國家資訊系統安全局（ANSSI）之原創作品，以法國 Etalab「開放授權 2.0 版」（Open Licence v2.0）釋出；本譯文依該授權條款翻譯及改作，非 ANSSI 官方譯本。  
> 更動：未收錄原文之封面、版本更動紀錄及目次；建議清單（Recommendation List）之頁碼改以網頁連結呈現。
>
> 本譯文係譯自 ANSSI 發布之英文版（該英文版為法文原版《Recommandations de sécurité pour un système d'IA générative》）。各版本或譯文與原文如有歧異，一概以法文原版為唯一準據。

## 文件資訊

:::note[警告]

本文件由法國國家網路安全局（Agence nationale de la sécurité des systèmes d'information, ANSSI）編撰，標題為<strong>《生成式 AI 系統安全建議》</strong>，可於 [cyber.gouv.fr/en](https://cyber.gouv.fr/en/publications) 自由取閱。

本文件為 ANSSI 之原創著作，採用 Etalab 專案小組發布之 Open Licence v2.0 授權條款。

依據 Open Licence v2.0，本文件可供自由再利用，惟須註明出處（來源及最後更新日期）。所稱再利用，係指傳播、散布、再散布、出版、傳輸、重製、複製、改作、修改、擷取、轉化及使用之權利，包含用於商業目的。

本文件所載建議依現狀提供，且涵蓋發布時已知之威脅。鑑於資訊系統之多樣性，ANSSI 無法保證這些建議可直接適用於特定資訊系統。下列建議應先由系統管理員及／或資安主管確認後，再付諸施行。

本文件為法文原版<strong>《Recommandations de sécurité pour un système d'IA générative》[[29](#ref-29)]</strong> 之非官方參考譯本，原始文件可於 [cyber.gouv.fr](https://cyber.gouv.fr/publications) 取得。若兩份文件內容有所牴觸，應以法文版本為唯一參考依據。

:::

## 1　背景 {#context}

### 1.1　簡介 {#introduction}

人工智慧（Artificial intelligence, AI）長年以來一直是研究探索的方向，但運算資源與巨量資料蘊含的潛能，已為此領域開創了全新的契機。其中，能以自然語言回答問題的產品數量顯著增加，這些產品背後運用的是以大量資料訓練而成的模型。這類 AI 模型通常被稱為大型語言模型（Large Language Models, LLMs），屬於生成式 AI 的範疇（相關定義請參閱[第 1.2 節](#definitions)）。

近來各界對這些產品與服務的熱潮（其中部分已可供大眾輕易取用）促使組織（企業、政府部門）開始評估導入 AI 所能帶來的潛在生產力效益。

儘管這項技術為工作模式帶來了新的機會，但在將 AI 部署並整合至現有資訊系統時仍須保持警覺與審慎。部署生成式 AI 工具會引發新的威脅，這些威脅可能造成重大影響，例如影響這些工具所處理資料的機密性，以及其所連接之資訊系統的完整性。

本文件旨在針對公私部門使用以大型語言模型為基礎之生成式 AI 解決方案，提供相關安全建議。

### 1.2　定義 {#definitions}

:::info[生成式 AI]

生成式 AI 是人工智慧的子領域，專注於建立模型，並以特定的訓練資料語料庫加以訓練，使其能生成內容（文字、圖像、影片等）。

:::

:::info[大型語言模型]

為生成式 AI 模型的一種，通常以大型資料集訓練而成，可生成貼近人類自然語言的文字。

:::

:::info[AI 模型]

在本指引的情境中，AI 模型指的是類神經網路及其參數（權重、偏差<sup>1</sup>）。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 1：在類神經網路中，權重是兩個神經元之間連結的強度係數，會在整個訓練階段中不斷調整。偏差則是與神經元相關聯的常數，用於在計算結果時加以「補償」。</p>

:::

:::info[AI 系統]

AI 系統涵蓋以 AI 模型為基礎之應用程式的所有技術元件：AI 模型的實作、供使用者使用的前端服務、資料庫、日誌記錄等。

:::

:::info[查詢]

查詢（或 prompt）是指使用者以文字形式傳送給 AI 系統的指令。

:::

:::info[對抗式攻擊]

對抗式攻擊旨在向 AI 系統發送一個或多個惡意請求，以誤導或改變其正常運作。

:::

### 1.3　適用範圍 {#scope}

本文件主要涵蓋以下使用情境：

- 生成文件摘要；
- 從文件語料庫中檢索資訊或據以生成文字；
- 聊天機器人<sup>2</sup>；
- 為軟體開發人員生成程式碼。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 2：本文件將聊天機器人定義為可讓使用者透過文字而非語音與 AI 系統交流的應用程式。</p>

前述文件語料庫可能為多模態，亦即可能涉及文字、圖像、聲音、影片等多種類的輸入資料。然而本指引主要聚焦於文字輸出的生成，並未專門探討圖像或影片生成（儘管大部分建議同樣適用於這些使用情境）。

前述文件語料庫包含模型的訓練資料，但也可包含使用者直接輸入的額外資料或文件。

本文件僅探討如何確保以大型語言模型（LLM）為基礎的生成式 AI 系統之架構安全。

AI 模型的<em>資料品質</em><sup>3</sup>及<em>效能</em><sup>4</sup>所涉及的安全議題，不在本文件探討範圍內。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 3：資料品質通常是指業務方面的評估準則。從業務角度來看，資料品質的準則可包括來源、數量、完整性、相關性、準確性、統計上的代表性，或是否符合特定結構。</p>

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 4：AI 模型的效能也是一個業務概念，且高度取決於模型設計時所設定的目標。效能可能涵蓋多項因素，例如為使用者產生之回應的準確性、相關性或速度等。</p>

同樣地，雖然在設計 AI 模型時也需將倫理、隱私、智慧財產權、營業秘密或個人資料保護等議題納入考量，但這些並非 ANSSI 的專業領域，因此本指引未加以討論。

上述所有主題可參閱下列組織的研究成果：ENISA [[6](#ref-6), [7](#ref-7)]、BSI [[1](#ref-1)]、NIST [[15](#ref-15), [16](#ref-16)] 或 CNIL [[2](#ref-2)]。

ANSSI 亦曾於 2023 年 11 月與 NCSC-UK 聯署了一份關於 AI 安全的文件[[14](#ref-14)]。

## 2　摘要 {#summary}

生成式 AI 系統的實作可分為三個循環階段：首先是訓練階段，以特別選定的資料進行 AI 模型的初始訓練；接著是整合與部署階段；最後是正式營運階段，使用者可透過 AI 系統存取已訓練完成的 AI 模型。

上述三個階段都必須套用特定的安全措施，部分取決於各元件的委外情形（託管、模型訓練、效能測試等）、各階段所使用資料的機敏性，以及 AI 系統對於其業務目的之關鍵程度。

除了任何資訊系統固有的傳統威脅之外，AI 系統還可能遭受特定攻擊，例如干擾其正常運作的攻擊（對抗式攻擊），或竊取其所處理資料的攻擊。

資料安全（尤其是訓練資料的安全）故而成為生成式 AI 系統的關鍵挑戰，並與使用者查詢模型時所存取的資訊密切相關。事實上，生成式 AI 系統的設計目的，就是根據訓練過程中所存取的所有資料，以及可能來自內部機敏來源的額外資料，來生成回應。

因此，使用生成式 AI 系統必須符合機密性要求（<em>必須禁止將機敏資料傳送至網際網路上公開可用的工具</em><sup>5</sup>），同時也必須符合完整性與可用性要求。AI 系統與其他應用程式或資訊系統元件之間的互動必須加以保護、僅限於營運上確實必要的範圍，並且在對組織而言屬關鍵時，必須實施人工驗證。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 5：例如 <em>ChatGPT</em>、<em>Gemini</em>，甚至是翻譯工具 <em>DeepL</em>。</p>

特定使用情境（例如以 AI 輔助應用程式開發）會引發多項重大議題，因此必須加以管控（對機敏模組或應用程式須保持高度警覺），由人工檢查並定期測試（使用自動化程式碼分析工具）。

最後，保護 AI 模型本身的重要性可能不亞於資料安全：這不僅是為了保護科學與技術實力（學術研究、用於國防與國家安全的模型等），也是因為掌握 AI 模型架構與參數的攻擊者，可能因此提升其針對其他目的（資料竊取等）的攻擊能力。

## 3　生成式 AI 系統說明 {#description}

:::note[警告]

本章所呈現的生命週期與架構僅作為範例，以利讀者理解相關建議，因此並非規範性要求。特別是，此處所呈現的功能順序僅為其中一種可能的安排。依使用情境不同，這些功能未必都會實作於 AI 系統中。

:::

### 3.1　生成式 AI 系統的生命週期 {#lifecycle}

[圖 1](#fig-1) 描述了生成式 AI 系統生命週期的範例。

<span id="fig-1" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

![圖 1：生成式 AI 系統生命週期範例](img/anssi-fig1.jpg)

圖 1：生成式 AI 系統生命週期範例

訓練、部署與營運這三個階段<sup>6</sup>可能涉及不同的技術環境與不同的使用者。重要的是，生成式 AI 系統生命週期的這三個階段，每一個階段都必須處理安全問題。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 6：營運階段有時也稱為 AI 模型的推論階段，亦即模型為特定使用者執行預測。</p>

這三個階段可在不同環境中進行，例如訓練階段可能使用公有雲端服務，而部署與營運階段則在組織內部進行，但無論選擇何種環境，都必須實施適當的安全措施。

重新訓練以此方式架構的 AI 模型時，通常不需要重複訓練階段中的所有步驟（多半僅需執行微調或對齊步驟）。

[圖 2](#fig-2) 展示了生成式 AI 系統各設計階段的責任分擔範例。

<span id="fig-2" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

![圖 2：生成式 AI 系統的責任分擔情境](img/anssi-fig2.jpg)

圖 2：生成式 AI 系統的責任分擔情境

應根據組織所選定的情境來評估安全風險與影響。

[圖 3](#fig-3) 說明將生成式 AI 系統整合至資訊系統的方式，以及內部與外部互動的重要注意事項。

<span id="fig-3" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

![圖 3：將生成式 AI 系統整合至既有資訊系統](img/anssi-fig3.jpg)

圖 3：將生成式 AI 系統整合至既有資訊系統

必須特別留意這些互動關係，並將其納入專案所有階段的分析範圍。

<span id="r1" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R1　將安全納入 AI 系統生命週期的所有階段]

必須在 AI 系統生命週期的三個階段（訓練、部署與營運）中識別並實施安全措施。這些措施高度取決於所採用的責任分擔框架及相關的委外作業，也必須考量與資訊系統內外其他應用程式或元件之間的互動。  
請參閱 ANSSI《Guideline for a healthy information system》[[17](#ref-17)]，以確保達到應實施的基本安全等級。

:::

### 3.2　生成式 AI 系統的架構 {#architecture}

[圖 4](#fig-4) 描述了生成式 AI 系統一般架構的範例。

<span id="fig-4" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

![圖 4：生成式 AI 系統一般架構](img/anssi-fig4.jpg)

圖 4：生成式 AI 系統一般架構

此架構並未完整列出生成式 AI 系統所有元件，而是用於識別可能被用來攻擊組織的潛在路徑。

此架構圖中包含幾項重要元素：

- 各階段有權存取 AI 系統的不同群體：使用者、開發人員、系統管理員、稽核人員等；
- 向量資料庫，通常用於將額外資料以向量形式建立索引並加以儲存，以便在將使用者查詢送交模型之前加以擴充<sup>7</sup>（即 RAG，檢索增強生成，Retrieval-Augmented Generation）。此資料庫可由組織內部資料來源或合作夥伴的外部來源建構而成；
- AI 模型的輸入與輸出過濾器，針對惡意請求或 AI 系統的不當行為提供縱深防禦；
- 外掛程式或附加元件，可用於將 AI 系統連接至組織內部或外部的其他業務或技術資源。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 7：向量資料庫於大型語言模型的應用情境中特別常見，因為它可以用來比較物件、識別物件之間的關係，從而更能掌握上下文。</p>

## 4　生成式 AI 的攻擊情境 {#attack-scenarios}

生成式 AI 系統本質上仍是一般的業務應用程式，必須具備與組織內任何其他業務應用程式相同的安全基準。然而除了這項安全基準之外，組織還必須考量生成式 AI 系統所面臨的特定威脅。

這些威脅可分為三大類攻擊<sup>8</sup>：

- **操縱攻擊**：這類攻擊透過惡意查詢來劫持正式環境中 AI 系統的行為，可能導致非預期的回應、危險的操作或阻斷服務；
- **感染攻擊**：這類攻擊在訓練階段感染 AI 系統，方式包括竄改訓練資料或植入後門；
- **竊取攻擊**：這類攻擊旨在竊取正式環境中 AI 系統的相關資訊，例如用於訓練模型的資料、使用者資料或模型內部資料（參數）。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 8：這些類別來自 CNIL 針對此主題所建立的分類法：[https://linc.cnil.fr/petite-taxonomie-des-attaques-des-systemes-dia](https://linc.cnil.fr/petite-taxonomie-des-attaques-des-systemes-dia)</p>

在生成式 AI 的情境下，這些攻擊可能影響以下安全要求：

- **機密性**：目標是保護 AI 系統，防止機敏資料外洩，包括訓練資料集、使用者查詢內容、模型參數、額外的內部資料等；
- **完整性**：目標是保護 AI 系統，防止其行為發生非預期的變更。完整性可涉及模型本身（參數），也可能針對訓練資料集（資料投毒），甚至涵蓋讓 AI 系統正常運作的技術元件：指令碼<sup>9</sup>、外部函式庫（供應鏈攻擊）、服務組態等；
- **可用性**：目標是保護 AI 系統，防範阻斷服務或意圖降低其效能的行為（惡意請求）；
- **可追溯性**：目標是確保 AI 系統上所執行操作的可解釋性<sup>10</sup>與可課責性。這些要素有助於資安事件發生後的調查與補救工作。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 9：例如用於<em>微調</em> AI 模型的指令碼，或用於部署、維護 AI 系統的指令碼。</p>

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 10：依 CNIL 的定義，可解釋性（explicability）是指能夠建立物件之間的關聯，並找出 AI 系統產出結果時所考量之依據的能力。</p>

[圖 5](#fig-5) 描述了資訊系統中生成式 AI 系統遭受攻擊的一些範例。

<span id="fig-5" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

![圖 5：資訊系統中生成式 AI 系統的攻擊情境](img/anssi-fig5.jpg)

圖 5：資訊系統中生成式 AI 系統的攻擊情境

1. 攻擊者取得某資料來源的存取權限，先對用於訓練 AI 模型的資料投毒，待 AI 系統進入正式環境後，便可將模型挪作他用（例如在收到特定查詢時觸發惡意動作）；

2. 攻擊者取得開發環境的存取權限，並在 AI 系統的程式碼中植入後門（例如直接竄改模型的參數或 AI 系統某技術元件的組態）；

3. 攻擊者取得外部部署前測試服務的存取權限，並劫持整合程序（例如向整合流程傳送誤導性或惡意的結果）；

4. 攻擊者利用對抗式攻擊技術，竊取 AI 模型所處理的機敏資料（例如取得訓練資料或該服務其他使用者的查詢內容），或透過惡意查詢造成阻斷服務；

5. 攻擊者取得 AI 系統所連接之外部資源的存取權限，並回傳惡意回應，使模型將其納入處理（例如傳送指向攻擊者所控制之惡意網站的網址）；

6. 攻擊者取得 AI 系統所使用之外掛程式的存取權限，並在對業務應用程式執行動作時注入惡意指令（例如在 AI 系統產生的電子郵件內文中插入惡意程式碼）。

在本指引的情境下（以大型語言模型為基礎的生成式 AI），可識別出以下影響：

- 改變生成式 AI 系統（例如聊天機器人）的正常運作，進而損害對外公開服務的聲譽；
- 從生成式 AI 系統竊取機敏資料；
- 竊取專有 AI 模型的參數（權重）<sup>11</sup>；
- 將攻擊橫向移動至與生成式 AI 系統互連的其他業務應用程式（例如內部郵件系統）；
- 在 AI 生成的程式碼中注入弱點，藉此破壞業務應用程式。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 11：掌握模型權重也能讓攻擊者提升其他攻擊的能力。</p>

無論生成式 AI 系統的使用情境為何，都必須考量組織機敏資料外洩的威脅。AI 系統也必須將存取權限問題一併納入考量，並在所提供的回應中遵守使用者的資訊存取限制。

此外，也應特別留意涉及 AI 系統的間接攻擊情境，例如為另一個應用程式自動產生內容（在回應中插入惡意網址）。

最後，於風險分析時必須將專案所採用的責任分擔架構納入考量（參見[圖 2](#fig-2)）。舉例來說，使用由第三方訓練的模型可能帶來供應鏈攻擊的風險，因為不可信賴的第三方供應商可能將模型訓練成在接收到特定查詢時產生非預期的行為。降低此風險的措施之一，是稽核模型本身，或不將其用於關鍵應用。

因此，風險分析（例如採用 EBIOS-RM [[23](#ref-23)] 方法）應儘早展開，亦即在訓練階段之前就開始。

<span id="r2" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R2　在訓練階段之前對 AI 系統進行風險分析]

AI 系統的風險分析必須處理以下議題：

- 盤點與 AI 模型相關的所有要素：第三方函式庫、資料來源、互連的應用程式等；
- 識別 AI 系統中將處理組織資料的各個部分，尤其是使用者查詢中所含的資料；
- 考量各階段的責任分擔方式及委外作業模式；
- 識別 AI 模型對使用者產生錯誤或惡意回應時所造成的直接與間接影響；
- 考量 AI 模型訓練資料的安全性。

:::

下一章的建議旨在因應這些特定威脅。

## 5　建議 {#recommendations}

### 5.1　一般建議 {#general-recommendations}

在專案設計階段，必須將外部函式庫與模組的使用納入考量，以識別與這些模組相關的潛在弱點。其目的是針對鎖定 AI 系統正常運作所需元件的供應鏈攻擊，提供最高程度的防護。請參閱 ANSSI《Controlling the digital risk - The trust advantage》[[22](#ref-22)]或 CISA 的相關文件[[8](#ref-8)]。

<span id="r3" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R3　評估 AI 系統所使用之函式庫與外部模組的信任等級]

建議盤點專案中使用的所有函式庫與外部模組，並評估對這些元件的信任等級。

:::

評估非由組織自行管理的資料來源，與評估軟體元件（函式庫與外部模組）一樣至關重要。這些來源可能包括從網際網路取得的訓練資料集、模型效能驗證集，或在營運階段使用的額外資料集。

<span id="r4" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R4　評估 AI 系統所使用之外部資料來源的信任等級]

建議盤點專案中使用的所有外部資料來源，並評估對這些來源的信任等級<sup>12</sup>。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 12：CNIL 的準則（[https://www.cnil.fr/fr/tenir-compte-de-la-protection-des-donnees-dans-la-collecte-et-la-gestion-des-donnees](https://www.cnil.fr/fr/tenir-compte-de-la-protection-des-donnees-dans-la-collecte-et-la-gestion-des-donnees)）或 <em>Datasheets for Datasets</em> 的提案（[https://arxiv.org/pdf/1803.09010.pdf](https://arxiv.org/pdf/1803.09010.pdf)）可用於評估外部資料集。</p>

:::

一般而言，建議在 AI 系統的設計與實作過程中採用良好的開發實務。這些良好實務有時統稱為 DevSecOps 或以「安全設計」（security-by-design）一詞概括。如需進一步資訊，請參閱 ANSSI 針對此主題發布的指引[[28](#ref-28)]、NIST 的相關文件[[10](#ref-10)]，或遵循 NCSC-UK[[5](#ref-5)] 與 CISA[[11](#ref-11)] 的建議。

<span id="r5" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R5　將 DevSecOps 原則應用於專案的所有階段]

在專案的所有階段都應遵循安全開發最佳實務，例如：

- 部署並保護持續整合與持續部署（CI/CD）鏈，對這些 CI/CD 鏈中工具的存取套用最小權限原則；
- 安全管理專案所有階段使用的 secret；
- 針對程式碼（靜態程式碼分析）及其執行過程（動態程式碼分析）執行自動化安全測試；
- 保護程式碼的完整性並確保其存取安全（多因子身分驗證、程式碼簽章、存取權限等）；
- 使用安全的開發語言（微調指令碼、模型開發、維護、部署等）。

:::

為了實作 AI 模型，需要將該模型的各項參數（權重、偏差等）儲存於檔案中。有數種檔案格式可用於此目的，其中部分格式可能帶來任意程式碼執行的風險，例如實作了載入序列化物件功能的格式。因此，宜優先採用能將模型的資料參數與模型的可執行程式碼資料嚴格分離的格式。

<span id="r6" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R6　使用安全的 AI 模型格式]

建議採用符合最新技術水準的安全格式，例如 <em>safetensor</em>。某些不安全的格式（例如 <em>pickle</em>）應禁止使用。

:::

生成式 AI 模型在其整個生命週期中都需要處理資料。對這些資料實施機密性保護措施可能相當複雜，原因如下：

- 資料可能來自多種來源，有時會合併到同一資料集中：公開資料、合作夥伴資料、內部資料、私人資料等；
- 資料量可能非常龐大（尤其是訓練大型語言模型時），使處理更加困難；
- 資料可能需要定期更新，尤其是在模型重新訓練時；
- 資料可能需要經過預處理以降低機密程度（匿名化、刪除欄位等）；
- 資料可能會在專案的不同階段中使用：包括模型訓練階段，以及模型在正式環境中需要存取額外資料時；
- 在營運階段，資料可能包含 AI 系統使用者的資料：來自使用者查詢的資料，以及 AI 模型向這些使用者提供的回應。

重要的是，必須理解 AI 模型會繼承其訓練所使用資料的機敏性，也會繼承用於重新訓練該模型之資料的機敏性。AI 模型可能受到一種稱為「反芻」（regurgitation）現象的影響。例如，在某些情況下，模型可能產生與訓練資料相近的回應，進而揭露潛在的機敏資訊。

根據所採用的責任分擔情境（參見[圖 2](#fig-2)），資料機密性議題將有所不同，而用以防範資料竊取的技術措施也需要相應調整。例如，若組織希望將訓練階段委外給服務供應商執行，則必須確保該服務供應商所儲存與處理的資料充分保持機密（符合最新技術水準的加密、將資源與其他客戶隔離、使用安全的金鑰、資源重新分配後進行安全刪除等）。

同樣地，若希望將專有 AI 模型保持機密，當該模型儲存於不可信賴的環境中（例如雲端服務供應商，或嵌入於 IoT 等實體託管設備中），則必須針對其採取特定的安全措施。

<span id="r7" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R7　從 AI 系統設計階段起管理資料機密性議題]

專案設計必須盤點 AI 系統各階段所使用的所有資料集：訓練階段（訓練資料集）、部署階段（測試集）及營運階段（額外資料、向量資料庫等）。

此項盤點必須涵蓋 AI 系統在正式環境中的使用者資料，亦即使用者查詢內容及 AI 模型所提供的回應。

該分析亦可涵蓋模型本身參數的機密性保護，例如專有模型。

:::

存取 AI 系統也使使用者資訊權限的落實更加複雜。在此需要區分以下幾類資料：

- **訓練資料**：由於類神經網路的結構特性，無法針對這些資料管理使用者的存取權限；
- **正式環境中的額外資料**：可以管理存取權限，但這取決於用來儲存資訊的工具（本機資料管理系統、向量資料庫等）所提供的選項（RBAC<sup>13</sup>）；
- **使用者資料**：使用者的查詢與回應可能包含機敏資料。這些資料在 AI 系統處理期間會被暫時儲存，有時也會用於重新訓練該模型（例如以 RLHF，即人類回饋強化學習，進行對齊）。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 13：角色型存取控制</p>

因此，每次重新訓練模型時，都必須重新考量資訊存取權限議題，包括模型在正式環境中使用所衍生的資料（額外的業務資料、使用者查詢等）。

<span id="r8" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R8　從 AI 系統設計階段起管理使用者對資料的存取權限議題]

在專案開始前，應先確定模型架構的選項，以管理必要知悉（need to know）的需求：

- 選用於訓練的資料（無法管理存取權限）以及正式環境所需的額外資料（可管理角色與存取權限）；
- 模型的訓練策略，亦即何時重新訓練模型，以及重新訓練時使用哪些基礎資料（額外的業務資料、使用者查詢內容、模型回應等）。

:::

多數以大型語言模型為基礎的生成式 AI 具有非確定性行為，且可能產生幻覺<sup>14</sup>。由於對特定查詢的回應具有不確定性，故而必須更加審慎關注這些回應可能帶來的間接後果。舉例而言，AI 系統與其他資訊系統資源的互動，不得允許執行對組織而言屬關鍵的自動化操作。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 14：指模型產生並非以真實資料為依據之錯誤內容的現象。</p>

此預防原則必須加以落實，生成式 AI 系統不得在缺乏人工介入（例如透過人機介面進行驗證）的情況下，做出對業務運作或資產與人員保護具有重大影響的關鍵決策。在這些特定情境中，人類的判斷能力有助於降低可能對組織構成危險的情境風險。

舉例而言，不應使用 AI 系統來自動化執行組織技術基礎設施上的關鍵管理操作（例如網路組態或防火牆規則的探查與自動部署）。

<span id="r9" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R9　禁止 AI 系統在資訊系統上自動執行關鍵操作]

AI 系統必須設定為無法在資訊系統上自動執行關鍵操作。

這些操作可能屬於業務面的關鍵操作（銀行交易、公開內容的產製、對人員的實體影響等）或屬於資訊系統基礎設施上的關鍵操作（重新設定網路元件、建立特殊權限使用者帳號、部署虛擬機器等）。

:::

AI 系統開發人員與系統管理員的角色及存取權限，必須在專案期間嚴格定義並確實執行。ANSSI 於相關主題指引[[21](#ref-21)]中所述之安全系統管理原則，必須在 AI 系統生命週期的所有階段加以落實。

<span id="r10" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R10　管理並保護開發人員與系統管理員對 AI 系統的特殊權限存取]

AI 系統上的所有特殊權限操作必須遵循安全系統管理最佳實務，特別是：

- 必須定義特殊權限操作，且觸發這些操作必須經過核准：重新訓練、修改資料集、與應用程式建立新的互連、變更託管環境等；
- 特殊權限操作必須使用專用帳號，並從專用的系統管理員工作站執行；
- 必須套用最小權限原則，且應使用臨時性身分驗證 token；
- 開發環境必須以與正式環境相同的安全等級進行管理。

:::

無論在哪個階段，AI 系統的託管都必須納入考量。託管服務的安全等級必須與專案的安全要求一致，尤其是各階段所使用資料的機密性要求。

特別是在模型訓練階段必須嚴格落實這一點，因為如同先前[第 4 章](#attack-scenarios)所述，此階段存在重大威脅。

:::note[警告]

AI 模型被視為與設計及訓練該模型所使用的資料具有相同的機敏等級。針對法國公共行政機關，必須適用《Cloud au Centre》[[13](#ref-13)]通函中的 R9 規則[[12](#ref-12)]。

:::

<span id="r11" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R11　將 AI 系統託管於符合安全需求的可信賴環境中]

AI 系統於生命週期三個階段中的託管方式，必須與專案的安全要求一致，尤其是機密性與完整性要求。特別是模型訓練資料的安全性（靜態資料、傳輸中資料、處理中資料）不得忽視。

:::

AI 系統的訓練環境、部署環境與正式環境必須彼此隔離。此措施可降低環境之間橫向移動的風險。由於有權存取各環境的人員群組通常不同，這點尤為重要。

<span id="r12" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R12　將 AI 系統的各階段隔離至專用環境]

AI 系統生命週期各階段所對應的三個技術環境應彼此隔離。這種隔離可包括：

- 網路隔離：每個環境都整合到實體或邏輯上專用的網路；
- 系統隔離：每個環境都擁有專用的實體伺服器或 hypervisor；
- 儲存隔離：每個環境都擁有專用的儲存硬體或專用磁碟。至少會有邏輯區隔；
- 帳號與 secret 隔離：每個環境擁有各自的使用者帳號、系統管理員帳號與獨立的認證資訊。

:::

對於託管於網際網路上的 AI 系統，建議遵循 ANSSI 針對安全網際網路閘道設計所提出的建議[[25](#ref-25)]。

<span id="r13" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R13　為託管於網際網路上的 AI 系統實作安全的網際網路閘道]

對於託管於網際網路上的 AI 系統，建議遵循 ANSSI 針對此主題所發布之指引中的隔離最佳實務，特別是：

- 在存取 AI 系統的網頁服務之前，實作反向代理功能；
- 利用防火牆建立兩個用於網路過濾的邏輯區域：在網際網路前端進行外部過濾，以及在存取 AI 系統之前進行內部過濾；
- 不得將組織的任何內部目錄用於 AI 系統的身分驗證；
- 避免在安全網際網路閘道中將多項安全功能集中部署於同一 hypervisor 上（防火牆、反向代理、日誌記錄伺服器等）。

:::

若組織選擇使用公有雲端服務<sup>15</sup>託管其服務，且因安全要求而有此必要，則應選擇具備 SecNumCloud [[33](#ref-33)] 資格的服務供應商。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 15：公有雲端服務是一種由多個客戶共用、位於網際網路上的託管服務。</p>

<span id="r14" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R14　在公有雲端服務部署 AI 系統時，優先選擇 SecNumCloud 託管服務]

若組織選擇使用公有雲端服務託管，建議在以下情況下採用可信賴的 SecNumCloud 服務方案<sup>譯註1</sup>：

- AI 系統處理的資料被視為機敏資料；
- AI 系統對業務的影響被視為關鍵；
- AI 系統的使用者不被視為可信賴的對象。

:::

在設計專案時，必須一律實作不含任何 AI 的降級模式，以便在 AI 系統無法使用或發生故障時，仍能滿足業務需求。

譯註 1. SecNumCloud 為法國 ANSSI 針對雲端服務供應商所訂定的資安資格認定制度。

<span id="r15" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R15　提供不依賴 AI 系統的業務服務降級版本]

為防止 AI 模型運作異常或回應內容不一致，建議至少為使用者提供一套可略過 AI 系統的作業程序，以滿足業務需求。

:::

部署生成式 AI 與大型語言模型系統通常會使用 GPU<sup>16</sup> 來提升系統效能，無論是在訓練階段或營運階段皆然。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 16：圖形處理器</p>

這些 GPU 可能處理與 AI 模型運作相關的機敏資料。為防範資料外洩，這些 GPU 硬體元件應專供 AI 系統使用，不應與其他資訊系統業務應用程式共用。另一方面，GPU 可由多個 AI 模型共用，但前提是這些模型具有相同的機敏等級與相同的安全要求。

<span id="r16" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R16　將 GPU 元件專供 AI 系統使用]

實體 GPU 硬體元件應專供 AI 系統執行處理作業使用。在虛擬化的情況下，可存取 GPU 卡的 hypervisor 應專供 AI 系統使用，或至少具備硬體過濾功能（例如 IOMMU<sup>17</sup>），以限制虛擬機器存取這些 GPU 卡上的記憶體。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 17：輸入／輸出記憶體管理單元</p>

:::

與大多數業務應用程式一樣，AI 系統可能遭受旁通道攻擊。這類攻擊通常旨在竊取機敏資訊或破壞 AI 系統的正常運作。雖然大多數此類攻擊並非專門針對 AI 系統，但部分攻擊仍可能利用生成式 AI 系統特有的機制。

<span id="r17" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R17　因應 AI 系統的旁通道攻擊]

建議確保 AI 系統不易受到透過旁通道（時間、能耗等）發動的攻擊，例如可能讓攻擊者重建 AI 模型回應內容的攻擊<sup>18</sup>。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 18：例如參見 [https://cdn.arstechnica.net/wp-content/uploads/2024/03/LLM-Side-Channel.pdf](https://cdn.arstechnica.net/wp-content/uploads/2024/03/LLM-Side-Channel.pdf)</p>

:::

### 5.2　訓練階段的建議 {#training-phase}

資料機密性的議題已在先前的一般建議中討論過（參見 [R7](#r7)）。特別是，鑑於針對生成式 AI 工具已揭露的弱點數量，應假設可存取已訓練 AI 模型的使用者可能有辦法存取該模型的訓練資料。

為降低訓練資料機密性相關的風險，有時必須採用匿名化程序或從原始資料產生合成資料集。在某些情況下，這些措施能解決資訊保護的問題，但仍須警惕企圖從匿名化或合成資料中還原原始資訊的攻擊<sup>19</sup>：屬性推論或成員推論攻擊、透過與其他資料集交叉比對進行重新識別等。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 19：請參閱 CNIL 針對此主題的研究成果：[https://linc.cnil.fr/donnees-synthetiques-et-lhomme-crea-les-donnees-son-image-22](https://linc.cnil.fr/donnees-synthetiques-et-lhomme-crea-les-donnees-son-image-22)</p>

<span id="r18" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R18　僅使用使用者可合法存取的資料來訓練 AI 模型]

強烈建議使用機敏等級與使用者存取權限相符的資料來訓練模型。

:::

如前所述，專門針對模型訓練階段的攻擊是可行的，例如將惡意資料注入訓練資料集，或竄改特定資料，使模型部署至正式環境後發生異常。

<span id="r19" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R19　保護 AI 模型訓練資料的完整性]

應確保模型訓練資料在整個訓練週期中的完整性。這項保護可採取的方式是，每次都檢查所使用檔案（或包含所有資料之壓縮封存檔）的簽章或雜湊值。

:::

<span id="r20" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R20　保護 AI 系統檔案的完整性]

應保護已訓練模型檔案的完整性，並定期檢查以確保這些檔案未遭竄改。此建議亦延伸適用於 AI 系統正常運作所必需的所有檔案（指令碼、二進位檔等）。

:::

在大多數使用情境中，已訓練的 AI 模型不需要定期修改或調整其參數。若偵測到異常，或需要最佳化模型效能時，建議在專用的訓練環境中執行重新訓練作業。

為落實此原則，應盡可能避免使用持續學習方法，亦即線上學習（模型從輸入資料中即時學習）。採用以經過篩選與測試的資料集為基礎的離線學習方法，可降低模型發生異常或遭到投毒的風險。

AI 模型可依固定週期重新訓練（例如每月一次）；也可在效能落差超過特定門檻值，或用於訓練模型的資料不再適用時觸發重新訓練；亦可視需求隨時執行。

<span id="r21" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R21　不得在正式環境中重新訓練 AI 模型]

強烈建議不要直接在正式環境中重新訓練 AI 模型。重新訓練應從三階段循環開始，並在各階段適當的環境中進行。

:::

### 5.3　部署階段的建議 {#deployment-phase}

生成式 AI 系統的部署必須建立在安全的部署環境之上，例如採用受到完整管控且穩健的 CI/CD 鏈。

這些 CI/CD 鏈必須透過管理專用系統及專用且穩健的系統管理員工作站來操作。

<span id="r22" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R22　保護 AI 系統的正式環境部署鏈]

建議從管理專用資訊系統部署生成式 AI 系統，並遵循 ANSSI 的安全系統管理最佳實務指引[[21](#ref-21)]。

:::

應由受過 AI 系統特性相關訓練的專門團隊執行安全稽核。此階段必須在部署至正式環境之前進行，以測試 AI 系統固有的弱點（對抗式攻擊等）。

<span id="r23" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R23　在部署至正式環境之前，對 AI 系統進行安全稽核]

建議對 AI 系統進行穩健性與安全性測試。這些測試可包括：

- 針對 AI 系統常見技術元件進行的一般滲透測試：網頁伺服器、編排器、資料庫等；
- 針對 AI 系統中開發成果進行的安全性測試（例如使用 SAST 或 DAST 工具）；
- 專門針對 AI 模型相關弱點的自動化測試<sup>20</sup>（對抗式攻擊、模型萃取等）；
- 由稽核人員執行的人工測試，專門針對較複雜的攻擊情境，測試生成式 AI 模型的穩健性。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 20：目前有許多專門的工具可供使用，例如 [https://github.com/microsoft/responsible-ai-toolbox](https://github.com/microsoft/responsible-ai-toolbox)、[https://github.com/Trusted-AI/adversarial-robustness-toolbox](https://github.com/Trusted-AI/adversarial-robustness-toolbox) 或 [https://github.com/protectai/ai-exploits](https://github.com/protectai/ai-exploits)。</p>

:::

若要對生成式 AI 系統進行安全稽核，可委託經 ANSSI 資格認定的 PASSI [[31](#ref-31)] 服務供應商執行。

<span id="r24" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R24　在部署至正式環境之前，對 AI 系統進行業務測試]

應針對生成式 AI 系統所提供的回應，執行效能與品質測試。

:::

:::note[補充資訊]

AI 系統的功能測試可依指定頻率持續進行，而不限於部署階段。這有助於及早偵測模型異常，並更即時地加以修正。

:::

### 5.4　營運階段的建議 {#production-phase}

如前所述，要對模型的訓練資料套用使用者存取權限的限制並不容易，而這些資料可能遭受意圖透過查詢模型來擷取資料的攻擊（資料竊取）。

同樣地，某些惡意請求可能旨在劫持生成式 AI 服務，例如誘導模型產生幻覺或不正確的回應。

作為縱深防禦做法的一環，探索偵測或阻擋某些惡意查詢的可能性很重要，例如意圖竊取模型資料或額外資料的查詢（在某些情況下，這些額外資料可能包括使用者輸入的內容）。

這項防護措施也有助於降低模型外洩風險。若模型是以機敏資料進行訓練，模型參數的外洩可能導致部分資料因特定攻擊（例如模型反轉攻擊或成員推論攻擊）而遭到外洩。因此，回應給使用者的內容必須盡可能單純（僅限文字字串），且不得回傳任何預測分數或其他模型內部機制資訊。

最後，視使用情境而定，或許適合為 AI 模型回應的長度訂定上限。此舉可降低資料外洩的風險。

<span id="r25" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R25　透過過濾使用者輸入與輸出來保護 AI 系統]

為防範回應中的資料外洩或模型外洩，應實作以下功能：

- 在使用者的惡意查詢送入模型之前予以過濾的功能；
- 過濾從業務角度判定為不正當之使用者查詢的功能；
- 過濾回應中模型內部資訊（參數、訓練）的功能；
- 過濾回應中定義為機敏資訊的功能（例如私人資訊、專案參考編號等）；
- 限制回應長度的功能（最大字元數）。

:::

AI 系統與其他業務應用程式或其他資訊系統技術資源之間的互動可能成為弱點的來源。

這些互動通常以 AI 模型開發商所提供的外掛程式形式存在。這些外掛程式使 AI 系統能夠與辦公室軟體、社群網路或可能屬關鍵的基礎設施元件（身分管理、網路資源等）互連。

若攻擊者利用 AI 系統中的弱點，這些互動也可能促成攻擊者在資訊系統上的橫向移動。

此議題的相關文獻經常提及<em>間接 prompt 注入</em>的風險以及向生成式 AI 模型傳送未經控管的資料可能造成的問題<sup>21</sup>（例如收到的電子郵件內容或搜尋所得的網頁）。當系統在未經人工驗證下執行操作時，這類使用方式的問題更為嚴重（參見建議 [R9](#r9)）。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 21：詳情參見〈Not what you've signed up for: Compromising Real-World LLM-Integrated Applications with Indirect Prompt Injection〉一文：[https://arxiv.org/abs/2302.12173](https://arxiv.org/abs/2302.12173)</p>

由此可見，能夠控管 AI 系統與其他資訊系統資源之間的互動至關重要。

<span id="r26" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R26　管理並保護 AI 系統與其他業務應用程式之間的互動]

AI 系統的所有互動與網路通訊流程都必須記錄在案並取得核准。AI 系統與其他資源之間的網路通訊流程必須在安全方面符合最新技術水準：

- 必須在網路層進行嚴格過濾、加密及身分驗證（例如遵循 ANSSI 的 TLS 指引[[19](#ref-19)]）；
- 使用身分供應商時必須採用安全的協定（例如 OpenID Connect）[[24](#ref-24)]；
- 除了身分驗證之外，也必須檢查對資源的存取授權；
- 必須以適當的精細程度記錄。

:::

<span id="r27" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R27　限制處理未受控管輸入之 AI 系統自動執行的動作]

強烈建議當 AI 系統處理未受控管的輸入時（例如來自網際網路的資料或電子郵件等），應限制甚至禁止其自動觸發資訊系統的操作。

:::

視 AI 系統的使用情境及其在業務面的關鍵性而定，可能適合將其部署於一個或多個專用環境中，不與其他業務應用程式共用。

<span id="r28" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R28　將 AI 系統隔離於一個或多個專用技術環境中]

建議將 AI 系統隔離至專用的邏輯區域，以降低攻擊者在入侵系統後進行橫向移動的風險。

:::

AI 系統上的操作必須以適當的精細程度記錄日誌，尤其是 AI 模型的輸入與輸出。

為確保 AI 系統的可追溯性與可解釋性，明確區分使用者發出的查詢與實際傳送給 AI 模型的資料很重要。事實上，基於效能與安全考量，使用者的查詢在送入模型之前，可能經過特定的預處理與格式化。

這兩項資訊對於協助事件管理至關重要，且必須可在 AI 系統的應用程式日誌中追溯。其目的是能夠完整重建 AI 系統上發生的事件，例如偵測到惡意查詢時的事件。

關於日誌記錄系統的架構，請參閱 ANSSI 針對此主題發布的通用指引 [[27](#ref-27)]。

<span id="r29" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R29　記錄 AI 系統內執行的所有處理作業]

AI 系統上執行的所有處理，都應以適當的精細程度記錄於日誌中，特別是：

- 使用者的查詢（若其中包含機敏資料，應確保這些日誌受到安全保護）；
- 在將該查詢送交模型之前，對其所執行的輸入處理；
- 對外掛程式的呼叫；
- 對額外資料的呼叫；
- 由輸出過濾器所執行的處理；
- 對使用者的回應。

:::

:::note[警告]

使用者資料的日誌記錄必須符合 CNIL [[9](#ref-9)] 關於個人資料保護（《一般資料保護規則》，GDPR）的要求，尤其是這些資料在 AI 系統中的保存期限。

:::

### 5.5　AI 輔助程式碼生成的特殊情況 {#code-generation}

生成式 AI 工具可以經過專門化訓練，針對多種程式語言生成程式碼。

這些工具能協助開發人員節省時間，但也有程式碼品質方面的風險（可能引入弱點），或是攻擊者入侵 AI 模型後植入後門的風險。

因此，審慎看待 AI 生成的程式碼很重要。

<span id="r30" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R30　一律檢查 AI 生成的程式碼]

AI 生成的程式碼必須受到安全措施管控，以確保其不具危害性：

- 禁止在開發環境中自動執行 AI 生成的程式碼；
- 禁止將 AI 生成的程式碼自動提交（commit）至儲存庫；
- 在開發環境中整合用於修復 AI 生成之程式碼的工具 [[3](#ref-3), [4](#ref-4)]；
- 檢查 AI 生成的程式碼中所引用的函式庫是否無害；
- 對於以足夠複雜的標準查詢所產生的程式碼，應定期由人工檢查其品質。

:::

<span id="r31" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R31　限制在關鍵應用程式模組中使用 AI 生成程式碼]

強烈建議不要使用生成式 AI 工具來生成用於關鍵模組的程式碼區塊<sup>22</sup>：

- 密碼模組（身分驗證、加密、簽章等）；
- 使用者與系統管理員存取權限管理模組；
- 機敏資料處理模組。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 22：此處的區塊是指程式碼中一組完整的指令，例如函式、程序、物件類別、Shell 指令碼等的完整定義。</p>

:::

<span id="r32" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R32　提升開發人員對 AI 生成程式碼相關風險的意識]

應針對使用 AI 生成程式碼的相關風險，辦理提升意識的宣導活動。宣導內容可依據證明 AI 生成程式碼中存在弱點的相關公開報告或研究論文<sup>23</sup>。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 23：可以引用 <em>Snyk</em> 的報告（[https://snyk.io/fr/reports/ai-code-security/](https://snyk.io/fr/reports/ai-code-security/)）作為例子，或是史丹佛大學針對此主題所進行的研究（[https://arxiv.org/pdf/2211.03622.pdf](https://arxiv.org/pdf/2211.03622.pdf)）。</p>

此外，開發人員也可以接受 AI 工具使用訓練，學習如何最佳化其查詢方式（prompt engineering<sup>24</sup>），以提升生成程式碼的品質與安全性。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 24：例如可先提出請 AI 生成程式碼的查詢，再搭配對該程式碼進行的靜態分析測試，然後透過第二次查詢要求 AI 修正原始生成程式碼中偵測到的弱點。</p>

:::

:::note[補充資訊]

根據使用情境的不同，也可能適合專門訓練 AI 模型（對齊步驟），使其無法產生蓄意的惡意程式碼。

:::

### 5.6　於網際網路對外提供之 AI 服務的特殊情況 {#consumer-ai-services}

若組織希望向大眾提供以生成式 AI 為基礎的服務，鑑於此服務的曝光度高，必須特別注意確保其安全性。

在風險分析中需額外考量的一項威脅，是對組織聲譽造成損害的可能性。

<span id="r33" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R33　強化託管於網際網路上的 AI 服務之安全措施]

對於對外公開的服務，應特別留意以下安全措施：

- 僅使用公開可得的資料來訓練 AI 模型；
- 確保 AI 系統的使用者在使用前已完成身分驗證；
- 一律分析使用者對 AI 系統的查詢內容；
- 在回應傳送給使用者前進行檢查與驗證；
- 保護使用者資料的機密性（查詢與回應的歷史紀錄等）；
- 實作分散式阻斷服務（DDoS）[[18](#ref-18)] 攻擊的防護措施；
- 確保使用者前端網頁服務的安全性 [[26](#ref-26)]。

:::

### 5.7　使用第三方生成式 AI 解決方案的特殊情況 {#third-party-solutions}

在最後一節，本指引將探討組織並非自行管理生成式 AI 服務、而是作為第三方生成式 AI 服務客戶的情境（參見[圖 2](#fig-2) 中的責任分擔情境）。本節旨在重申這些第三方服務的使用者必須遵守與考量的要點。

由於生成式 AI 工具使用極為方便，人們容易將網際網路上可取得的生成式 AI 工具用於處理業務資料，例如文字翻譯。將資訊（文字、圖像、文件）傳送至公開的生成式 AI 服務，等同於將資訊推送至開發商所擁有的儲存空間上。

網際網路上的 AI 系統對不同客戶之間的隔離以及對傳送資料機密性的保護，未必達到最新技術水準，且完全仰賴對服務供應商的信任。在這方面值得注意的是，大多數服務供應商會將使用者傳送的資料加以蒐集並應用於模型的最佳化<sup>25</sup>。

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>註 25：例如參見 <em>ChatGPT</em> 的使用政策： [https://help.openai.com/en/articles/7842364-how-chatgpt-and-our-language-models-are-developed](https://help.openai.com/en/articles/7842364-how-chatgpt-and-our-language-models-are-developed)</p>

因此，機敏資料絕對不得傳送至第三方生成式 AI 服務，例如 <em>ChatGPT</em>、<em>Gemini</em>、<em>Copilot</em>、<em>DeepL</em>（文字翻譯）或 <em>Perplexity</em> 等常見服務。相關資料包括：

- 法國 <em>Diffusion Restreinte</em>（限制散布）資料 [[30](#ref-30)] 或國家機密資料 [[32](#ref-32)]；
- 與法國 PPST（Protection du Potentiel Scientifique et Technique de la Nation，國家科學與技術潛力保護制度）相關之研究工作 [[20](#ref-20)]；
- 個人資料（私人資訊、聯絡方式等）；
- 公司的契約、法律及財務資料；
- IT secret，例如密碼或身分驗證 token（API 金鑰）。

<span id="r34" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R34　不得將網際網路上的生成式 AI 工具用於涉及機敏資料的專業用途]

由於客戶端組織無法控制生成式 AI 服務，因此無法確保所提交輸入資料的機密性符合組織的安全要求。

因此，作為預防措施，絕對不得在使用者的查詢中包含任何組織的機敏資料。

:::

:::note[警告]

本建議亦適用於使用生成式 AI 工具生成合成資料集，以訓練或微調 AI 模型的情境。

:::

部分第三方生成式 AI 工具提供與辦公自動化工具或網際網路上一般業務應用程式的連接功能。組織必須特別注意生成式 AI 工具對組織業務資料的存取權限設定，包括：電子郵件、文件儲存區、程式碼儲存庫、音訊與視訊會議服務等。

<span id="r35" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

:::note[R35　定期審查業務應用程式上生成式 AI 工具的權限設定]

組織應在啟用產品後立即審查生成式 AI 工具的存取權限，以確保預設權限不會過於寬鬆或預設即對外開放。

最後，必須定期審查存取權限（例如每月一次），以確保產品的功能與安全性更新不會影響使用者的資訊存取權限。

:::

## 建議清單 {#recommendation-list}

<table>
<tbody>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r1"><strong>R1</strong></a></td><td>將安全納入 AI 系統生命週期的所有階段</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r2"><strong>R2</strong></a></td><td>在訓練階段之前對 AI 系統進行風險分析</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r3"><strong>R3</strong></a></td><td>評估 AI 系統所使用之函式庫與外部模組的信任等級</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r4"><strong>R4</strong></a></td><td>評估 AI 系統所使用之外部資料來源的信任等級</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r5"><strong>R5</strong></a></td><td>將 DevSecOps 原則應用於專案的所有階段</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r6"><strong>R6</strong></a></td><td>使用安全的 AI 模型格式</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r7"><strong>R7</strong></a></td><td>從 AI 系統設計階段起管理資料機密性議題</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r8"><strong>R8</strong></a></td><td>從 AI 系統設計階段起管理使用者對資料的存取權限議題</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r9"><strong>R9</strong></a></td><td>禁止 AI 系統在資訊系統上自動執行關鍵操作</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r10"><strong>R10</strong></a></td><td>管理並保護開發人員與系統管理員對 AI 系統的特殊權限存取</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r11"><strong>R11</strong></a></td><td>將 AI 系統託管於符合安全需求的可信賴環境中</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r12"><strong>R12</strong></a></td><td>將 AI 系統的各階段隔離至專用環境</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r13"><strong>R13</strong></a></td><td>為託管於網際網路上的 AI 系統實作安全的網際網路閘道</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r14"><strong>R14</strong></a></td><td>在公有雲端服務部署 AI 系統時，優先選擇 SecNumCloud 託管服務</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r15"><strong>R15</strong></a></td><td>提供不依賴 AI 系統的業務服務降級版本</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r16"><strong>R16</strong></a></td><td>將 GPU 元件專供 AI 系統使用</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r17"><strong>R17</strong></a></td><td>因應 AI 系統的旁通道攻擊</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r18"><strong>R18</strong></a></td><td>僅使用使用者可合法存取的資料來訓練 AI 模型</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r19"><strong>R19</strong></a></td><td>保護 AI 模型訓練資料的完整性</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r20"><strong>R20</strong></a></td><td>保護 AI 系統檔案的完整性</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r21"><strong>R21</strong></a></td><td>不得在正式環境中重新訓練 AI 模型</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r22"><strong>R22</strong></a></td><td>保護 AI 系統的正式環境部署鏈</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r23"><strong>R23</strong></a></td><td>在部署至正式環境之前，對 AI 系統進行安全稽核</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r24"><strong>R24</strong></a></td><td>在部署至正式環境之前，對 AI 系統進行業務測試</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r25"><strong>R25</strong></a></td><td>透過過濾使用者輸入與輸出來保護 AI 系統</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r26"><strong>R26</strong></a></td><td>管理並保護 AI 系統與其他業務應用程式之間的互動</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r27"><strong>R27</strong></a></td><td>限制處理未受控管輸入之 AI 系統自動執行的動作</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r28"><strong>R28</strong></a></td><td>將 AI 系統隔離於一個或多個專用技術環境中</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r29"><strong>R29</strong></a></td><td>記錄 AI 系統內執行的所有處理作業</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r30"><strong>R30</strong></a></td><td>一律檢查 AI 生成的程式碼</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r31"><strong>R31</strong></a></td><td>限制在關鍵應用程式模組中使用 AI 生成程式碼</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r32"><strong>R32</strong></a></td><td>提升開發人員對 AI 生成程式碼相關風險的意識</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r33"><strong>R33</strong></a></td><td>強化託管於網際網路上的 AI 服務之安全措施</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r34"><strong>R34</strong></a></td><td>不得將網際網路上的生成式 AI 工具用於涉及機敏資料的專業用途</td></tr>
<tr><td style={{whiteSpace: 'nowrap'}}><a href="#r35"><strong>R35</strong></a></td><td>定期審查業務應用程式上生成式 AI 工具的權限設定</td></tr>
</tbody>
</table>

## 參考文獻 {#bibliography}

<span id="ref-1" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[1] <em>BSI - Artificial Intelligence</em>.  
Site institutionnel, BSI.  
[https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Kuenstliche-Intelligenz/kuenstliche-intelligenz_node.html](https://www.bsi.bund.de/EN/Themen/Unternehmen-und-Organisationen/Informationen-und-Empfehlungen/Kuenstliche-Intelligenz/kuenstliche-intelligenz_node.html).

<span id="ref-2" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[2] <em>CNIL - Intelligence artificielle (IA)</em>.  
Site institutionnel, CNIL.  
[https://www.cnil.fr/fr/intelligence-artificielle-ia](https://www.cnil.fr/fr/intelligence-artificielle-ia).

<span id="ref-3" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[3] <em>NIST - Source Code Security Analyzers</em>.  
Site institutionnel, NIST.  
[https://www.nist.gov/itl/ssd/software-quality-group/source-code-security-analyzers](https://www.nist.gov/itl/ssd/software-quality-group/source-code-security-analyzers).

<span id="ref-4" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[4] <em>OWASP - Source Code Analysis Tools</em>.  
Technical report, OWASP.  
[https://owasp.org/www-community/Source_Code_Analysis_Tools](https://owasp.org/www-community/Source_Code_Analysis_Tools).

<span id="ref-5" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[5] <em>NCSC-UK - Secure development and deployment guidance</em>.  
Site institutionnel, NCSC-UK, novembre 2018.  
[https://www.ncsc.gov.uk/collection/developers-collection](https://www.ncsc.gov.uk/collection/developers-collection).

<span id="ref-6" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[6] <em>ENISA - Artificial Intelligence Cybersecurity Challenges</em>.  
Site institutionnel, ENISA, décembre 2020.  
[https://www.enisa.europa.eu/publications/artificial-intelligence-cybersecurity-challenges](https://www.enisa.europa.eu/publications/artificial-intelligence-cybersecurity-challenges).

<span id="ref-7" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[7] <em>ENISA - Securing Machine Learning Algorithms</em>.  
Site institutionnel, ENISA, décembre 2021.  
[https://www.enisa.europa.eu/publications/securing-machine-learning-algorithms](https://www.enisa.europa.eu/publications/securing-machine-learning-algorithms).

<span id="ref-8" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[8] <em>CISA - Securing the software supply chain</em>.  
Site institutionnel, CISA, août 2022.  
[https://media.defense.gov/2022/Sep/01/2003068942/-1/-1/0/ESF_SECURING_THE_SOFTWARE_SUPPLY_CHAIN_DEVELOPERS.PDF](https://media.defense.gov/2022/Sep/01/2003068942/-1/-1/0/ESF_SECURING_THE_SOFTWARE_SUPPLY_CHAIN_DEVELOPERS.PDF).

<span id="ref-9" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[9] <em>CNIL - IA : comment être en conformité avec le RGPD ?</em>  
Site institutionnel, CNIL, avril 2022.  
[https://www.cnil.fr/fr/intelligence-artificielle/ia-comment-etre-en-conformite-avec-le-rgpd](https://www.cnil.fr/fr/intelligence-artificielle/ia-comment-etre-en-conformite-avec-le-rgpd).

<span id="ref-10" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[10] <em>NIST - Secure Software Development Framework (SSDF) Version 1.1: Recommendations for Mitigating the Risk of Software Vulnerabilities</em>.  
Site institutionnel, NIST, février 2022.  
[https://csrc.nist.gov/pubs/sp/800/218/final](https://csrc.nist.gov/pubs/sp/800/218/final).

<span id="ref-11" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[11] <em>CISA - Defending Continuous Integration/Continuous Delivery (CI/CD) Environments</em>.  
Site institutionnel, CISA, juin 2023.  
[https://media.defense.gov/2023/Jun/28/2003249466/-1/-1/0/CSI_DEFENDING_CI_CD_ENVIRONMENTS.PDF](https://media.defense.gov/2023/Jun/28/2003249466/-1/-1/0/CSI_DEFENDING_CI_CD_ENVIRONMENTS.PDF).

<span id="ref-12" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[12] <em>DINUM - Le Cloud pour les administrations</em>.  
Site institutionnel, DINUM, Mai 2023.  
[https://www.numerique.gouv.fr/services/cloud/regles-doctrine/#contenu](https://www.numerique.gouv.fr/services/cloud/regles-doctrine/#contenu).

<span id="ref-13" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[13] <em>Doctrine d'utilisation de l'informatique en nuage par l'État - Cloud au Centre</em>.  
Site institutionnel, LEGIFRANCE, Mai 2023.  
[https://www.legifrance.gouv.fr/download/pdf/circ?id=45446](https://www.legifrance.gouv.fr/download/pdf/circ?id=45446).

<span id="ref-14" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[14] <em>NCSC-UK - Guidelines for secure AI system development</em>.  
Site institutionnel, NCSC-UK, novembre 2023.  
[https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development](https://www.ncsc.gov.uk/collection/guidelines-secure-ai-system-development).

<span id="ref-15" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[15] <em>NIST - Artificial Intelligence Risk Management Framework</em>.  
Site institutionnel, NIST, janvier 2023.  
[https://www.nist.gov/itl/ai-risk-management-framework](https://www.nist.gov/itl/ai-risk-management-framework).

<span id="ref-16" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[16] <em>NIST - Adversarial Machine Learning: A Taxonomy and Terminology of Attacks and Mitigations</em>.  
Site institutionnel, NIST, janvier 2024.  
[https://csrc.nist.gov/pubs/ai/100/2/e2023/final](https://csrc.nist.gov/pubs/ai/100/2/e2023/final).

<span id="ref-17" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[17] <em>Guideline for a healthy information system</em>.  
Guide ANSSI-GP-042-EN v2.0, ANSSI, septembre 2017.  
[https://cyber.gouv.fr/en/publications/guideline-healthy-information-system-42-measures](https://cyber.gouv.fr/en/publications/guideline-healthy-information-system-42-measures).

<span id="ref-18" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[18] <em>Comprendre et anticiper les attaques DDoS</em>.  
Guide Version 1.0, ANSSI, mars 2015.  
[https://cyber.gouv.fr/guide-ddos](https://cyber.gouv.fr/guide-ddos).

<span id="ref-19" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[19] <em>Security recommendations for TLS</em>.  
Guide SDE-NT-035-EN v1.1, ANSSI, janvier 2017.  
[https://cyber.gouv.fr/en/publications/security-recommendations-tls](https://cyber.gouv.fr/en/publications/security-recommendations-tls).

<span id="ref-20" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[20] <em>Protection du potentiel scientifique et technique de la nation</em>.  
Guide ANSSI-PA-049 v1.0, ANSSI, avril 2018.  
[https://cyber.gouv.fr/guide-zrr](https://cyber.gouv.fr/guide-zrr).

<span id="ref-21" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[21] <em>Recommendations to secure administration of IT systems</em>.  
Guide ANSSI-PA-022-EN v2.0, ANSSI, avril 2018.  
[https://cyber.gouv.fr/en/publications/recommendations-secure-administration-it-systems](https://cyber.gouv.fr/en/publications/recommendations-secure-administration-it-systems).

<span id="ref-22" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[22] <em>Controlling the digital risk - The trust advantage</em>.  
Guide ANSSI-PA-070-EN v1.0, ANSSI, novembre 2019.  
[https://cyber.gouv.fr/en/publications/controlling-digital-risk-trust-advantage](https://cyber.gouv.fr/en/publications/controlling-digital-risk-trust-advantage).

<span id="ref-23" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[23] <em>EBIOS Risk Manager - Methodological sheets</em>.  
Guide ANSSI-PA-058-EN v1.0, ANSSI, novembre 2019.  
[https://cyber.gouv.fr/en/digital-risk-management](https://cyber.gouv.fr/en/digital-risk-management).

<span id="ref-24" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[24] <em>Recommandations pour la sécurisation de la mise en œuvre du protocole OpenID Connect</em>.  
Guide ANSSI-PA-080 v1.0, ANSSI, septembre 2020.  
[https://cyber.gouv.fr/guide-oidc](https://cyber.gouv.fr/guide-oidc).

<span id="ref-25" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[25] <em>Recommandations relatives à l'interconnexion d'un système d'information à Internet</em>.  
Guide ANSSI-PA-066 v3.0, ANSSI, juin 2020.  
[https://cyber.gouv.fr/guide-interconnexion-si-internet](https://cyber.gouv.fr/guide-interconnexion-si-internet).

<span id="ref-26" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[26] <em>Recommandations pour la mise en œuvre d'un site Web : maîtriser les standards de sécurité côté navigateur</em>.  
Guide ANSSI-PA-009 v2.1, ANSSI, avril 2021.  
[https://cyber.gouv.fr/guide-sites-web](https://cyber.gouv.fr/guide-sites-web).

<span id="ref-27" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[27] <em>Recommandations de sécurité pour l'architecture d'un système de journalisation</em>.  
Guide DAT-PA-012 v2.0, ANSSI, janvier 2022.  
[https://cyber.gouv.fr/guide-journalisation](https://cyber.gouv.fr/guide-journalisation).

<span id="ref-28" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[28] <em>Les essentiels - DevSecOps</em>.  
Guide Version 1.0, ANSSI, février 2024.  
[https://cyber.gouv.fr/publications/devsecops](https://cyber.gouv.fr/publications/devsecops).

<span id="ref-29" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[29] <em>Recommandations de sécurité pour un système d'IA générative</em>.  
Guide ANSSI-PA-102 v1.0, ANSSI, avril 2024.  
[https://cyber.gouv.fr/guide-ia-generative](https://cyber.gouv.fr/guide-ia-generative).

<span id="ref-30" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[30] <em>Instruction interministérielle n°901</em>.  
Référentiel Version 1.0, ANSSI, janvier 2015.  
[https://cyber.gouv.fr/ii901](https://cyber.gouv.fr/ii901).

<span id="ref-31" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[31] <em>Prestataires d'audit de la sécurité des systèmes d'information. Référentiel d'exigences</em>.  
Référentiel Version 2.1, ANSSI, octobre 2015.  
[https://cyber.gouv.fr/referentiels-dexigences-pour-la-qualification](https://cyber.gouv.fr/referentiels-dexigences-pour-la-qualification).

<span id="ref-32" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[32] <em>Instruction générale interministérielle n°1300</em>.  
Référentiel, SGDSN, août 2021.  
[https://cyber.gouv.fr/igi1300](https://cyber.gouv.fr/igi1300).

<span id="ref-33" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

[33] <em>Prestataires de services d'informatique en nuage (SecNumCloud). Référentiel d'exigences</em>.  
Référentiel Version 3.2, ANSSI, mars 2022.  
[https://cyber.gouv.fr/secnumcloud](https://cyber.gouv.fr/secnumcloud).

---

版本 1.0 - 2024/04/29 - ANSSI-PA-102

Licence ouverte / Open Licence 授權 (Étalab - v2.0)  
ISBN：978-2-11-167169-0（紙本）  
ISBN：978-2-11-167170-6（數位）  
法定送存日期：2024 年 9 月

**AGENCE NATIONALE DE LA SÉCURITÉ DES SYSTÈMES D'INFORMATION**

ANSSI - 51 boulevard de La Tour-Maubourg, 75700 PARIS 07 SP

cyber.gouv.fr / conseil.technique@ssi.gouv.fr
