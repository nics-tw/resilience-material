---
description: "英國政府 AI 實務指南（AI Playbook for the UK Government）中文譯本，提出公部門使用 AI 的 10 項原則，涵蓋組建團隊、採購、倫理、法律與資安等實務指引。"
toc_max_heading_level: 4
---

# 英國政府 AI 實務指南

> 本文翻譯自：英國政府數位服務局（GDS）發布 Artificial Intelligence Playbook for the UK Government（2025 年 2 月，ISBN 9781036688745）  
> 原文連結：https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government  
> 翻譯日期：2026-10-29
>
> 授權：© 皇家著作權（Crown copyright）2025。原文為英國政府數位服務局（Government Digital Service, GDS）之原創作品，依[英國開放政府授權條款 v3.0（Open Government Licence v3.0）](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/)釋出；本譯文依該授權條款翻譯及改作，非英國政府官方譯本。Contains public sector information licensed under the Open Government Licence v3.0.  
> 更動：未收錄原文封面、目錄、誌謝及更新紀錄。
>
> 譯文與原文如有歧異，以原文為準。

## 序 {#foreword}

我很高興向各位介紹《英國政府 AI 實務指南》。本指南更新並擴充了《[英國政府生成式 AI 框架](https://www.gov.uk/government/publications/generative-ai-framework-for-hmg)》，將協助政府部門與公部門組織以安全、有效且負責任的方式，善用更廣泛的 AI 技術所帶來的力量。

2025 年 1 月，政府發布了《[AI 機會行動計畫](https://www.gov.uk/government/publications/ai-opportunities-action-plan/ai-opportunities-action-plan#lay-the-foundations)》，提出一份大膽的發展路線圖，力求充分發揮 AI 的潛力，以推動經濟成長，並為全英國人民帶來實質效益。

《AI 實務指南》的發布，彰顯了公部門在 AI 領域已展現的專業能力與卓越成果。本指南以協作方式制定，匯集了眾多政府部門、公部門機構、學術界及產業界的意見，反映出我們持續與更廣泛的公民社會互動並向其學習的承諾。

《AI 實務指南》將協助公部門更清楚地了解 AI 能做什麼、不能做什麼，以及如何降低 AI 帶來的風險。本指南也將有助於確保 AI 技術以負責任且有益的方式部署，守護我們所服務之民眾的安全、福祉與信任。

AI 改造公共服務的潛力極為龐大，為我們帶來前所未有的契機，讓我們得以跳脫既有模式、以更少的資源成就更多。AI 已經在協助公務員減少處理重複性工作的時間，讓教師能夠為學生量身打造課程，更能透過 AI 輔助診斷，讓醫師更快掌握攸關生死的關鍵洞察。

然而，我們的 AI 發展之路才剛起步。《AI 實務指南》是一個起點，我們將持續修訂與改進，協助英國公部門成為負責任使用 AI 技術的領航者。隨著技術演進，我們的做法也將與時俱進，確保我們站在負責任創新的最前線，並始終秉持「技術必須服務人民」的原則。

我要向所有為這份《AI 實務指南》貢獻專業知識的政府內外人士致上誠摯的謝意。我期待與各位持續合作，一同學習如何以安全、負責任且有效的方式運用 AI，提供更聰明、更快速且更能回應社會整體需求的解決方案。

<strong>Feryal Clark 國會議員</strong>  
AI 暨數位政府政務次長  
英國科技創新部（DSIT）

## 前言 {#preface}

2024 年 1 月，我們發布《[英國政府生成式 AI 框架](https://www.gov.uk/government/publications/generative-ai-framework-for-hmg)》時，曾將其形容為「不完整」且「動態」的。在這個快速變化的領域中，我們並未佯稱掌握所有答案，而是致力於為公務人員提供有幫助且實用的指引，協助他們有信心且負責任地運用生成式 AI，並將其用在最關鍵之處。

自第一版發布以來，變化的步調並未趨緩，各界對生成式 AI 及其他形式 AI 的關注也與日俱增。英國政府始終相信，AI 具有推動生產力、創新與經濟成長的力量。2021 年，《[國家 AI 戰略](https://www.gov.uk/government/publications/national-ai-strategy)》提出了 AI 的 10 年願景；2023 年的《[支持創新的 AI 監管政策](https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper)》（A pro-innovation approach to AI regulation）白皮書，則闡述了政府對於建立符合比例、具前瞻性且支持創新的 AI 監管框架的提案。2025 年，《[AI 機會行動計畫](https://www.gov.uk/government/publications/ai-opportunities-action-plan/ai-opportunities-action-plan#lay-the-foundations)》進一步說明政府可如何運用 AI 提升生產力並改善服務。

本更新版本的框架已擴充納入新的發展，我們也將其更名，以涵蓋目前所有形式的 AI。除了整體概述之外，本版也為有興趣的讀者提供各 AI 領域的入門介紹，並附上學習資源連結，供希望深入了解的讀者參考。《AI 實務指南》現已涵蓋以 AI 系統使用者為對象進行研究這項重要且新興的專業領域，並探討這些系統所面臨的新興資安威脅，以及攻擊者如何利用 AI 製造新的威脅。

我也要與 Clark 次長一同感謝所有為這份《AI 實務指南》貢獻心力的人士。本指南是政府部門、非部會公共機構（Arm's length bodies，簡稱 ALB）、其他公部門組織、學術機構及產業夥伴等各方專家共同努力的成果。隨著我們持續攜手推動安全、負責任且有效地使用 AI，我期待這個持續壯大的社群能帶來更廣泛的合作與更多貢獻。

<strong>David Knott</strong>  
政府技術長  
英國科技創新部（DSIT）

## 原則 {#principles}

<p style={{fontSize: '1.15em'}}>我們制定了 10 項通用原則，用以指導政府機關安全、負責任且有效地使用 AI。《[支持創新的 AI 監管政策](https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper)》白皮書提出了 [5 項原則](https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper#annex-a-implementation-of-the-principles-by-regulators)供監管機關參考，以引導各產業的 AI 發展。本實務指南以這些原則為基礎，進一步定義了 10 項核心原則，適用於政府及公部門組織的 AI 應用。</p>

- [原則 1：了解 AI 是什麼及其限制](#principle-1)
- [原則 2：合法、合乎倫理且負責任地使用 AI](#principle-2)
- [原則 3：了解如何在資安防護下使用 AI](#principle-3)
- [原則 4：在適當階段保有有意義的人類控制](#principle-4)
- [原則 5：了解如何管理 AI 的完整生命週期](#principle-5)
- [原則 6：依任務選用合適的工具](#principle-6)
- [原則 7：保持開放與協作](#principle-7)
- [原則 8：從一開始就與採購同仁合作](#principle-8)
- [原則 9：具備實作與使用 AI 解決方案所需的技能及專業知識](#principle-9)
- [原則 10：將這些原則與組織內部政策結合運用，並建立適當的保證機制](#principle-10)

您可以取得[這 10 項原則的海報](https://www.gov.uk/government/publications/ai-playbook-for-the-uk-government)，張貼於所屬政府機關內。

### <strong>原則 1：</strong><span style={{fontWeight: 'normal'}}>了解 AI 是什麼及其限制</span> {#principle-1}

AI 是一個廣泛的領域，其研究與創新發展迅速，各界對其潛力與風險皆有諸多論述。您應該學習 AI 技術，以了解它能做什麼、不能做什麼，以及它可能帶來的風險。

<span id="translator-note-1-ref" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

目前的 AI 系統缺乏推理能力與情境感知 <sup>[[譯注 1]](#translator-note-1)</sup>，其限制會因您所使用的工具及其運作環境而異。AI 系統的準確度也無法獲得保證。您應該了解[如何安全且負責任地使用 AI 工具](#principle-2)，運用各種技術來提升其輸出的準確度與正確性，並建立相應的測試程序。

您可以在「[認識 AI](#understanding-ai)」章節中進一步了解 AI 的定義及其能力。

<span id="translator-note-1" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>譯注 1：本指引發布於 2025 年 2 月。此後，具推理能力的大型語言模型已有顯著進展，但其推理結果仍不穩定，也難以掌握使用者未提供的背景脈絡，因此使用時仍需人工判斷與查核。 <a href="#translator-note-1-ref" aria-label="回到正文">↩</a></p>

### <strong>原則 2：</strong><span style={{fontWeight: 'normal'}}>合法、合乎倫理且負責任地使用 AI</span> {#principle-2}

AI 解決方案帶來特定的法律與倫理考量。您對 AI 工具的使用必須合法且負責任。您應該就 AI 的開發與使用尋求法律建議，並在推行初期（包括產品開發期間）與組織內的合規、法律及資料保護專家合作。舉例而言，您可以就平等影響、公平性、智慧財產權及[其他法律議題](#example-legal-issues)尋求建議。

您應該就 AI 的使用尋求[資料保護方面的建議](#data-protection-and-privacy)，相關建議可來自您的法律顧問或資料保護長。AI 系統可能處理個人資料，因此您需要從一開始就考量如何保護這些個人資料、遵循資料保護法規，並將隱私侵擾的風險降至最低。

您應該在從設計到部署的整個專案流程中，建立處理倫理議題的方式並加以溝通，使多元且包容的參與融入專案生命週期。您應該同時考量本實務指南中所提出的[倫理原則](#ethics)，並建立適合您技術與部署情境的健全措施。

AI 模型是透過資料進行訓練的，而這些資料可能包含偏見或有害的內容。因此，AI 系統可能會展現出偏見並產生有害的輸出，例如對特定群體或個人做出不公平、帶有成見或貶損的呈現。在整個開發生命週期中，您都應該考量所有潛在的偏見來源，包括不具代表性的資料集，以及會造成不公平或不良影響的部署情境。

您必須確保 AI 系統對利害關係人及整體公民社會產生正面影響，同時盡可能降低潛在危害。在定義與部署 AI 系統時，您必須透過[使用者研究](#user-research-for-ai)，並適當地與公眾（包括公民社會團體、代表性不足的個人、最可能受到傷害者、非政府組織（NGO）、學術界及產業界）互動，了解民眾的需求與優先事項。

您應該了解並管理所規劃使用之 AI 系統的環境影響。您也應僅在 AI 技術具有相關性、適當且符合比例時才使用。請根據您的組織需求，選擇最合適且永續的方案。

更多資訊請參閱「[安全且負責任地使用 AI](#using-ai-safely-and-responsibly)」章節。

### <strong>原則 3：</strong><span style={{fontWeight: 'normal'}}>了解如何在資安防護下使用 AI</span> {#principle-3}

在建置與部署 AI 服務時，您必須依《[政府網路安全策略](https://www.gov.uk/government/publications/government-cyber-security-strategy-2022-to-2030)》所述，確保服務在使用上具備資安防護，並能抵禦網路攻擊。您的服務必須遵循由中央數位與資料辦公室（CDDO）制定的[安全設計原則](https://www.security.gov.uk/guidance/secure-by-design/)（Secure by Design）以及政府的《[網路安全標準](https://www.security.gov.uk/standards/cyber_standard)》（Cyber Security Standard）。

不同類型的 AI 容易受到不同的[資安風險](#security-risks)影響。部分威脅（例如資料投毒、擾動攻擊、prompt 注入或幻覺）是 AI 特有的問題。然而，AI 系統也可能放大網路釣魚及網路攻擊等一般性風險。您必須了解使用 AI 相關的風險，以及對手可能利用 AI 對您發動攻擊的風險。

為將這些風險降至最低，您應該建置防護措施，並採取技術控管。這些措施包括資安測試，以及在生成式 AI 的情境中，透過內容過濾偵測惡意活動，同時進行驗證檢查，以確保回應內容準確且不會洩漏資料。

您可以在「[資安](#security)」及「[資料保護與隱私](#data-protection-and-privacy)」章節中了解更多資訊。

### <strong>原則 4：</strong><span style={{fontWeight: 'normal'}}>在適當階段保有有意義的人類控制</span> {#principle-4}

您需要監控 AI 的行為，並備妥計畫以防止對使用者造成任何有害影響。這包括確保由人員驗證所有受 AI 影響的高風險決策，以及擬定可進行有意義介入的策略。

對於需要即時回應、無法進行即時人工審查的應用情境（例如聊天機器人），確保在 AI 開發與部署的其他階段維持人類控制是非常重要的。

您應該在部署前充分測試產品，並對上線工具建立健全的保證機制與定期檢查。由於 AI 模型有時可能產生非預期或不準確的結果，納入使用者的回饋意見至關重要。您應該建立相應機制，讓使用者能夠回報問題並觸發人工審查。

您可以在「[人類監督](#human-oversight)」章節中了解更多資訊。

### <strong>原則 5：</strong><span style={{fontWeight: 'normal'}}>了解如何管理 AI 的完整生命週期</span> {#principle-5}

AI 解決方案與其他技術部署一樣，具有完整的產品生命週期，您需要充分理解這一點。您應該知道如何依任務選用合適的工具、能夠完成設定，並備妥適當的資源來支援日常維運。您也應該知道如何更新系統，以及如何在系統使用壽命結束時以符合資安要求的方式將其除役。

您應該了解如何監控並減緩潛在的漂移、偏見，以及在生成式 AI 的情境下可能出現的幻覺。您也應該建立健全的測試與監控程序，以便及早發現這些問題。您應該運用《[技術實務準則](https://www.gov.uk/guidance/the-technology-code-of-practice)》，清楚了解技術部署的生命週期，並了解及採用 NCSC《[雲端安全原則](https://www.ncsc.gov.uk/collection/cloud/the-cloud-security-principles)》。

您應該了解您的解決方案能在整個政府及更廣泛的公部門中帶來哪些效益、支援哪些使用情境及其他應用。《[政府知識資產管理指南](https://www.gov.uk/government/publications/knowledge-asset-management-in-government)》（The Rose Book）提供了全政府知識資產的相關指引，而[政府技術轉移辦公室](https://www.gov.uk/government/organisations/government-office-for-technology-transfer)則可提供支援與資金，協助開發適用於全政府的解決方案。若您開發的是一項服務，則必須採用政府的《[服務標準](https://www.gov.uk/service-manual/service-standard)》（Service Standard）。

您可以在「[建置 AI 解決方案](#building-ai-solutions)」章節中進一步了解 AI 開發的最佳實務。

### <strong>原則 6：</strong><span style={{fontWeight: 'normal'}}>依任務選用合適的工具</span> {#principle-6}

您應該選擇最適合需求的技術。AI 擅長處理許多任務，但市面上有各式各樣的模型與產品。您應該對涉及 AI 的解決方案保持開放態度，因為這些方案能協助組織開發新的或更快速的公共服務交付方式，也能作為跳板，激發對政策與公部門問題更具創意與創新的思考，並協助您的團隊處理耗時的任務。然而，您也應該接受一個可能的結論：有時候 AI 並非解決問題的最佳方案，問題可能透過更成熟的技術更輕鬆地解決。

在實施 AI 解決方案時，您應該選擇最適當的部署模式，並為您的使用情境挑選最合適的模型。您可以在「[辨識 AI 使用情境](#identifying-use-cases-for-ai)」與「[應避免的使用情境](#use-cases-to-avoid)」章節中，了解如何為您的任務或專案選擇合適的技術。

### <strong>原則 7：</strong><span style={{fontWeight: 'normal'}}>保持開放與協作</span> {#principle-7}

政府各部會及更廣泛的公部門中有許多團隊正在工作中使用或探索 AI 工具。您應該善用現有的跨政府社群（例如 [AI 實務社群](https://www.gov.uk/service-manual/communities/artificial-intelligence-community)），這些社群提供了協作解決問題的空間。您也應該與正在處理類似議題的其他政府部門交流，重複利用彼此的構想、程式碼和基礎設施。

在可能的情況下，您應該與更廣泛的公民社會互動，包括對您的專案有興趣的團體、社群，以及非政府組織、學術單位和公眾代表組織。與政府內外的人員合作，將有助於確保我們運用 AI 為個人和整體社會帶來具體效益。請確保在工作啟動之初，就備妥與這些利害關係人互動及溝通的明確計畫。

您應該向公眾公開說明演算法和 AI 系統在公務中的使用方式與應用情境。若您是中央政府部門或屬於適用範圍內的非部會公共機構，則必須使用《[演算法透明度記錄標準](https://www.gov.uk/government/collections/algorithmic-transparency-recording-standard-hub)》（ATRS）。這意味著您必須記錄在決策流程中所使用的任何演算法工具相關資訊，並確保公眾能夠清楚取得這些資訊。ATRS 目前尚未強制所有非部會公共機構及其他公部門機構採用，但我們仍鼓勵您採用。您也應該清楚標示任何提供給公眾的自動化回應。例如，透過聊天機器人介面產生的回應，應該包含類似「本回應由自動化 AI 聊天機器人撰寫」的說明。

更多資訊請參閱「[倫理](#ethics)」章節。

### <strong>原則 8：</strong><span style={{fontWeight: 'normal'}}>從一開始就與採購同仁合作</span> {#principle-8}

AI 是一個快速發展的市場，您應該就專案可能受到的影響向採購同仁尋求具體建議。在導入 AI 的流程中，應儘早與他們聯繫，了解如何在符合採購要求的前提下使用 AI。

您也應該與採購同仁合作，確保無論是內部自行開發的 AI 系統還是向第三方採購的 AI 系統，在負責任且合乎倫理的 AI 使用方面，都維持一致的期望標準。例如，公部門與第三方之間的契約可以在草擬時要求供應商依 [ATRS](https://www.gov.uk/government/collections/algorithmic-transparency-recording-standard-hub) 所列的各項資訊類別揭露相關資訊。更多資訊請參閱「[採購 AI](#buying-ai)」章節。

### <strong>原則 9：</strong><span style={{fontWeight: 'normal'}}>具備實作與使用 AI 解決方案所需的技能及專業知識</span> {#principle-9}

您應該了解使用 AI 工具的技術與倫理要求，並確保團隊已具備相應條件。

您和團隊應該培養使用、設計、建置及維護 AI 解決方案所需的技能，同時留意：開發客製化 AI 解決方案與訓練自有模型所需的專業技能，與透過應用程式介面（API）使用預訓練模型所需的技能有所不同。

決策者、政策專業人員及專案高階負責人（SRO）應該培養所需技能，以了解 AI 的風險與機會，包括其對組織文化、治理、倫理及策略的潛在影響。

您應該參加[公務員學習平台上的免費 AI 課程](https://learn.civilservice.gov.uk/search?q=Generative+AI)，並主動追蹤該領域的最新發展。如需進一步資訊，請參閱「[技能培養與人才延攬](#acquiring-skills-and-talent)」章節。

### <strong>原則 10：</strong><span style={{fontWeight: 'normal'}}>將這些原則與組織內部政策結合運用，並建立適當的保證機制</span> {#principle-10}

這些原則與本實務指南為英國政府使用 AI 工具建立了一致的方法。雖然您在使用 AI 時應該遵循這些原則，但許多政府機關已有各自的治理架構與政策。您應該遵循各機關的專屬政策，尤其是有關資安與資料處理的政策。

您應該理解、監控並降低使用 AI 工具可能帶來的風險。在 AI 解決方案的專案生命週期早期，就應與組織內相關的保證團隊建立聯繫。您應該備妥明確記錄的審查與逐級呈報流程，並設立 AI 審查委員會或計畫層級的委員會。

更多資訊請參閱「[治理](#governance)」章節。

## 認識 AI {#understanding-ai}

<p style={{fontSize: '1.15em'}}>本節說明 AI 是什麼、AI 的主要領域有哪些、AI 與生成式 AI 在政府部門的應用，以及它們的限制。本節支援[原則 1：了解 AI 是什麼及其限制](#principle-1)。</p>

### 什麼是 AI？ {#what-is-ai}

AI 並非新事物。「人工智慧」一詞是 1956 年在[達特茅斯工作坊](https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth)（Dartmouth workshop）期間創造的，這是一場科學家的聚會，與會者有意探索運算模擬人類推理的潛力。自那時起，AI 的發展反覆出現進展與熱潮，隨後則是興趣與投資減退的時期，稱為「AI 寒冬」（AI winters）。我們採用 [OECD 國家所採用的 AI 定義](https://oecd.ai/en/wonk/ai-system-definition-update)：

<p style={{fontSize: '1.15em'}}>「AI 系統是一種以機器為基礎的系統，針對明確或隱含的目標，從所接收的輸入推論如何生成預測、內容、建議或決策等可影響實體或虛擬環境的輸出。不同的 AI 系統在部署後的自主性與適應性程度各不相同。」</p>

英國政府的文件《[建立支持創新的 AI 監管政策](https://www.gov.uk/government/publications/establishing-a-pro-innovation-approach-to-regulating-ai/establishing-a-pro-innovation-approach-to-regulating-ai-policy-statement)》（Establishing a pro-innovation approach to regulating AI）認為，這些系統之所以「可適應」，是因為它們能找出新的方式來達成人類設定的目標；之所以「自主」，是因為它們一旦完成程式設計，便能以不同程度的自主性運作，包括在沒有人類控制的情況下運作。

### AI 的主要領域 {#fields-of-ai}

AI 由一組複雜且不斷演進的領域組成。這些領域涵蓋廣泛且相互連結的演算法、模型與流程。某一領域的進展通常會在這些技術網路中傳播，賦予前代模型新穎的行為，以及更高的準確度與能力。

下圖說明了 AI 一些既有領域與新興領域之間的相互依存關係。如您所見，要呈現 AI 不斷演進的複雜性是一項具挑戰性的任務。

[![AI 主要領域之間的相互依存關係](./img/uk-ai-playbook-fields-of-ai.png)](./img/uk-ai-playbook-fields-of-ai.png "開啟原圖")

AI 領域的複雜性持續增加：隨著 AI 技術演進，它們往往會分支發展，推進部分研究領域，同時讓其他領域維持不變。例如，在[電腦視覺](#computer-vision)（computer vision, CV）領域，部分舊有系統因其行為簡單、運算與記憶體需求低，以及穩定且經過充分驗證的效能，至今仍蓬勃發展。這些舊有電腦視覺系統屬於[機器學習](#machine-learning)（machine learning, ML）的範疇。然而，較新且能力更強的電腦視覺系統，例如用於自駕或醫學影像的系統，複雜得多，屬於[深度學習](#deep-learning)（deep learning, DL）下的電腦視覺。

隨著軟體與演算法不斷進步，硬體基礎設施也同步發展。傳統中央處理器（computer processing units, CPU）可能難以應付 AI 所需的大量資料與計算。已有新型硬體被導入，以更快速且更有效率的方式訓練與執行 AI 模型。例如，現今最大型的 AI 系統（參數量從數千億到數兆不等）是在由數千個[圖形處理器](https://aws.amazon.com/what-is/gpu/)（graphics processing units, GPU）組成的網路上訓練的，而[張量處理單元](https://cloud.google.com/tpu/docs/intro-to-tpu)（Tensor Processing Units, TPU）與[神經處理單元](https://support.microsoft.com/en-gb/windows/all-about-neural-processing-units-npus-e77a5637-7705-4915-96c8-0c6a975f9db4)（Neural Processing Units, NPU）則越來越常被用來最佳化機器學習的訓練。

以下提供 AI 主要領域的概述。若想更深入了解這些領域，您可以：

- 參加公務員學習平台上提供的[免費數位學習課程](https://learn.civilservice.gov.uk/courses/3TI2CaGVQ8y8Gx06k-0Qsg)
- 運用「[技能培養與人才延攬](#acquiring-skills-and-talent)」章節中提到的其他訓練機會
- 參閱「[AI 洞察](https://www.gov.uk/government/publications/ai-insights)」文章

#### 神經網路 {#neural-networks}

神經網路（neural networks, NN），或稱類神經網路（artificial neural networks, ANN），是一種受人腦中生物神經網路啟發的運算模型。它們[最初於 1940 年代被創造出來，作為機器學習的一個面向](https://cs.stanford.edu/people/eroberts/courses/soco/projects/neural-networks/History/history1.html)，但現在可能被視為更精密的深度學習系統的組成部分。

##### 神經網路如何運作？ {#how-do-nns-work}

神經網路透過在訓練循環中接觸資料來學習。在這些循環中，模型逐步調整網路中不同部分之間的連結，設定相鄰層節點之間的權重。當模型出錯時，網路會將該誤差計算為資料，並檢查偏離了多遠。接著，誤差會沿網路反向調整：以極小的幅度（即[學習率](https://developers.google.com/machine-learning/crash-course/reducing-loss/learning-rate)）更新權重，方向為有助於將該誤差降至最低的方向。在訓練階段重複執行此過程，會調校網路，使其能對從未見過的相關資料忠實地泛化。

##### 神經網路的應用 {#applications-of-nns}

神經網路因具備辨識模式、處理新資料、進行預測及隨時間改善的能力，應用範圍廣泛。神經網路經常被部署於圖像辨識應用、醫學影像、語音辨識模型、自主系統，以及許多其他範例中。

#### 機器學習 {#machine-learning}

機器學習（machine learning, ML）是從資料中學習的 AI 分支。它透過從資料中萃取特徵，並學習這些特徵之間的關係來達成。凡有資料之處，就有從中學習的機會。機器學習能為公部門提供獨特且可量化的資料洞察。在過去，這類洞察往往無法取得、成本過高，或是效用有限、難以長期運用。

##### 機器學習如何運作？ {#how-does-ml-work}

機器學習使用演算法分析資料、學習模式，接著根據新資料做出預測或決策。為有效運作，機器學習系統必須使用經審慎挑選的資訊進行訓練。這項訓練有助於建立一個最佳化的模型，該模型能辨識資料中的相關特徵，並為這些特徵之間的關係賦予權重，以理解它們彼此之間如何關聯。

機器學習系統可以使用「有標籤」或「無標籤」資料訓練，或兩者併用。有標籤資料是事先經過標記或分類的資料。這種訓練方式通常稱為「監督式學習」，因為模型是在有標籤資料的監督下訓練的。訓練資料集中的每個範例都附帶一個正確答案或標籤，模型應該從中學習。使用無標籤資料時，模型被設計為自行辨識模式、分組或結構。這通常稱為「非監督式學習」。

##### 機器學習的應用 {#applications-of-ml}

機器學習模型能從資料中學習、辨識變化，並根據底層資料的變化進行更新，這項能力帶來了許多傳統線性、確定性系統根本無法實現的功能。機器學習模型可作為更大型深度學習模型的組成元件，或在一連串作業中負責資料處理的環節，並支撐許多應用，包括詐欺偵測、回饋分析、圖像處理、摘要等。現代大型語言模型（large language models, LLM）也是機器學習系統的實例。

#### 深度學習 {#deep-learning}

深度學習（deep learning, DL）是機器學習的子集，涉及更複雜的模型結構與架構，包括精密的神經網路，以便從大量資料中學習複雜的模式與表徵。深度學習補充並擴展了機器學習，但對於較簡單的任務，機器學習仍是首選，且在資料較少、運算能力較低的情況下可能更容易實作。深度學習雖然更耗費資源，但擅長處理複雜任務與較大的資料集。

##### 深度學習如何運作？ {#how-does-dl-work}

深度學習模型起初偵測簡單的特徵（例如圖像中的邊緣），再逐步將其組合，以辨識更複雜的模式，例如辨識人臉或理解語音。

##### 深度學習的應用 {#applications-of-dl}

深度學習被用於進階應用，例如生物醫學研究與自動駕駛，也用於圖像與語音辨識、自然語言處理、個人化推薦等。

#### 語音辨識 {#speech-recognition}

語音辨識（speech recognition, SR），有時稱為自動語音辨識（automatic speech recognition, ASR），是機器學習中專門處理語音的領域。語音辨識同時涵蓋將語音轉換為文字的語音轉文字（speech-to-text, STT）系統，以及新的語音轉語音（speech-to-speech, S2S）系統。

##### 語音辨識如何運作？ {#how-does-sr-work}

電腦只能理解數字，因此語音辨識面臨的挑戰，是在保留語音意義與上下文關係的同時，將口說的字詞轉換為數字。為此，語音辨識模型首先將語音轉換為稱為頻譜圖的數值表徵，頻譜圖顯示聲音頻率隨時間的變化。接著深度學習模型分析這些頻譜圖，以辨識聲音、字詞或句子。在語音轉文字中，此過程的結果是書面文字。在語音轉語音中，已辨識的字詞會由另一個模型進一步處理，將文字翻譯成另一種語言，再轉換回口說的字詞。

##### 語音辨識的應用 {#applications-of-sr}

語音辨識近年來已大幅擴展，尤其是在聲音辨識方面。這項技術現今用於銀行業、Siri 與 Alexa 等個人語音助理，以及手機與汽車內建的一般語音辨識功能等。現代語音辨識應用包括通話分析、緊急服務、會議摘要與媒體字幕等。

#### 電腦視覺 {#computer-vision}

電腦視覺（computer vision, CV）是 AI 與機器學習的一個領域，使電腦能夠解讀、分析並理解視覺資訊（圖像與影片），以執行物件辨識、臉部辨識與場景理解等任務。儘管電腦視覺自 1960 年代起便已有研究，但近數十年來在模型架構、硬體效能，以及資料品質與資料量等方面的發展相結合，使其有了長足進展。

##### 電腦視覺如何運作？ {#how-does-cv-work}

電腦視覺系統旨在使圖像資料變得可理解且可解讀，以便能被適當地使用與評估。這些評估最常包括分類、物件偵測、影片分析與圖像分割。

為執行這些任務，電腦視覺使用演算法將圖像分解為像素，並處理這些像素以偵測邊緣、形狀與顏色。系統接著運用這些資訊來辨識物件、人物或場景，類似於我們大腦處理視覺資訊的方式，使電腦能夠辨識圖像的內容。

##### 電腦視覺的應用 {#applications-of-cv}

電腦視覺在許多領域有廣泛應用，例如臉部辨識、品質管制、醫療照護與醫學影像、監控、機器人等。

#### 自然語言處理 {#natural-language-processing}

自然語言處理（natural language processing, NLP）是 AI 中專注於處理人類語言的領域。自然語言處理結合計算語言學與機器學習，分析大量自然語言資料，並理解、解讀、翻譯及生成語言與語言相關資料。廣泛使用的 LLM 是自然語言處理的子集，而自然語言處理的發展[比 LLM 早了數十年](https://georgetownlawtechreview.org/natural-language-processing/GLTR-11-2016/)。

##### 自然語言處理如何運作？ {#how-does-nlp-work}

自然語言處理使用演算法將文字轉換為數值表徵，再由機器學習模型加以處理。此過程包含一系列步驟，包括降噪、分詞、停用詞移除、詞幹擷取或詞形還原、向量化與嵌入。模型運用訓練期間學得的權重，調整輸入資料中不同特徵的重要性，並考量包括字詞順序與上下文關係在內的各種要素，以理解文字的整體意義並產生所需的輸出。

##### 自然語言處理的應用 {#applications-of-nlp}

自然語言處理用於與語言相關的各種應用與任務，包括機器翻譯、文件分類、情緒分析、詞性標記、命名實體辨識、文字摘要與對話式 AI。

對政府部門而言，自然語言處理能在管理與處理來自電子郵件、信件及線上表單等來源的大量人類語言資料方面發揮重要作用，使分析既有效率又有意義。

#### 生成式 AI {#generative-ai}

生成式 AI（generative AI）是 AI 的子集，能透過使用在各領域訓練的機率模型，生成文字、圖像、影片或其他形式的輸出。生成式 AI 從大量經特別策選的訓練資料中學習，以辨別並複製複雜的模式與結構。生成式 AI 模型的輸出會模仿從訓練資料中學得的特徵，使一系列新穎的應用成為可能。這些應用包括個人化內容生成、進階分析與評估，以及輔助創作流程。

公開可用的生成式 AI 工具範例有 ChatGPT、Claude、Gemini 與 Dall-E。生成式 AI 也越來越多地整合至主流產品中，例如 Adobe Photoshop 的 Generative Fill 工具、AWS ChatOps Chatbot、Microsoft 365 Copilot 與 Google Duet AI。

##### 生成式 AI 如何運作？ {#how-does-generative-ai-work}

生成式 AI 使用大量經審慎挑選的資料來訓練模型，使其能學習資料背後的模式與結構。生成式 AI 的一個著名例子是 LLM，這是專門以文字與自然語言資料訓練的大型神經網路，用以生成高品質的文字型輸出。然而，還有許多其他生成式 AI 模型並非純粹以文字為基礎。

模型訓練完成後，生成式 AI 模型便能生成與從訓練資料學得之特徵和關係相一致的新內容。當使用者向 LLM 提供 prompt 或輸入時，模型會根據其從訓練資料中學得的內容，評估各種可能回應的機率，接著選出並呈現最有可能適合該 prompt 的回應。

##### 生成式 AI 的應用 {#applications-of-generative-ai}

生成式 AI 的應用不僅止於簡單生成新的文字或圖像。例如，生成式 AI 在醫學中被用來測試分子結構以進行藥物發現，在金融業則用來生成近似交易與市場狀況的多模態資料曲面，以測試安全性、資安、交易及交易監控模型。生成對抗網路（generative adversarial networks, GAN）也被用於建立合成資料集以訓練機器學習模型，並用於其他領域，例如[深度偽造](https://mitsloan.mit.edu/ideas-made-to-matter/deepfakes-explained)（deepfake）偵測、自駕車的集成模型（model ensembles），以及文字轉圖像合成。您可以在「[AI 在政府部門的應用](#applications-of-ai-in-government)」章節中探索更多生成式 AI 的應用。

如需進一步了解如何建置、微調及使用生成式 AI 解決方案，請參閱我們的「[AI 洞察](https://www.gov.uk/government/publications/ai-insights)」系列文章。

#### 代理式 AI {#agentic-ai}

代理式 AI（agentic AI）是指能在極少人類介入下做出決策並執行行動的自主 AI 系統。這些 AI 代理能夠理解其環境、識別其可用的一組工具與函式，並運用這些工具與函式採取行動以達成目標。

以 AI 代理為基礎的系統使用基礎模型（foundation models），主要是 LLM，使其能力與目標相匹配。例如，訂單處理系統可能有多個 AI 代理自主蒐集定價與市場相關資料。當提出訂單請求時，代理式系統可能運用這些價格，或在發現價格近期未更新時，改用另一個 AI 代理取得目前可得的最新價格。這一切都在背景中自動進行，因為系統知道哪些 AI 代理能執行各項任務。

這些系統聚焦於每個 AI 代理的能力，並讓 AI 模型自行找出達成系統目標的最佳方式，從而提供了一種更簡單的方式來建置強大的 AI 驅動解決方案。這項技術所涉及的高度抽象化，使其更容易建立能充分運用 AI 的更有效率且更有成效的系統。

#### 倫理與社會影響 {#ethics-and-societal-impact}

隨著研究發展，AI 在公部門與日常生活中的存在不斷增加，[倫理與社會考量](#societal-wellbeing-and-public-good)對於 AI 的採用與使用仍然至關重要。

[AI 在政府部門的應用](#applications-of-ai-in-government)帶來重要效益，例如提升生產力與增進服務的可近用性。然而，AI 系統也有其[限制](#limitations-of-ai)，若未以負責任的方式使用且未建立適當的防護措施，可能產生雙面影響。

您可以在「[安全且負責任地使用 AI](#using-ai-safely-and-responsibly)」章節中進一步了解 AI 在法律、倫理與資安方面的影響。

### AI 在政府部門的應用 {#applications-of-ai-in-government}

AI 具備廣泛的能力，多年來一直與政府工作相關。生成式 AI 處理語言並產出新文字、圖像與程式碼的能力，進一步增強了 AI 技術的潛在應用。

您可以在英國國家審計署（National Audit Office, NAO）2024 年發布的報告《[政府對人工智慧的使用](https://www.nao.org.uk/reports/use-of-artificial-intelligence-in-government/)》（Use of artificial intelligence in government）中，找到政府機構如何使用 AI 的概述，包括中央政府支持 AI 導入的計畫。

下表列出 AI 與生成式 AI 技術在政府中潛在應用的一些範例。

<table>
<thead>
<tr><th style={{backgroundColor: 'var(--ifm-background-surface-color)', position: 'sticky', left: '-1px', zIndex: 2, boxShadow: 'inset -1px 0 0 var(--ifm-table-border-color)', minWidth: '6em'}}>應用</th><th style={{minWidth: '12em', backgroundColor: 'rgba(56, 178, 172, 0.12)'}}>AI</th><th style={{backgroundColor: 'var(--ifm-background-surface-color)', minWidth: '12em'}}>生成式 AI</th></tr>
</thead>
<tbody>
<tr><th scope="row" style={{textAlign: 'left', backgroundColor: 'var(--ifm-background-surface-color)', position: 'sticky', left: '-1px', zIndex: 1, boxShadow: 'inset -1px 0 0 var(--ifm-table-border-color)'}}>加快服務交付</th><td style={{backgroundColor: 'rgba(56, 178, 172, 0.12)'}}>機器學習與光學字元辨識（optical character recognition, OCR）演算法可協助每日處理數千封手寫信件，縮短回應時間。</td><td style={{backgroundColor: 'var(--ifm-background-surface-color)'}}>可更快取得相關組織資訊以回答數位查詢，或將電子郵件往來轉送至組織內適當的單位。</td></tr>
<tr><th scope="row" style={{textAlign: 'left', backgroundColor: 'var(--ifm-background-surface-color)', position: 'sticky', left: '-1px', zIndex: 1, boxShadow: 'inset -1px 0 0 var(--ifm-table-border-color)'}}>減輕員工工作量</th><td style={{backgroundColor: 'rgba(56, 178, 172, 0.12)'}}>用於臉部辨識與資料分析的 AI 技術可實現機場護照的自動查驗，讓員工免於執行此項任務。</td><td style={{backgroundColor: 'var(--ifm-background-surface-color)'}}>可建議例行電子郵件回應或電腦程式碼的初稿，作為演算法的自動完成工具。</td></tr>
<tr><th scope="row" style={{textAlign: 'left', backgroundColor: 'var(--ifm-background-surface-color)', position: 'sticky', left: '-1px', zIndex: 1, boxShadow: 'inset -1px 0 0 var(--ifm-table-border-color)'}}>執行複雜任務</th><td style={{backgroundColor: 'rgba(56, 178, 172, 0.12)'}}>機器學習可分析極大型資料集，識別複雜歷史資料中的趨勢與異常，並支援資料驅動決策。</td><td style={{backgroundColor: 'var(--ifm-background-surface-color)'}}>可協助審閱並摘要龐大資訊量，並識別與修正很長的演算法中的錯誤。</td></tr>
<tr><th scope="row" style={{textAlign: 'left', backgroundColor: 'var(--ifm-background-surface-color)', position: 'sticky', left: '-1px', zIndex: 1, boxShadow: 'inset -1px 0 0 var(--ifm-table-border-color)'}}>以更具成本效益的方式執行專業任務</th><td style={{backgroundColor: 'rgba(56, 178, 172, 0.12)'}}>預測分析可識別未來的資源需求，最佳化預算分配與規劃。機器學習可在不同領域偵測詐欺活動，防止財務損失並防範資安威脅。</td><td style={{backgroundColor: 'var(--ifm-background-surface-color)'}}>可摘要包含財務或法律術語等專業用語的文件，或將文件翻譯成多種不同語言。</td></tr>
<tr><th scope="row" style={{textAlign: 'left', backgroundColor: 'var(--ifm-background-surface-color)', position: 'sticky', left: '-1px', zIndex: 1, boxShadow: 'inset -1px 0 0 var(--ifm-table-border-color)'}}>提升服務品質</th><td style={{backgroundColor: 'rgba(56, 178, 172, 0.12)'}}>推薦系統可協助使用者瀏覽政府網頁並找到所需資訊。AI 也可分析數千則回饋訊息並提出服務改善建議。</td><td style={{backgroundColor: 'var(--ifm-background-surface-color)'}}>可提升網頁資訊的可讀性與無障礙程度，例如簡化複雜語言、改善版面格式，以及為圖像生成替代文字。</td></tr>
</tbody>
</table>

「[辨識 AI 使用情境](#identifying-use-cases-for-ai)」章節可協助您選擇適當的 AI 工具應用。如需其中部分應用的實際範例，請參閱附錄「[公部門 AI 應用案例](#appendix-example-ai-use-cases-in-the-pub)」。

然而，AI 系統仍有其限制。您應該確保自己了解這些限制，並在任何 AI 解決方案中建立適當的測試與控制措施。

### AI 的限制 {#limitations-of-ai}

AI 的能力會隨時間不斷提升。然而，它們並不能解決所有問題。AI 系統的部分限制包括：

- 偏見：AI 系統缺乏意識，其輸出往往會複製訓練資料中存在的偏見。例如，其效能可能受到模型偏差（模型中固有的偏離，導致預測值與實際值之間出現誤差）與演算法偏見（指模型結果中的系統性不平等）的影響。如需更多資訊，請參閱《[演算法決策偏見檢視](https://assets.publishing.service.gov.uk/media/60142096d3bf7f70ba377b20/Review_into_bias_in_algorithmic_decision-making.pdf)》（Review into bias in algorithmic decision-making）與《[AI 保證入門指南](https://assets.publishing.service.gov.uk/media/65ccf508c96cf3000c6a37a1/Introduction_to_AI_Assurance.pdf)》。關於偏見的倫理影響，請參閱「[公平性、偏見與歧視](#fairness-bias-and-discrimination)」章節
- 資料量與資料品質：AI 系統高度依賴資料的品質與數量來驅動準確度。資料不足可能導致模型無法有效泛化，同樣地，若未妥善管理，品質不佳、帶有偏見或含有雜訊的資料可能導致不準確的結果
- 準確度：要打造出在所有條件下都能提供 100% 準確輸出的 AI 系統並不容易。您必須清楚了解您是以哪些客觀衡量標準來評估 AI 輸出，以及會影響這些標準的任何因素
- 透明度與可解釋性：部分 AI 模型（例如深度學習架構，以及卷積神經網路或遞迴神經網路）可能極為複雜，以致難以追溯特定輸入如何導致特定輸出
- 成本與永續性：視您所使用的工具而定，AI 的導入可能複雜、耗時，且運算成本可觀。維護這些系統、視需要以新資料更新，並確保其效能長期保持穩定，都需要持續的投資。重要的是考量部署 AI 系統對永續性的影響，並檢視是否有更好的替代方案

生成式 AI 也有其他特定的限制。您需要了解這些限制，並在組織中使用生成式 AI 時，建立檢查與保證機制。

- 幻覺（亦稱虛構，confabulation）：LLM 與其他機率式生成模型容易產生看似合理、實際上卻可能與事實不符的內容，因為它們是根據從訓練資料中學得的模式，針對特定輸入傳回最可能的輸出來生成內容，而並未真正理解內容
- 缺乏批判性思考、個人經驗與判斷力：儘管部分以 LLM 為基礎的 AI 系統能呈現出推理的樣貌，其輸出也可能看起來像是出自人類之手，但它們絕對不具備感知能力
- 機敏或不適當的情境：若未妥善引導，LLM 可能生成冒犯性或不適當的內容，因為它們可能複製訓練資料中存在的任何偏見或具毒性的素材
- 領域專業知識：LLM 並非領域專家。它們無法取代專業建議，尤其是在法律、醫療或其他關鍵領域，因為這些領域需要精確且與情境相關的資訊
- 動態即時資訊檢索：部分知名的 LLM，例如 ChatGPT、Gemini 與 Copilot，現在已能在其結果中納入對即時網際網路資料的存取。但仍有許多 LLM 無法即時存取網際網路，或其訓練集以外的資料

## 建置 AI 解決方案 {#building-ai-solutions}

<p style={{fontSize: '1.15em'}}>本節概述您在建置 AI 解決方案時需要採取的實務步驟，包括定義目標、組建團隊、管理業務變革、採購 AI 以及建置解決方案。本節支援以下原則：</p>

- <span style={{fontSize: '1.15em'}}>[原則 1：了解 AI 是什麼及其限制](#principle-1)</span>
- <span style={{fontSize: '1.15em'}}>[原則 3：了解如何在資安防護下使用 AI](#principle-3)</span>
- <span style={{fontSize: '1.15em'}}>[原則 4：在適當階段保有有意義的人類控制](#principle-4)</span>
- <span style={{fontSize: '1.15em'}}>[原則 5：了解如何管理 AI 的完整生命週期](#principle-5)</span>
- <span style={{fontSize: '1.15em'}}>[原則 6：依任務選用合適的工具](#principle-6)</span>
- <span style={{fontSize: '1.15em'}}>[原則 8：從一開始就與採購同仁合作](#principle-8)</span>
- <span style={{fontSize: '1.15em'}}>[原則 9：具備實作與使用 AI 解決方案所需的技能及專業知識](#principle-9)</span>
- <span style={{fontSize: '1.15em'}}>[原則 10：將這些原則與組織內部政策結合運用，並建立適當的保證機制](#principle-10)</span>

<p style={{fontSize: '1.15em'}}>然而，遵循本節的指引僅是建置 AI 解決方案所需工作的一部分。您還需要確保[以安全且負責任的方式使用 AI](#using-ai-safely-and-responsibly)。</p>

### 組建團隊 {#building-the-team}

如同任何其他數位服務，開發 AI 專案需要的不只是技術。您需要在具備多元專業知識的跨領域團隊中進行協作。

《英國政府數位服務設計手冊》提供[逐步指引，說明如何為數位服務的開發與管理組建服務團隊](https://www.gov.uk/service-manual/the-team/set-up-a-service-team)。在 AI 專案啟動之初，您需要組建服務團隊，並確認與其他團隊及部門之間的關鍵合作關係。

您的最小可行 AI 團隊必須能夠：

- 識別[使用者需求](https://www.gov.uk/service-manual/user-centred-design/user-needs.html)與[無障礙服務需求](https://www.gov.uk/service-manual/helping-people-to-use-your-service/making-your-service-accessible-an-introduction#meeting-government-accessibility-requirements)
- 管理利害關係人及其他團隊並向其報告，與不同領域的專家協作
- 運用[敏捷方法論](https://www.gov.uk/service-manual/agile-delivery)設計、建置、測試及迭代 AI 產品
- 確保以負責任的方式開發合法、合乎倫理、具資安防護，且從設計階段即確保安全的 AI 服務
- 能夠以合乎倫理、安全且符合資安要求的方式蒐集、處理、儲存及管理資料
- 與真實使用者進行測試，並衡量服務的績效表現
- 支援服務的正式營運，進行迭代並將其除役

您可以運用《[政府數位與資料專業能力框架](https://ddat-capability-framework.service.gov.uk/)》來識別團隊中的技能缺口、預測人力需求，並撰寫有效且一致的職缺公告。請留意，您的能力需求會隨著專案生命週期而改變，可參閱《英國政府數位服務設計手冊》了解[在專案不同階段所需的角色配置](https://www.gov.uk/service-manual/the-team/set-up-a-service-team#the-service-team-you-need-in-each-phase)。

您需要在技術專業與領域專業之間取得適當的平衡，具體取決於專案的性質。除了組建具備合適技能的團隊之外，也應確保團隊涵蓋多元的群體與觀點，以協助您持續警覺偏見與歧視的風險。您的團隊應該包含以下人員，或能夠與其協作：

- 了解背景以及對使用者與服務之影響的業務領導者與專家
- 熟悉相關資料、知道如何有效運用資料，以及如何建置、訓練和測試模型的資料科學家
- 能夠建置並整合解決方案的軟體工程師
- 能夠協助了解使用者需求並設計出優質使用體驗的使用者研究員與設計師
- 法務、採購與資安同仁，以及倫理與資料隱私專家，協助您打造安全且負責任的 AI 解決方案

考量目前 AI 人才短缺的現況，建議採取結合新進招募、[與承包商或第三方合作](https://www.gov.uk/service-manual/the-team/working-contractors-third-parties)，以及內部技能提升的綜合策略。

#### 技能培養與人才延攬 {#acquiring-skills-and-talent}

在數位領域工作所需的專業技能，已列於《[政府數位與資料專業能力框架](https://www.gov.uk/government/collections/digital-data-and-technology-profession-capability-framework#it-operations-job-family)》中。關於如何建立數位與資料團隊，您可以在《[英國政府數位服務設計手冊](https://www.gov.uk/service-manual)》中找到更多資訊。

由於 AI 技能需求極高，將其納入政府人才策略至關重要。目前，政府數位與資料專業體系的做法是將 AI 模組與學習教材整合至現有的人才培育方案中。您也可以透過借調資深數位人才，以及與資料工程等相關專業的內部協作來取得 AI 技能。

在整個公務體系中提升 AI 的普遍認知，並為現有的數位與資料專業人員進行 AI 技能提升，仍然是關鍵要務。每位公務員每年可享有[最多 5 天的學習時間](https://www.gov.uk/guidance/training-and-development-opportunities-in-the-the-civil-service#building-skills-and-competencies)，部分部門允許的天數更多。重要的是，您的團隊成員必須擁有充足的時間與資源來更新其知識與技能。資料、分析及數位專業人員若能使用沙箱及實驗空間，以安全且符合資安要求的方式進行 AI 實驗，也將從中受益。

CDDO 於 2023 年及 2024 年針對 AI 所進行的跨政府使用者研究，識別出以下 5 類學習者群體。

1. 初學者：剛接觸 AI 的公務員，需要熟悉其概念、效益、限制與風險，才能安全、負責任且有效率地使用 AI 工具。針對此類受眾的學習內容應該著重於提升對 AI 的理解。
2. 政府數位與資料職系以外的技術職務人員：指從事第一線業務執行、政策制定等職務的公務員，他們可能在工作中運用 AI 來執行資訊檢索、文字或圖像生成等任務。針對此類受眾的學習內容應該提供必要的知識與技能，使其能有效且負責任地使用適當的 AI 工具，尤其應關注生成式 AI、其限制以及 prompt 工程。
3. 資料與分析專業人員：從事資料蒐集、組織、分析與視覺化工作的公務員，其 AI 專業程度各異。針對此類受眾的學習內容應該深化其對 AI 的理解，重點放在 AI 的導入與應用，以促進自動化資料分析、複雜資訊的綜合整理，以及預測模型的建立。
4. 數位專業人員：具備進階數位技能的公務員，可能參與政府 AI 解決方案的開發工作。針對此類受眾的學習內容應該涵蓋與推動 AI 創新相關的技術面向及實施挑戰，並提供與領先業界及學術機構合作的機會。
5. 領導階層：負責在政府內部建立 AI 就緒文化的決策者及資深公務員。針對此類受眾的學習內容應該提供非數位及資料專業人員也能輕易理解與參與的資源與工作坊，並聚焦於 AI 最新趨勢，包括其對組織文化、治理、倫理及策略的潛在影響。

英國科技創新部（DSIT）轄下的 AI 政策署已與 [Innovate UK](https://www.ukri.org/councils/innovate-uk/) 及[艾倫‧圖靈研究所](https://www.turing.ac.uk/)合作發布《[企業 AI 技能指引](https://iuk.ktn-uk.org/news/ai-skills-for-business-guidance-feedback-consultation-call-from-the-alan-turing-institute/)》。雖然該指引是為企業設計，但針對掌握 AI 機會以及應對 AI 實務挑戰所需的知識與技能，提供了實用的概覽。

##### 學習資源 {#learning-resources}

<span id="translator-note-2-ref" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

我們已推出一系列免費線上學習資源供所有公務員使用。<sup><a href="#translator-note-2">[譯注 2]</a></sup>這些資源涵蓋多項主題：

- [AI 與生成式 AI 的基礎知識](https://learn.civilservice.gov.uk/courses/3TI2CaGVQ8y8Gx06k-0Qsg)，包括其能力與限制
- [理解 AI 倫理](https://learn.civilservice.gov.uk/courses/f7Sf3JPkTQiwYgr2qatDEw)
- [AI 的商業價值](https://learn.civilservice.gov.uk/courses/oPEgywmEQumlVAmXlgnRqw)
- 主要[生成式 AI 工具與應用程式](https://learn.civilservice.gov.uk/courses/P1HGnf2xQqeJraSkweLvXg)概覽
- 運用 [LLM](https://learn.civilservice.gov.uk/courses/hSsuur6CR-K_-QsXhUxO0Q)、[機器學習與深度學習](https://learn.civilservice.gov.uk/courses/Bv0vdvyaQ7GuzX2Qgg46oA)、[自然語言處理與語音辨識](https://learn.civilservice.gov.uk/courses/yBJYpdlUSEmpVWi1YLImUw)，以及[電腦視覺](https://learn.civilservice.gov.uk/courses/OMT6z8o0S9yhQaIP8dbTQg)的相關課程
- 可取得各 AI 領域證書的[技術課程體系](https://learn.civilservice.gov.uk/courses/tULvvOtbQaGmjLo9bazHtQ)

AI 課程可於[公務員學習平台](https://learn.civilservice.gov.uk/courses/3TI2CaGVQ8y8Gx06k-0Qsg)免費取得，此外 [Government Campus 亦提供一系列 AI 課程](https://prospectus.governmentcampus.co.uk/04-artificial-intelligence/)，可透過學習框架存取。

高階公務員，以及 Grade 7、Grade 6 職級人員亦可報名[數位卓越計畫](https://cddo.blog.gov.uk/2023/01/11/the-digital-excellence-programme/)中的 AI 課程。該計畫由 CDDO 與政府技能與課程組（GSCU）共同設計，旨在協助數位與資料專業以外的領導者成為政府數位轉型的先驅。

<span id="translator-note-2" style={{display: 'block', scrollMarginTop: 'calc(var(--ifm-navbar-height) + 1rem)'}}></span>

<p style={{fontSize: '0.9em', color: 'var(--ifm-color-emphasis-700)'}}>譯注 2：原文所列學習資源係以英國公務員為對象。臺灣讀者可參閱數位發展部發布之<a href="https://moda.gov.tw/digital-affairs/digital-service/ai-resource/18248">《公部門人工智慧應用參考手冊》</a>，以及行政院人事行政總處<a href="https://elearn.hrd.gov.tw/mooc/index.php">「e等公務園+學習平臺」</a>等資源。 <a href="#translator-note-2-ref" aria-label="回到正文">↩</a></p>

:::note[實務建議]

- [ ] 充分利用現有的訓練資源，包括[公務員學習平台](https://learn.civilservice.gov.uk/courses/3TI2CaGVQ8y8Gx06k-0Qsg)上的資源。
- [ ] 組建具備所需一切專業知識與支援的跨領域團隊。
- [ ] 運用多元的人才招募策略，並提升團隊中現有數位與資料專業人員的技能。
- [ ] 考慮為資料、分析及數位專業人員提供沙箱與安全空間，讓他們能在符合資安要求的情況下進行 AI 實驗。

:::

#### 協同合作 {#working-collaboratively}

您需要透過協作來開發有效的 AI 解決方案。您的團隊應該與內部及外部利害關係人建立並維持關係，而這些利害關係人對 AI 技術的熟悉程度各有不同。

您必須準備好與[組織內的其他團隊](https://www.gov.uk/service-manual/the-team/set-up-a-service-team#working-with-other-teams-in-your-organisation)合作，以彌補團隊中偶爾出現的知識與能力缺口。建置 AI 解決方案需要產業知識，而擴展與部署這些解決方案則需要軟體及／或技術基礎設施團隊的意見。及早讓這些團隊參與，有助於明確訂定擬議解決方案的需求與參數，並為專案成功鋪路。

為避免各自為政與工作重複，請尋找參與跨政府及產業活動的機會，協助您的團隊掌握最新發展與最佳實務。

例如，可以考慮加入 [AI 實務社群](https://www.gov.uk/service-manual/communities/artificial-intelligence-community)。該社群每月舉辦會議，供在公部門從事 AI 工作或對 AI 感興趣的人員參與。您可以透過[專屬表單](https://www.us14.list-manage.com/subscribe?u=751cf84762295209ed8291813&id=db38e5da8d)報名加入此社群。

根據專案的性質，您應該考慮[與產業專家及學術單位合作](https://www.gov.uk/government/news/whitehall-set-to-bring-in-ai-and-data-experts-under-plans-to-turbocharge-productivity)，以促進知識交流並取得前瞻研究成果。此外，與更廣泛的公民社會互動，將有助於您了解民眾的價值觀、關切事項與優先事項，確保您的 AI 解決方案能滿足我們所服務之公眾的需求。

### 定義目標 {#defining-the-goal}

如同所有技術一樣，使用 AI 是達成目的的手段，而非目的本身。無論您是規劃首次使用 AI，還是推動更廣泛的轉型計畫，都應該明確掌握以下事項：

- 您希望達成的目標
- 使用者的需求
- 哪些環節能最有效地運用 AI 技術，以及哪些環節應該完全避免使用

舉例而言，您可以運用 AI 來自動化及簡化流程、最佳化資源運用、促進資料驅動的決策，以及提升部分服務的品質與無障礙程度。使用生成式 AI 的目標可以包括改善公共服務或生產力、提升員工滿意度、節省成本或降低風險。

以下各節將協助您了解 AI 在何種情況下可能是適合您專案的工具。

#### AI 的使用者研究 {#user-research-for-ai}

使用者研究（UR）對 AI 專案的成功可能至關重要。它是與政府內外人員互動的重要機制，有助於了解他們的需求、價值觀與優先事項。使用者研究能提供關鍵洞察，讓我們理解未來使用該產品或服務的人如何行動、思考與感受。這些洞察協助我們確保運用 AI 為個人及整體社會帶來實質效益。這也是一個令人振奮的協作機會，可以共同設計實驗方法，包括制定評量指標，以支援 AI 解決方案的持續改善。

為 AI 專案進行使用者研究，有助於讓人類持續參與流程，並理解 AI 將複製或模仿的人類智慧。透過使用者研究，您得以觀察人們如何完成任務與解決問題、理解他們的態度，並發掘可能影響 AI 解決方案採用與使用的文化議題。這些洞察將協助您找出人類需要參與的環節與方式。您可以在《英國政府數位服務設計手冊》中找到[如何進行使用者研究](https://www.gov.uk/service-manual/user-research)的相關資訊。

開發 AI 產品與服務涉及一些特定活動，而使用者研究在這些活動中特別有用。其中部分對您的 AI 專案至關重要，部分則可補充既有的資料科學程序。這些活動包括：

- [了解 AI 是否為合適的工具](#identifying-use-cases-for-ai)：及早進行使用者研究，觀察並訪談參與程序的相關人員，無論是內部使用者或一般民眾。這有助於了解使用者的問題與期望。在此階段，使用者研究員可與業務分析師合作，找出業務程序中的效率改善空間並衡量不滿意程度。這將有助於建立指標基準線，作為衡量專案成果的依據。使用者研究的洞察也能協助您在處理主觀性輸出時，釐清適當的模型準確度水準，並了解現有人工程序中存在的偏見
- 定義績效指標：使用者研究員可與分析同仁合作，運用研究洞察來定義模型與系統指標，以及衡量持續性效能的方法論
- [準備資料](#identifying-use-cases-for-ai)：了解使用者使用哪些資料，以及他們如何思考和談論某項活動。這將有助於您尋找、分類及摘要適當的訓練資料。若您需要人類判斷來對訓練資料進行正確標註，使用者研究員可在監督式學習中提供協助。關於偏見如何影響標註，請參閱「[公平性、偏見與歧視](#fairness-bias-and-discrimination)」章節
- 合成資料：使用者研究員可透過制定與管理將領域專家（SME）納入流程的程序，協助審查及評估所產生之合成資料的適當性。若您計畫使用合成資料，請查閱英國統計管理局（UKSA）發布的《[關於建立與使用合成資料的倫理考量](https://uksa.statisticsauthority.gov.uk/publication/ethical-considerations-relating-to-the-creation-and-use-of-synthetic-data/pages/2/#:~:text=Synthetic%20data%20are%20an%20artificial,re%2Didentification%20is%20almost%20impossible.)》（Ethical considerations relating to the creation and use of synthetic data）。
- 評估模型的輸出：除了統計評估等方法外，以使用者樣本測試模型輸出的準確度與相關性也是良好實務。在訓練模型時，應考量採用人類回饋強化學習（RLHF）等方法，例如對不同輸出進行排序。在處理難以明確定義但容易判斷的任務時，人類特別能發揮作用，例如產出不含偏見、毒性或其他有害內容的文字
- 衡量產品的易用性：觀察使用者如何回應及使用 AI 系統的輸出，將有助於了解他們能否有信心地完成任務。將此類測試設計納入 AI 解決方案的監控方式中，以便透過使用者行為及隨時間的變化，更深入了解資料漂移
- 了解對產品或系統的態度：使用者研究將有助於了解[信任程度](#societal-wellbeing-and-public-good)、信心水準，以及如何運用解決方案進行決策。這些洞察有助於理解為何模型指標看似良好，但服務指標卻不盡理想。模型指標衡量的是技術的運作表現，而服務指標則幫助您了解使用者需求與業務目標是否獲得滿足，兩者可能截然不同。例如，一套機器學習（ML）演算法可能具有非常高的準確率，但整體系統的使用者可能誤解其輸出，進而採取非預期的行動方案，或因缺乏信任而完全忽略其建議
- [無障礙](https://www.gov.uk/service-manual/helping-people-to-use-your-service/making-your-service-accessible-an-introduction)：釐清是否有任何使用者被有意或無意地排除在產品或服務之外，這一點尤為重要。以具代表性的樣本進行使用者研究，可協助您識別可能被排除的群體及其原因
- 識別系統的使用方式：[您的 AI 解決方案可能以非原先預期的方式被使用](#misinformation)。了解其原因與實際狀況，有助於更好地滿足使用者需求，並識別風險與創新機會
- 監控服務中的 AI 解決方案：將定期使用者研究納入解決方案的管理方式中，將有助於持續改善您的產品

上述各步驟所需的協作技能，屬於多數資深使用者研究員的一般技能範疇。在 AI 專案中的使用者研究員需要：

- 熟悉相關技術
- 在方法上保持靈活應變
- 與技術及分析同仁共同設計研究
- 運用態度型研究方法
- 了解如何進行支援變革管理的研究
- 設計研究以評估使用者行為隨時間的變化。例如，制定建立持續回饋迴路的策略
- 具備探索性研究（generative research）的經驗
- 進行概念測試
- 了解隱私與資料倫理
- 能以非技術性語言，從使用者角度說明 AI 系統

:::note[實務建議]

- [ ] 請參閱[《英國政府數位服務設計手冊》中有關使用者研究的章節](https://www.gov.uk/service-manual/user-research)。
- [ ] 從一開始就讓您組織內的使用者研究員參與專案，以便在規劃 AI 解決方案的支援方式時，就將研究與評估納入其中。
- [ ] 與使用者研究員合作，在產品或服務中設計持續評估 AI 模型滿足使用者需求成效的方式。
- [ ] 請參閱附錄案例「[GOV.UK Chat：為 AI 產品進行使用者研究](#gov-uk-chat-doing-user-research-for-ai-p)」。

:::

#### 辨識 AI 使用情境 {#identifying-use-cases-for-ai}

在思考您的組織如何從 AI 中獲益時，請考量可能的應用場合或適當的使用情境。這必須以業務與使用者需求、痛點及效率不彰之處為導向，而非以技術能做到什麼為出發點。

透過[使用者研究](#user-research-for-ai)找出挑戰與機會後，應聚焦於只有 AI 才能解決的使用情境，或 AI 相較於現有技術具有顯著優勢的使用情境。

做法上，可以評估傳統解決方案是否無法應對該任務的規模、複雜度或即時性需求；或者該問題是否涉及例如在大型資料集中進行進階模式偵測、自動化複雜且動態的決策流程，或提供個人化服務等面向。請運用成本效益分析等工具，評估在這些問題上導入 AI 解決方案的潛在影響，考量效率提升、準確度改善或成本降低等方面的效益。

您也應該評估在團隊中導入 AI 的可行性。實作並維護 AI 解決方案所需的技能與基礎設施是否已經到位？是否需要訓練現有員工、招募新人才，或與 AI 技術供應商合作？

在決定是否採用 AI 時，您也應該考量 AI 的能力與[限制](#limitations-of-ai)、[應避免的使用情境](#use-cases-to-avoid)，並與技術專家討論您的專案。

若要探索您的組織中 AI 的潛在使用情境，請參閱以下資源：

- 「[AI 在政府部門的應用](#applications-of-ai-in-government)」一節所列的範例
- [附錄中關於近期公部門 AI 專案的案例研究](#appendix-example-ai-use-cases-in-the-pub)
- 記錄於《[演算法透明度記錄標準](https://www.gov.uk/government/publications/guidance-for-organisations-using-the-algorithmic-transparency-recording-standard/algorithmic-transparency-recording-standard-guidance-for-public-sector-bodies)》（ATRS）登錄冊中的專案

##### 應避免的使用情境 {#use-cases-to-avoid}

鑑於 [AI 目前的限制](#limitations-of-ai)，以及其在倫理、法律和社會層面的影響，有些使用情境並不適當，在公部門中應該予以避免。這些情境包括但不限於：

- 全自動決策：對於涉及重大決定的任何使用情境應保持審慎，例如涉及個人健康或安全的決定。更多細節請參閱「[人類監督](#human-oversight)」章節
- 高風險或高衝擊應用：AI 不應該在可能對個人健康、安全、基本權利或環境造成傷害的高風險領域中單獨使用

請依循「[安全且負責任地使用 AI](#using-ai-safely-and-responsibly)」章節中的原則，檢視您的使用情境是否涉及與偏見、公平性、透明度、隱私或人權相關的重大風險。

:::note[實務建議]

- [ ] 為您的 AI 應用設定明確的目標，並確保這些目標與您所在組織的 AI 發展路線圖保持一致。
- [ ] 選擇能夠滿足明確需求並符合 AI 能力的使用情境。
- [ ] 了解其他政府機關正在考慮哪些使用情境。
- [ ] 了解 AI 的限制並避免高風險使用情境，同時考量[安全且負責任地使用 AI](#using-ai-safely-and-responsibly) 的原則。

:::

#### 建立 AI 支援架構 {#creating-the-ai-support-structure}

為確保您的組織順利導入 AI，請思考 AI 將如何改變人員的工作方式與既有流程，並確認已建立適當的架構來支援 AI 的導入。

這些架構不需要在第一個專案啟動前就完全成熟。第一個 AI 專案的實際經驗，將會形塑您安排這些架構的方式。

然而，您應該確保您對 AI 的使用方式擁有充分的掌控，且所有 AI 系統都在安全且負責任的環境中運作。若您尚未建立以下機制，應該著手建立：

- AI 策略與導入計畫：清楚闡述您的組織規劃使用 AI 的方式，包括對現有組織架構的影響及變革管理計畫
- AI 原則：一套簡明的頂層原則，體現您的價值觀與目標，讓所有參與建置解決方案的人員皆能遵循
- AI 治理委員會：由高階主管與專家組成的小組，負責制定原則，並審查及授權符合這些原則的 AI 應用
- AI 溝通策略：與內部及外部利害關係人互動的方法，以爭取支持、分享最佳實務並展現透明度
- AI 能力取得與合作策略：明確界定哪些能力將在組織內部建置，哪些將尋求合作夥伴提供
- AI 訓練：根據學習需求分析，提供團隊可用於提升技能的資源

您也應該考慮採用：

- 變革管理團隊：一支可直接與高階主管溝通的小型團隊，能夠協助形塑您的做法
- 使用情境登記表：一套擷取使用情境的方式，並排定優先順序以決定先行探索的項目
- 監控系統：蒐集回饋並在整個變革流程及系統生命週期內迅速辨識新浮現的風險
- 審查與變更流程：提供員工充足的時間、資訊與工具，以辨識並因應變革流程中浮現的風險
- 備援流程：確保在必須回復變更及／或終止 AI 系統時，關鍵功能與服務仍能維持運作

:::note[實務建議]

- [ ] 根據您組織的 AI 成熟度與導入程度，辨識所需的支援架構，或重新利用已為其他技術建立的既有支援架構。
- [ ] 設計適當的方法來蒐集機會並排定優先順序，以可行性與業務價值為評估基礎。
- [ ] 擬定溝通策略，與更廣泛的領導者及員工社群互動，說明 AI、展示推動進展，並降低對變革的抗拒。

:::

### 採購 AI {#buying-ai}

儘管 AI 並非新事物，但 AI 供應市場正快速演變。因此，與採購同仁接洽，討論合作夥伴、定價、產品及服務，是非常重要的。

英國皇家商業服務局（CCS）可在以下方面為您提供指引：

- [現有指引](#existing-guidance)
- [採購途徑](#routes-to-market)
- [訂定需求規格](#specifying-your-requirements)
- [辦理採購](#running-your-procurement-in-an-emerging)

他們也能協助您處理以下事項：

- [在新興市場中辦理採購](#running-your-procurement-in-an-emerging)
- [法規與政策](#regulation-and-policy)
- [確保採購符合倫理](#aligning-procurement-and-ethics)

#### AI 商業論證 {#ai-business-cases}

為您的 AI 專案建立商業論證，是 AI 導入程序中的重要階段，因為它讓決策者有機會評估在資源與成本方面的投資報酬。

在撰寫商業論證之前，您應該與利害關係人進行溝通，討論您的專案，以了解是否需要使用 AI，若確實需要，則進一步評估哪些解決方案能帶來最佳的生產力提升。

您可以運用多項資源來撰寫一份有力的商業論證。建議參照英國財政部《[Green Book](https://www.gov.uk/government/publications/the-green-book-appraisal-and-evaluation-in-central-government/the-green-book-2020)》（2022 年版）指引，建立一份完備的五段式商業論證。視您的專案規模與投資金額而定，這可能是一項必要條件。

您的組織可能設有投資門檻。一般而言，任何接近 1,000 萬英鎊的投資都需要提出五段式商業論證。在此情況下，您必須使用《Green Book》。若投資規模低於此門檻，強烈建議您考慮採用中央數位與資料辦公室（CDDO）所制定的[敏捷商業論證指引](https://www.gov.uk/government/publications/agile-digital-and-it-projects-clarification-of-business-case-guidance/agile-digital-and-it-projects-clarification-of-business-case-guidance)。

在撰寫商業論證時，請注意：依規定，凡非日常營運支出中，數位活動超過 10 萬英鎊、技術活動超過 100 萬英鎊者，均須經由您組織的保證委員會審查。具體程序將依您組織的要求而定。請遵循內閣辦公室的[支出核准指引](https://www.gov.uk/guidance/digital-and-technology-spend-controls-version-5)。

在以下章節中，我們摘要整理了採購 AI 產品與服務的現有指引。然而，由於此領域發展迅速，以下內容並非詳盡無遺，在專案早期與採購專家接洽仍至關重要。

#### 現有指引 {#existing-guidance}

公部門 AI 採購已有詳細指引可供參考。您應該熟悉這些指引，並確保採取相應措施以符合最佳實務。相關指引包括：

- 《[AI 採購指南](https://www.gov.uk/government/publications/guidelines-for-ai-procurement)》：彙整政府採購 AI 技術的最佳實務摘要，涵蓋[準備與規劃](https://www.gov.uk/government/publications/guidelines-for-ai-procurement/guidelines-for-ai-procurement#preparation-and-planning)、[公告](https://www.gov.uk/government/publications/guidelines-for-ai-procurement/guidelines-for-ai-procurement#publication)、[遴選、評估與決標](https://www.gov.uk/government/publications/guidelines-for-ai-procurement/guidelines-for-ai-procurement#selection-evaluation-and-award)，以及[履約與後續管理](https://www.gov.uk/government/publications/guidelines-for-ai-procurement/guidelines-for-ai-procurement#contract-implementation-and-ongoing-management)
- 《[數位、資料與技術實務指南](https://www.gov.uk/government/publications/the-digital-data-and-technology-playbook)》：提供數位與資料專案及計畫在採購與簽約方面的通用指引。所有中央政府部門及其所屬非部會公共機構均應以「遵循或說明」為原則依循此指引。其中包含 AI 與機器學習的專項指引，以及智慧財產權（IPR）相關指引
- 《[採購實務指南](https://www.gov.uk/government/publications/the-sourcing-and-consultancy-playbooks)》（Sourcing Playbook）：定義整體採購程序，並納入決定公共服務應由內部自辦或委外交付的關鍵政策與指引
- 《[政府知識資產管理指南](https://www.gov.uk/government/publications/knowledge-asset-management-in-government)》（The Rose Book）：提供管理及發揮知識資產（包括軟體、資料及業務程序）更廣泛價值的指引。附錄 D 包含採購中管理這些資產的專項指引
- [《數位與技術支出管控》第 6 版](https://www.gov.uk/government/publications/digital-and-technology-spend-control-version-6/digital-and-technology-spend-control-version-6)：詳述在哪些情況下，您的需求將須接受中央政府支出的功能性保證審查。支出管控有助於英國政府實現更高效率與更佳成果
- 《[採購政策通知（PPN）02/24：提升採購中人工智慧使用的透明度](https://www.gov.uk/government/publications/ppn-0224-improving-transparency-of-ai-use-in-procurement)》：提供可供選用的問題，協助辨識供應商在投標政府採購案及向政府交付服務時使用 AI 的情形

#### 採購途徑 {#routes-to-market}

請考量可用的採購途徑與採購協議，並根據您的需求判斷哪一種最為合適。

無論您決定以何種方式取得所需服務，都必須確保符合採購法規。目前主要適用的法規為《[2015 年公共契約規則](https://www.legislation.gov.uk/uksi/2015/102/contents/made)》以及預計於 2025 年生效的《[2023 年採購法](https://www.legislation.gov.uk/ukpga/2023/54/contents/enacted)》。採購同仁可以協助處理相關事宜。

購買 AI 系統有多種採購途徑。根據您要解決的問題類型，您可能更傾向於使用[框架協議](https://www.crowncommercial.gov.uk/news/what-is-a-framework-procurement-essentials)或[動態採購系統（DPS）](https://www.crowncommercial.gov.uk/news/what-is-a-dynamic-purchasing-system)。CCS 為公部門採購 AI 提供了多種框架協議與 DPS。

[公部門採購](https://www.gov.uk/guidance/public-sector-procurement)也有另一種途徑，有時稱為「Find a Tender Service 採購」，因為必須在該平台（英國政府招標公告平台）上刊登公告。這種途徑可能適用於需求或契約條款需量身訂做，或沒有合適標準方案的情況。

下表摘要說明框架協議與 DPS 之間的差異。更多資訊請參閱 [CCS 網站](https://www.crowncommercial.gov.uk/)，以及《[數位、資料與技術實務指南](https://www.gov.uk/government/publications/the-digital-data-and-technology-playbook)》中關於框架協議使用的說明。

<table>
<thead>
<tr><th style={{minWidth: '5em'}}></th><th style={{backgroundColor: 'rgba(56, 178, 172, 0.12)'}}>框架協議</th><th>DPS</th></tr>
</thead>
<tbody>
<tr><th scope="row" style={{textAlign: 'left'}}>供應商准入</th><td style={{backgroundColor: 'rgba(56, 178, 172, 0.12)'}}><p style={{margin: '0 0 0.5em'}}>成功的供應商於框架協議啟動時獲得入選資格。</p><p style={{margin: '0 0 0.5em'}}>不開放新供應商註冊。</p><p style={{margin: '0 0 0.5em'}}>主要供應商可請求新增分包商。</p></td><td>隨時開放新供應商註冊。</td></tr>
<tr><th scope="row" style={{textAlign: 'left'}}>結構</th><td style={{backgroundColor: 'rgba(56, 178, 172, 0.12)'}}>通常依產品或服務類型劃分為不同標項（lot）。</td><td>供應商可依類別篩選。</td></tr>
<tr><th scope="row" style={{textAlign: 'left'}}>合規性</th><td style={{backgroundColor: 'rgba(56, 178, 172, 0.12)'}}>由 CCS 執行持續且完善的供應商合規檢查，這表示買方在下訂時需處理的事項較少（G-Cloud 除外）。</td><td>由 CCS 執行基本合規檢查，買方可在下訂時自行完成這些檢查。</td></tr>
<tr><th scope="row" style={{textAlign: 'left'}}>採購選項</th><td style={{backgroundColor: 'rgba(56, 178, 172, 0.12)'}}>視協議而定，提供包括直接決標在內的多種選項。</td><td>僅能辦理二次競標。</td></tr>
</tbody>
</table>

請注意，CCS 的多項協議已將 AI 納入範圍。

動態採購系統範例包括：

- [Artificial Intelligence (AI)](http://www.crowncommercial.gov.uk/agreements/rm6200)（人工智慧）
- [Automation Marketplace](http://www.crowncommercial.gov.uk/agreements/rm6173)（自動化解決方案市集）
- [SPARK](http://www.crowncommercial.gov.uk/agreements/rm6094)（創新科技解決方案）

框架協議範例包括：

- [Big Data and Analytics](http://www.crowncommercial.gov.uk/agreements/rm6195)（大數據與分析）
- [Technology Products & Associated Services 2](https://www.crowncommercial.gov.uk/agreements/RM6098)（技術產品與相關服務）
- [Technology Services 3](https://www.crowncommercial.gov.uk/agreements/RM6100)（技術服務）
- [Back Office Software](https://www.crowncommercial.gov.uk/agreements/RM6194)（後台辦公軟體）
- [Cloud Compute 2](https://www.crowncommercial.gov.uk/agreements/RM6292)（雲端運算）

除了採購協議之外，CCS 也與供應商簽署了[多份合作備忘錄（MoU）](https://www.crowncommercial.gov.uk/products-and-services/technology/technology-memorandum-of-understanding/)。這些合作備忘錄針對整體技術領域的產品與服務，訂定了優惠價格與折扣，包括雲端、軟體、技術產品與服務，以及網路。您可以透過任何採購途徑享有合作備忘錄的優惠。如需支援或進一步了解，請寄信至 [info@crowncommercial.gov.uk](mailto:info@crowncommercial.gov.uk)。

#### 訂定需求規格 {#specifying-your-requirements}

採購 AI 產品與服務時，您需要以書面記錄需求，讓供應商清楚了解您要什麼。在界定需求時，您應該盡早與領域專家（SME）合作，並花時間評估最適合您專案的 AI 解決方案類型。這可能是現成產品、附加 AI 元素的既有技術（付費或免費）、外包 AI 建置（若適用），或與供應商共同開發 AI。《[數位、資料與技術實務指南](https://www.gov.uk/government/publications/the-digital-data-and-technology-playbook)》中提供了商用現成品（COTS）軟體授權條款，以及自建或外購決策的相關指引。

在草擬 AI 需求時，您應該：

- 從您的問題陳述開始
- 強調您的資料策略與需求
- 聚焦於資料品質、偏見（及其緩解措施）及限制
- 明確表達您需要了解供應商採用的 AI 方法
- 考量避免供應商鎖定的策略
- 運用《[資料倫理框架](https://www.gov.uk/government/publications/data-ethics-framework/data-ethics-framework)》原則，並考量適當的[資料倫理要求與問題](https://assets.crowncommercial.gov.uk/wp-content/uploads/Data-ethics-requirements-for-suppliers-template.pdf)
- 提及與相關技術或服務的整合需求
- 考量您的持續支援與維護需求
- 考量資料格式，並盡可能向供應商提供模擬資料
- 提供預算方面的指引，並將隱性成本納入考量
- 考量智慧財產權，以及若開發新軟體，這些權利歸屬於誰
- 考量任何可接受的責任範圍與風險胃納，以便在取得契約條款草案後進行比對

如需更多資訊，請參閱《[AI 採購指南](https://www.gov.uk/government/publications/guidelines-for-ai-procurement/guidelines-for-ai-procurement#selection-evaluation-and-award)》中的「遴選、評估與決標」章節，以及 CCS 的《[規格書撰寫指南](https://www.crowncommercial.gov.uk/news/how-to-write-a-specification-procurement-essentials)》（How to write a specification）。

在備妥採購策略、定義需求並選定採購協議後，即可進行採購程序。您的採購團隊將負責主導此程序。

若您使用的是既有的採購協議，例如框架協議或動態採購系統，則應依據相關採購協議所訂定的程序進行下訂。非透過框架協議或 DPS 進行的採購，必須遵守採購法規及相關政策，例如《[2015 年公共契約規則](https://www.legislation.gov.uk/uksi/2015/102/contents/made)》、《[2023 年採購法](https://www.legislation.gov.uk/ukpga/2023/54/contents/enacted)》及採購政策通知（PPN）。

CCS 針對每項協議提供專屬的買方指引，詳細說明每個步驟，包括填寫訂購單並彙整契約文件。

#### 在新興市場中辦理採購 {#running-your-procurement-in-an-emerging}

##### 採購協議 {#commercial-agreements}

雖然 AI 並非新事物，但從採購角度而言，它仍是一個新興市場。除了技術快速演進之外，供應基礎以及其所提供的產品與服務也在持續變化。動態採購系統讓新供應商得以彈性加入，對買方而言，這往往與上述市場動態相輔相成。

任何有意參與塑造 CCS 長期採購協議組合的公部門買方，應該透過電子郵件聯繫 [info@crowncommercial.gov.uk](mailto:info@crowncommercial.gov.uk) 表達意願。

##### 法規與政策 {#regulation-and-policy}

法規與政策也將隨之演進以跟上步伐。然而，目前已有許多與 AI 技術應用相關的法律及管制規定，包括：

- 《[支持創新的 AI 監管政策：政府回應](https://www.gov.uk/government/consultations/ai-regulation-a-pro-innovation-approach-policy-proposals/outcome/a-pro-innovation-approach-to-ai-regulation-government-response#introduction)》：本文件詳述政府針對 2023 年 3 月發布之白皮書諮詢所作的回應，該白皮書提出了建立 AI 監管機制的初步措施，包含 5 項原則，用以引導各領域負責任的 AI 創新
- 《[AI 保證技術組合](https://www.gov.uk/guidance/cdei-portfolio-of-ai-assurance-techniques)》：本組合由負責任技術採用小組（RTAU）開發，最初與英國科技產業協會 [techUK](https://www.techuk.org/) 合作完成。對於參與設計、開發、部署或採購具 AI 功能之系統的任何人而言，這都是實用的資源。其中展示了在真實世界中應用 AI 保證技術的範例，以促進可信賴 AI 的發展
- 《[AI 保證入門指南](https://www.gov.uk/government/publications/introduction-to-ai-assurance/introduction-to-ai-assurance)》：本指引由英國科技創新部（DSIT）開發，旨在協助私部門組織更深入了解如何實作 AI 保證，以確保 AI 系統的負責任開發與部署。本指引的設計力求讓各類使用者都能輕鬆理解，尤其是那些日常工作中未必接觸保證的人員。指引向他們介紹核心的保證定義與概念，進而說明如何將這些概念應用於促進可信賴 AI 的開發與使用
- 《AI 管理基礎》（AI Management Essentials）：DSIT 正在開發指引，以協助私部門組織參與發展合乎倫理、穩健且負責任的 AI 組織實務。此自評工具將從現有 AI 相關標準與框架中萃取關鍵原則，並為政府 AI 產品與服務供應商提供簡明的基礎要求。經過測試與諮詢後，DSIT 計畫與內閣辦公室合作，將此工具嵌入政府採購框架協議中

以上清單並非詳盡無遺。如需進一步指引，請參閱「[法律考量](#legal-considerations)」章節。

#### 確保採購符合倫理 {#aligning-procurement-and-ethics}

從一開始就將資料倫理納入採購做法的考量，是非常重要的。

目前已有一系列[與 AI 及資料倫理相關的指引](https://www.gov.uk/guidance/data-ethics-and-ai-guidance-landscape)，可協助從事資料及／或 AI 工作的公務人員。這些指引彙整了由政府及公部門機構所制定的既有倫理原則。您也可以參考以下資源：

- 《[資料倫理框架](https://www.gov.uk/government/publications/data-ethics-framework/data-ethics-framework)》：概述政府及整體公部門中適當且負責任的資料使用方式。此框架協助公務人員理解倫理考量、在專案中妥善處理相關議題，並鼓勵負責任的創新
- 《[供應商資料倫理要求檢核表](https://assets.crowncommercial.gov.uk/wp-content/uploads/Data-ethics-requirements-for-suppliers-template.pdf)》：有助於緩解偏見，同時確保開發團隊的多元性、透明度與可詮釋性，以及結果的可解釋性
- 《[公部門契約](https://www.gov.uk/government/collections/the-public-sector-contract)》（PSC）：包含與智慧財產權、資料保護，以及平等、多元與人權相關的條款

:::note[實務建議]

- [ ] 從一開始就讓採購同仁參與。理解並運用現有指引。
- [ ] 理解並運用既有的採購途徑，包括框架協議、DPS 與 MoU。
- [ ] 訂定明確的需求規格，並仔細規劃您的採購流程。
- [ ] 尋求採購同仁的支援，以協助掌握不斷演變的市場、法規與政策情勢。
- [ ] 確保您的採購符合倫理原則。

:::

## 安全且負責任地使用 AI {#using-ai-safely-and-responsibly}

<p style={{fontSize: '1.15em'}}>本節概述在安全且負責任地建置 AI 解決方案時應採取的步驟，以及法律、倫理、資料保護、隱私、資安及治理面應納入的考量。</p>

<p style={{fontSize: '1.15em'}}>這些事項彼此環環相扣，因此您應該將所有主題一併閱讀，並在規劃與開發專案時，尋求資料倫理、隱私、法律及資安專家的支援。</p>

<p style={{fontSize: '1.15em'}}>本節支援以下原則：</p>

- <span style={{fontSize: '1.15em'}}>[原則 2：合法、合乎倫理且負責任地使用 AI](#principle-2)</span>
- <span style={{fontSize: '1.15em'}}>[原則 3：了解如何在資安防護下使用 AI](#principle-3)</span>
- <span style={{fontSize: '1.15em'}}>[原則 4：在適當階段保有有意義的人類控制](#principle-4)</span>
- <span style={{fontSize: '1.15em'}}>[原則 10：將這些原則與組織內部政策結合運用，並建立適當的保證機制](#principle-10)</span>

### 倫理 {#ethics}

合乎倫理且負責任地使用 AI，對於以下面向至關重要：

- 維繫公眾信任
- 保護個人權利
- 促進公平的社會進步

《[支持創新的 AI 監管政策](https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper)》白皮書及其用以引導各產業 AI 發展的 [5 項原則](https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper#annex-a-implementation-of-the-principles-by-regulators)對此有所闡述。

您使用 AI 所帶來的倫理風險與機會，將取決於您的情境以及解決方案的性質。您應該處理的關鍵主題為：

- 安全性、資安與穩健性
- 透明度與可解釋性
- 公平性、偏見與歧視
- 可課責性與責任
- 異議與救濟機制
- 社會福祉與公共利益

以下各節將分別探討這些主題。然而，各領域之間或有重疊，某一領域的影響與產出，可能引發其他領域需要考量的問題。這意味著在某些情況下，促進某項倫理價值，可能以犧牲其他倫理價值為代價。例如為了促進公平性，可能需要蒐集人口統計資料，以準確評估某項工具對不同群體的影響，但這將對隱私權造成負面衝擊。您必須及早考量此類權衡取捨是否適當、效益是否大於風險，並確保您避開了任何無法接受的風險。

您應該盡量採取具體且嚴謹的量測方式來評估 AI 系統，例如依據《[2010 年平等法](https://www.legislation.gov.uk/ukpga/2010/15/contents)》（Equality Act 2010）所列之受保護特徵，評估模型產出的準確度與品質。您應依照技術與應用情境，選擇最適當的評估方式，同時留意相關技術的發展日新月異。

除了本實務指南中的指引外，您也可以參考《[資料倫理框架](https://www.gov.uk/government/publications/data-ethics-framework)》以及英國統計管理局（UKSA）的《[倫理自我評估指引](https://uksa.statisticsauthority.gov.uk/wp-content/uploads/2022/03/2021_Self-assessment_guidance.pdf)》。

#### 安全性、資安與穩健性 {#safety-security-and-robustness}

您必須建置安全、具資安防護且穩健的 AI 解決方案。這意味著您的 AI 系統，即使面對未預見的情境或對抗性攻擊，仍具備韌性、永續性，並能穩定運作。

安全性、資安與穩健性之所以重要，在於這些價值能促進隱私權保障、降低危害，並在您 AI 系統的生命週期中支撐所有其他倫理原則。

安全性是指系統在運作時，不對人員或環境造成危害的能力。這在醫療照護、警務與司法等高風險領域尤為重要。

[資安](#security)是指保護資料、資產與功能免於未經授權的存取、濫用或損害。

穩健性是指您的演算法或模型在不同條件下，維持其效能與穩定性的能力。穩健性的關鍵要素是可靠性：可靠的 AI 系統應能在系統生命週期內的所有預期情境中，持續按照預期運作。因此，您應該建立指標衡量準確度，以確認系統是否產出正確的輸出結果。當有非預期事件發生時，可靠的系統應該以一致的方式調適或應對，將損害降至最低，並向團隊發出適當警示，以便回應並修正問題。

建置安全、穩健且具資安防護的 AI 解決方案亦包含[保障隱私](#data-protection-and-privacy)。您必須了解隱私考量的範圍不僅止於《[英國一般資料保護規則](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/)》（UK GDPR）、《[2018 年資料保護法](https://www.gov.uk/data-protection)》（Data Protection Act 2018）及其他相關法規所訂定的要求。舉例而言，群體隱私考量的是一個群體或集體（而非個人）的權利與利益，其相關風險可能涉及某些特徵或行為，一旦被揭露，便可能導致歧視、污名化或其他形式的傷害。

更多與安全性、資安及穩健性相關的主題，將於「[資料保護與隱私](#data-protection-and-privacy)」及「[資安](#security)」章節中進一步說明。

:::note[實務建議]

- [ ] 為 AI 系統建立效能指標，以衡量模型輸出的準確度。
- [ ] 在各種情境下測試您的系統，包括極端或罕見潛在事件的情境。
- [ ] 實施紅隊演練流程，並記錄您的模型在遇到意外和異常情況時的行為。
- [ ] 充分利用現有的訓練資源，包括公務員學習平台上的[風險和倫理課程](https://learn.civilservice.gov.uk/courses/f7Sf3JPkTQiwYgr2qatDEw)。
- [ ] 請參閱附錄案例「[GOV.UK Chat：為 AI 產品進行使用者研究](#gov-uk-chat-doing-user-research-for-ai-p)」。

:::

#### 透明度與可解釋性 {#transparency-and-explainability}

[AI 監管白皮書](https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper)明確指出 AI 系統應該具備適當的透明度與可解釋性。

透明度是指將 AI 系統的適當資訊傳達給合適的對象，例如 AI 系統如何、何時以及基於何種目的被使用等相關資訊。

缺乏透明度可能導致：

- 有害的結果
- 失去公眾信任
- 缺乏可課責性與申訴機制

在部署 AI 系統之前，您必須先考量透明度問題。

可解釋性（Explainability）是指說明 AI 系統如何得出特定輸出或決策的能力，例如解釋導致貸款申請獲准或被拒的因素。您在建置系統時所選用的技術可能會影響可解釋性。您在設計系統時應將此納入考量。

在 AI 領域中，要確保透明度與可解釋性可能是一項挑戰。透明度可能受限於專有且屬「黑箱」（black box）性質的商業工具；可解釋性對某些形式的機器學習而言可能無法實現、或者必須犧牲效能才能達成。

在檢視 AI 系統的透明度時，您應考量以下面向：

- 技術透明度：有關 AI 系統技術運作的資訊，例如用於建立演算法的程式碼，以及訓練模型所使用的底層資料集。
- 流程透明度：有關生成式 AI 解決方案背後的設計、開發和部署決策與實務的資訊，以及用來證明該解決方案負責任且值得信賴的機制。建立健全的報告機制、以流程為核心的治理框架以及 AI 保證（AI assurance）技術，對於促進流程透明度至關重要。
- 基於結果的透明度與可解釋性：能夠向使用 AI 服務或受其影響的任何使用者說明解決方案的運作方式，以及影響其決策與產出的因素，包含在被要求時提供個人層級的決策解釋。
- 內部透明度：保留有關技術與流程的最新內部紀錄，以及基於流程的透明度資訊。
- 公眾透明度：以公開且易於取得的格式，向一般大眾說明所屬機關使用 AI 系統的情況。

所有中央政府部門及部分屬於《[演算法透明度記錄標準](https://www.gov.uk/government/collections/algorithmic-transparency-recording-standard-hub)》（ATRS）適用範圍的非部會公共機構，皆必須遵循該標準，以確保公部門機構在決策流程中所使用之演算法工具的透明度。我們也建議其他公部門機構採用 ATRS，但目前尚未強制要求。您可以參考其他標準及外部資源，包括：

- 英國的國家公部門 AI 倫理與安全指引《[理解 AI 倫理與安全](https://zenodo.org/record/3240529#.XSCMBy2ZMXr)》（Understanding AI ethics and safety），概述了以流程為基礎的治理框架，能協助專案團隊建立並記錄符合比例的治理行動。
- 資料與模型卡（data and model cards）或事實說明表（fact sheets），在記錄有關 AI 模型及用於訓練與測試的資料集資訊時可作為參考基準。Google 的[資料卡](https://github.com/PAIR-code/datacardsplaybook/tree/main/templates)與[模型卡](https://arxiv.org/abs/1810.03993)即為絕佳範例。
- [英國資訊專員辦公室（ICO）](https://ico.org.uk/)也為政府機關提供 AI 稽核諮詢與支援。如需更多資訊，請參閱《[ICO 稽核指南：AI 稽核](https://ico.org.uk/media/for-organisations/documents/4022651/a-guide-to-ai-audits.pdf)》（A guide to ICO Audit: Artificial Intelligence (AI) Audits）。
- 《[以 AI 做成決策的說明指引](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/explaining-decisions-made-with-artificial-intelligence/)》（Explaining decisions made with AI guidance），是由[艾倫‧圖靈研究所](https://www.turing.ac.uk/)（The Alan Turing Institute）與英國資訊專員辦公室共同制定的英國國家 AI 可解釋性指引。該指引詳細說明了 6 種解釋類型以及文件記錄流程。

:::note[實務建議]

- [ ] 使用既有標準及紀錄機制（例如 [ATRS](https://www.gov.uk/government/collections/algorithmic-transparency-recording-standard-hub)）向一般大眾傳達 AI 解決方案的相關資訊。若您的工具直接或間接部署於決策流程中，則 ATRS 尤為重要。
- [ ] 當 AI 被用於產製內容、與民眾互動，或用於影響民眾的決策流程時，應清楚標示。
- [ ] 建立評估與稽核架構，記錄資料溯源、設計決策、訓練情境及流程。
- [ ] 針對供應商實施透明度及稽核要求。
- [ ] 運用外部資源及新興最佳實務（例如資料卡與模型卡），以提升內部透明度。
- [ ] 盡可能使模型輸出具備可解釋性，並避免在可解釋性至關重要的領域，使用較難解釋的 AI 方法。
- [ ] 考慮使用資料集、程式碼和訓練流程透明度更高的開放原始碼模型。

:::

#### 公平性、偏見與歧視 {#fairness-bias-and-discrimination}

《[支持創新的 AI 監管政策](https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper)》白皮書指出，AI 系統不應該損害個人或組織的合法權利、不公平地歧視個人，或造成不公平的市場結果。

您必須確保 AI 解決方案在開發與使用流程中的公平性，以符合法律及人權要求，包括消費者保護法、競爭法、公法與普通法，以及保護弱勢者的相關規範。AI 的公平性具有多重面向，這意味著要確保系統的輸出不帶成見，且不會擴大既有的社會、人口結構或文化差距。

這包含確保：

- AI 系統在所有受保護特徵上，都能公平地向全體民眾分配資源或服務
- 特定子群體不會受到不成比例的負面影響或傷害（例如與就業相關的決策）
- 在生成式 AI 系統中，不會以有害、帶有成見或冒犯性的方式呈現不同群體

您應該理解到 AI 系統是由人類所設計、開發與部署的，而人類受限於自身的背景與偏見。AI 模型的訓練資料同樣編碼了社會中曾經或現存的偏見與不平等，而這些問題可能存在於 AI 生命週期的每個階段。請留意生成式 AI 模型特別容易受到偏見的影響，因為其訓練資料是從網際網路大量爬取且未經過濾的內容，其中很可能包含反映歷史與社會偏見的各類素材。prompt 的用語也可能會在無意間引入偏見。

代表性偏見（representational bias）是已有充分文獻記載的演算法偏見類型，指的是在用作訓練資料的資料集中，特定群體未被充分代表、過度代表或錯誤呈現的情況。這類帶有偏見的輸入資料可能導致系統產生針對特定性別、性傾向或性別認同、族裔、國籍或宗教的有害刻板印象或具攻擊性的內容。

代表性偏見在輸入資料中造成的另一種危害，是不同社會群體之間的效能落差，例如系統在處理某些未被充分代表的方言或特定膚色時，表現可能較差；其他系統（例如支援醫療照護的 AI 應用程式）可能主要為資料中占比較高的社會優勢成員帶來有益的結果。

當多項受保護特徵交織時，偏見問題可能更為複雜。部分 AI 系統的不透明性與複雜性，可能使人難以精確識別偏見在何處以及如何被引入。即使在 AI 系統測試與驗證階段已進行過檢查，公平性與偏見問題仍然可能會在系統實際部署與使用時浮現。這可能源自多種原因：從使用者與軟硬體之間的非預期互動，到未能在開發流程提前掌握的文化需求或個人特殊情況。舉例來說，使用者可能會選擇忽略或僅選擇性地注意 AI 系統提供的建議，進而引入新型態的偏見。

同樣重要的是考量[無障礙](https://www.gov.uk/service-manual/helping-people-to-use-your-service/making-your-service-accessible-an-introduction)，確保所有人都能獲得同等效益，並考量與輔助科技的互動。您可以在《[英國政府數位服務設計手冊](https://www.gov.uk/service-manual)》中找到更多關於[無障礙設計與測試](https://www.gov.uk/service-manual/helping-people-to-use-your-service/testing-for-accessibility)的資訊。

:::note[實務建議]

- [ ] 在整個 AI 專案生命週期中實作偏見緩解措施與公平性評估。
- [ ] 遵循人權法、《[2010 年平等法](https://www.legislation.gov.uk/ukpga/2010/15/contents)》、[公部門平等義務](https://www.gov.uk/government/publications/public-sector-equality-duty)（Public Sector Equality Duty），以及[英國平等與人權委員會](https://www.gov.uk/government/organisations/equality-and-human-rights-commission)（Equality and Human Rights Commission）發布的《公共服務 AI 使用指引》。
- [ ] 審視模型輸出與決策是否存在偏見，衡量針對不同群體（包括交織性群體）的效能表現與決策結果。
- [ ] 建立回饋機制，讓個人得以反映不公平的決策、有害的輸出內容及無障礙方面的挑戰。
- [ ] 留意在某些情況下，使用 AI 可能導致更難履行《2010 年平等法》所規定的法律義務，例如難以將抽象的演算法分群與受保護群體之間建立關聯。
- [ ] 採取持續評估的方法，跟上不斷變化的公平性考量與社會期待。

:::

#### 可課責性與責任 {#accountability-and-responsibility}

在 AI 領域裡確保可課責性與責任，意味著個人與組織可就其所開發、部署或使用的 AI 系統對人們及社會造成的影響被追究責任。

您必須在專案啟動之初即考量此事，以：

- 鼓勵審慎開發與使用 AI 系統
- 確保設計與部署 AI 系統的人員能對其產出與影響負起責任

建立可課責性機制、確立在系統生命週期的各個階段中應由哪些相關方負責，將有助於您在發生錯誤時處理並補救問題。治理機制可能有助於為 AI 系統的開發與部署建立明確的準則與架構。如需更多資訊，請參閱「[治理](#governance)」章節。

要在 AI 生命週期中實踐可課責性，您應考量 3 個要點：可回答性（answerability）、可稽核性（auditability）與法律責任（liability）。

##### 可回答性（Answerability） {#answerability}

您應該在 AI 專案的完整生命週期中，建立一條涵蓋供應鏈責任歸屬的人類責任鏈。當 AI 造成損害或錯誤時，您需要為受影響的個人建立救濟與回饋機制。

識別 AI 系統中涉及的具體參與者，對於可回答性至關重要。這些參與者包括模型開發者、應用程式開發者、政策制定者、監管機關、系統維運人員及終端使用者。您必須針對每一方定義其角色與職責，並確保其符合法律與倫理標準。

##### 可稽核性（Auditability） {#auditability}

您應該透過以下方式，展現開發與部署實務的責任與可信賴度：

- 落實健全的報告與文件紀錄規範
- 於 AI 專案的生命週期中保留可追溯性

可稽核性是指記錄 AI 創新生命週期各個階段，包含從資料蒐集、基礎模型訓練到實施、系統部署、更新與除役的流程，並確保相關利害關係人能輕鬆取得且易於理解這些紀錄。

##### 法律責任 {#liability}

您應確保參與 AI 專案生命週期的各方（從供應商、技術團隊到系統使用者）皆依法行事並了解其各自的法律義務。

身為終端使用者，可課責性意味著您必須對系統的產出及其潛在後果承擔責任。您應確認產出結果準確、不具歧視性、無害，且未違反現行法律規定、指引、政策或供應商的使用條款。

在高衝擊或高風險的情況下，您也須落實必要的監督與人機協同（human-in-the-loop）流程來驗證產出結果。若這些風險過高，您必須重新評估究竟是否應該使用 AI。有關此部分的更多資訊，請參閱「[辨識 AI 使用情境](#identifying-use-cases-for-ai)」章節。

最終，由 AI 系統產生或輔助做成的任何產出或決策，其責任始終由該公部門組織承擔。當 AI 是向廠商採購取得時，請確保供應商了解其職責與法律責任，實施必要的風險緩解措施並分享所有相關資訊。

:::note[實務建議]

- [ ] 在開發、部署或使用 AI 時，遵循現有的法律規定、指引與政策，以及供應商的使用條款。
- [ ] 清楚定義 AI 生命週期中所有參與者的職責、可課責性與法律責任。當向廠商採購 AI 時，於契約中明定詳細的職責與法律責任。
- [ ] 指派一位專案高階負責人（SRO）對特定專案中 AI 的使用負責。
- [ ] 當 AI 用於高衝擊或高風險情境時，建立人機協同流程，以監督並驗證輸出與決策。確保負責監督的人員能有效識別風險，並在適當時介入。
- [ ] 身為終端使用者，您應為所使用的 AI 系統所產生的輸出與決策負責。
- [ ] 對 AI 的使用採取以風險為基礎的做法，並考量[在高風險應用中使用 AI 是否真的合適](#identifying-use-cases-for-ai)。
- [ ] 使用保證技術評估 AI 系統的效能。《[AI 保證入門指南](https://www.gov.uk/government/publications/introduction-to-ai-assurance/introduction-to-ai-assurance#:~:text=2.1%20Introduction,the%20wider%20AI%20governance%20landscape.)》是很好的起點，《[AI 保證技術組合](https://www.gov.uk/guidance/cdei-portfolio-of-ai-assurance-techniques)》則提供實際案例。

:::

#### 異議與救濟機制 {#contestability-and-redress}

異議與救濟機制原則指的是用以質疑 AI 系統及其輸出或決策的機制，以及受影響的個人尋求補救的方法。

異議與救濟機制之所以重要，在於其有助於在 AI 系統部署後識別，並糾正倫理問題。您必須在部署前設計適當的機制，並在 AI 系統的完整生命週期中持續維護這些機制。

這些原則與[透明度及可解釋性](#transparency-and-explainability)的要求緊密相連，因為公眾對演算法使用的認知，以及 AI 系統有效的可解釋性，是質疑或挑戰其使用方式或產出結果的基本前提。

您應讓民眾知悉 AI 系統的使用情形，並向受影響的個人清楚說明提出異議及尋求救濟的機制。這些機制包括：

- 公眾認知：為使使用者能夠對您的 AI 系統提出異議並尋求救濟，您必須確保使用者知悉 AI 系統的存在，及其在他們所互動的服務中所發揮的功能。這包含以明確且及時的方式，讓使用者了解提出異議及尋求救濟的機制。
- 申訴機制：您必須建立並推廣明確且易於使用的機制，讓人們得以挑戰 AI 系統所做出的決策，並針對英國政府所採用的 AI 系統提出關於其訓練、部署及影響等更廣泛的問題。
- 變更流程：您必須確保已設有調查使用者所指出之任何問題的機制；若發現無法接受的風險或損害，應對 AI 系統進行修改或予以除役。

雖然異議與救濟機制提供了減輕損害的途徑，但由於並非所有受影響者都能察覺所受到的損害，因此單靠這些機制並不足以確保負責任地使用這些技術。遵循「[安全且負責任地使用 AI](#using-ai-safely-and-responsibly)」（Using AI safely and responsibly）章節中所探討的原則，將有助於您在損害發生前識別風險。

:::note[實務建議]

- [ ] 建立讓使用者或受影響的個人能夠通報與 AI 系統相關的潛在風險或危害事件的機制。
- [ ] 指定一名或多名專案高階負責人（SRO）負責監控通報情況，並在 AI 系統的生命週期中實施適當的改進措施。
- [ ] 清楚揭露風險或危害的通報途徑，並確保在使用者直接或間接與 AI 系統互動或受其影響的接觸點上，清楚標示這些通報途徑。
- [ ] 在可行的情況下，為受影響的個人提供直接聯繫負責團隊的選項。
- [ ] 針對每個使用 AI 的專案，確保您的資源配置充足，以回應透過公開溝通管道收到的訊息，並在系統的整個生命週期中視需要進行調整。
- [ ] 制定應變計畫，以便在識別出無法接受的風險，而需暫時或永久停止使用 AI 系統時，維持必要服務的持續運作。

:::

#### 社會福祉與公共利益 {#societal-wellbeing-and-public-good}

AI 情境下的社會福祉，不只是確保 AI 的開發方式能將危害降至最低並加以緩解，也要積極推動以符合倫理的方式應用 AI，解決社會挑戰並為社會創造福祉。

AI 可能被視為一種缺乏人情味、疏離、甚至令人感到格格不入的技術。政府與學術界、產業界，尤其是更廣泛的公民社會之間的互動至關重要，有助於消除疑慮，並促進大眾對 AI 技術潛在效益的理解。

[AI 監管白皮書](https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper)與《[AI 機會行動計畫](https://www.gov.uk/government/publications/artificial-intelligence-ai-opportunities-action-plan-terms-of-reference/artificial-intelligence-ai-opportunities-action-plan-terms-of-reference)》強調了 AI 為民眾與經濟帶來實質效益的潛力。[AI 在政府中的應用](#applications-of-ai-in-government)，以及我們透過 AI 所能實現的潛在公共效益，涵蓋範圍極為廣泛。AI 技術可用於提升生產力與服務可近用性、提高醫療介入措施與診斷成效、打造並提供更加個人化的訓練、促進永續發展（例如支援保育人員的工作）、甚至縮減現有的不平等（例如為高風險群體增加取得醫療服務的機會）。透過與公民社會對話，並以領先且負責任的方式使用 AI，政府得以協助英國人民更積極地擁抱 AI 帶來正向改變的潛力。

然而，AI 系統與應用程式也可能是一把雙面刃。若未以負責任的方式使用或未建立適當的防護措施，AI 工具可能產生危害、加深不平等或破壞民主程序。在考慮使用 AI 系統時，您應該同時識別並衡量新技術的潛在正面影響，以及任何負面影響或非預期後果。

您必須確保 AI 系統對利害關係人及整體社會產生淨正面影響，同時盡可能將潛在危害降至最低。若潛在負面後果過高，您必須考慮終止該專案。

在評估 AI 工具的潛在影響時，您應該考慮以下要素：

- 合理信任：這對於促進技術的採用與長期應用至關重要。如果大眾了解並認同 AI 解決方案是在具備專業能力、負責任且符合倫理的前提下所開發，AI 便能促進大眾對政府整體的合理信任。
- 公共利益：您必須確保所開發或使用的 AI 解決方案具備成本效益並能造福大眾。只要 AI 解決方案安全、合法且符合其他倫理原則，這便與英國政府期望利用 AI 協助解決社會與全球挑戰的願景一致。
- 傷害最小化：在評估 AI 專案的倫理時，證明能帶來公共利益是一項重要原則，但將傷害降至最低也同樣重要。
- 錯誤資訊與不實訊息：無論是有意或無意，AI 系統都可能被用來生成與事實不符的資訊。部分 AI 系統可能會透過生成看似合理卻虛假的內容，或藉由推薦系統在網路上推播這類內容，進而助長錯誤資訊或不實訊息的散播。這種風險在生成式 AI 系統中尤為普遍，因為這類系統的設計通常是為了創造統計上合理的語言模式，而非提供對現實世界的可靠描述。LLM 能夠生成看似可信且具說服力的文字，這增加了虛假或誤導性資訊被信以為真的可能性。
- 永續性：AI 具備協助達成永續目標的潛力，進而帶來公共利益。然而，某些 AI 技術在訓練與部署流程中，也可能帶來與能源和資源消耗相關的風險。若您計畫使用生成式 AI 工具，請留意，若已有合適的預訓練模型，自行訓練模型通常較不符合環保效益。生成式 AI 的運作成本可能相當高昂，因此不應將其用於可由其他可用技術完成的任務。

除了上述幾點，您亦可參考英國國家統計局（Office for National Statistics）的[倫理指南](https://uksa.statisticsauthority.gov.uk/publication/considering-public-good-in-research-and-statistics-ethics-guidance/)，以進一步了解並闡述您的專案所能帶來的潛在公共福祉。

:::note[實務建議]

- [ ] 在定義與部署 AI 系統時，與更廣泛的社會互動，包括公民社會團體、代表性不足的個人、最可能受到傷害者、非政府組織、學術界等。理解他們的價值觀、需求與優先事項，將有助於確保您的 AI 產品為社會帶來實質效益。
- [ ] 權衡使用 AI 系統可能帶來的正面影響與潛在的負面影響。
- [ ] 驗證 AI 系統所產生的資訊，以確保其準確度。
- [ ] 評估您的 AI 系統被用於產生或散播錯誤資訊或不實訊息的潛在風險。
- [ ] 在開始開發前，評估訓練及／或部署您的 AI 系統所造成的環境影響。考量該影響是否為效益與能源消耗之間的合理權衡，以及是否有較不耗能的系統能達到相同或類似的成果。同時也請考量您可以採取哪些措施，[使技術的使用更具永續性](https://www.gov.uk/guidance/make-your-technology-sustainable)。
- [ ] 評估潛在模型供應商與其他合作夥伴組織的環保表現（包括其再生能源使用情形、節能基礎設施與永續實務），並選擇低碳排放的電網。

:::

### 法律考量 {#legal-considerations}

不同類型的 AI 及使用情境，可能產生不同類型的法律問題。您並非孤軍奮戰，應該向政府法律顧問尋求建議，他們能協助您在政府機關中設計與使用 AI 時，順利釐清相關法律問題。

許多有關 AI 的法律議題並非前所未見。例如本實務指南中討論的公平性、歧視、透明度與偏見等倫理原則，在公法及其他法律領域中都有穩固的法律基礎。您的團隊識別出的倫理議題，同時也很可能是法務人員能協助您逐一釐清的法律議題。

「[合法性與目的限制](#lawfulness-and-purpose-limitation)」章節說明如何確保個人資料在任何時候都以合法、具資安防護且公平的方式處理。您的法務人員可就此提供建議。

在採購 AI 產品時，您可能面臨政府採購與商務方面的議題。除了採購同仁之外，您的法務人員也能協助您應對這些挑戰。

當您聯繫法務團隊時，應該說明您對 AI 解決方案的目標、該方案能夠執行的功能，以及您所知悉的任何潛在風險。這將有助於您了解，例如是否需要立法授權才能實現您的目標。

這也有助於降低您的工作出現以下情況的風險：

- 在法院上受到挑戰
- 產生非預期及／或不符合倫理的後果
- 對預期受惠的對象造成負面影響

#### 法律問題範例 {#example-legal-issues}

這些範例旨在協助您了解何時應考慮尋求法律諮詢。本內容不應被視為正式的法律意見，且其在特定情境下的適用性將取決於具體事實。您應務必諮詢所屬組織的法務人員。

#### 資料保護 {#data-protection}

資料保護屬於法律議題；若政府機關處理不當，可能會引發嚴重的後果。

雖然您的組織可能已設有資料保護長，團隊中也可能有資料保護專家，但您的法務團隊仍然可以協助您釐清 AI 所衍生的一些棘手資料保護議題。

更多資訊請參閱「[資料保護與隱私](#data-protection-and-privacy)」章節。

#### 契約問題 {#contractual-issues}

您的法務人員將協助您擬定採購或授權 AI 工具所需的契約及其他協議。這些契約可能有特殊的考量事項，例如如何：

- 處理智慧財產權
- 確保達到所需的透明度，以協助買方了解其系統
- 將專案移轉給新的或接續的供應商
- 在面臨任何法律挑戰時協助抗辯

技術服務契約可能需要納入針對系統錯誤與停機的處理程序，並反映服務效能不佳可能帶來的後果。

儘早考量適當的契約條款非常重要，因為這在某種程度上會影響選擇合適採購途徑的決策。如需更多資訊，請參閱「[採購 AI](#buying-ai)」章節。

#### 智慧財產權（包含著作權） {#intellectual-property-including-copyrigh}

AI 潛在的智慧財產權問題已被廣泛討論。您的法律人員或律師可以協助您釐清並處理這些問題。

例如，您應在初期便考量：

- 專案期間所產生的任何智慧財產權，其各個部分將歸屬於哪些當事人
- 哪些當事人將擁有持續使用所產生之任何智慧財產權的權利（以及基於何種基礎）
- 應如何界定各當事人之間的風險與法律責任分擔，因為這將牽涉到任何針對侵害第三方智慧財產權的索賠

#### 平等議題 {#equality-issues}

法務人員可以協助您處理政府使用 AI 所引發的平等議題，例如依據《2010 年平等法》及公部門平等義務所產生的義務。針對您使用 AI 所造成的平等影響進行評估，也是防範偏見的方式之一，這在 AI 領域中尤為重要。

若能在簽約前及早諮詢法律顧問，他們可以協助您確保政府履行對公眾的責任，評估其所使用技術的影響。

#### 公法原則 {#public-law-principles}

公法原則說明公部門機構應該如何理性、公正、合法地行事並符合人權保障。這些原則為公部門機構提供依法行事的指引。

許多公法原則與本實務指南所列出的[倫理原則](#ethics)相互重疊。因此，您的法務人員很可能可以根據其公法知識、相關判例及判決細節，指導您如何適用這些倫理原則。

舉例而言，公法包含程序公平原則。此原則關注的並非最終做出的決定本身，而是決定如何產生。AI 工具的透明度與可解釋性很可能是證明程序公平的關鍵要素。同樣地，若無法判定 AI 工具如何得出其決定或輸出結果，便可能為決策流程引入風險。

公法同時也考量合理性。在檢驗 AI 系統的選擇、考量系統所使用的特徵，以及考量系統的產出結果與用以檢驗這些結果的指標時，合理性原則都可能派上用場。

若您正在考慮將 AI 應用於決策流程，公法同樣能為您提供指引。例如，公法可以協助您判斷某項特定決定是否應該委由決策者做出，而非交由 AI 工具進行自動化決策。在受管制的環境中運作時（例如採購程序），若無法舉證程序公平、無偏見及合理性，自動化決策或評估結果便可能面臨法律挑戰。

#### 人權 {#human-rights}

公務機關必須以符合人權的方式行事。AI 系統（尤其是涉及使用個人資料的系統）可能在某種程度上影響個人的至少一項基本權利。這些權利載明於《[歐洲人權公約](https://www.coe.int/en/web/human-rights-convention)》（European Convention on Human Rights, ECHR），其中最可能受到影響的權利包括第 8 條（隱私及家庭生活權）及第 10 條（表達自由）。

#### 立法 {#legislation}

公務機關若要執行某項事務，有時需要有法律框架作為依據。您的法務人員能夠就 AI 的使用是否符合現行法律框架，或是否需要制定新法提供建議。

例如，現行法律框架可能不允許您將打算自動化的程序交由機器執行，或者法規可能規定必須由特定人員作成決定。

:::note[實務建議]

- [ ] 請確保在 AI 專案啟動之初，即納入法律專業人員。他們能協助您處理法律上的複雜問題，並識別與資料保護、契約協議、智慧財產權、平等議題及公法原則合規相關的潛在法律風險。
- [ ] 鑑於不當處理個人資料可能帶來的嚴重後果，請與法律專家合作，確保您遵循資料保護法規，並了解如何降低與資料隱私及資安相關的風險。
- [ ] 請與法律專家共同擬定健全的契約與協議，用於採購或授權 AI 工具，並將智慧財產權、透明度層級、法律責任分配，以及處理系統錯誤或故障的程序等議題納入考量。
- [ ] 尋求法律建議，以確定您的 AI 專案是否符合現有的法律框架，或是否需要制定新法。了解法律限制有助於降低遭受法律挑戰的風險，並確保您遵守法律要求。

:::

### 資料保護與隱私 {#data-protection-and-privacy}

AI 驅動的技術具有顯著優勢，但如果實施流程中未能特別關注保護[個人資料](https://ico.org.uk/for-organisations/data-protection-fee/legal-definitions-fees/#data)和隱私權，也可能對個人和群體造成潛在危害。

請注意，開發與部署 AI 系統的組織必須考量《[英國一般資料保護規則](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/)》（UK GDPR）及《[2018 年資料保護法](https://www.gov.uk/data-protection)》中所列之資料保護原則，並從一開始就將隱私侵擾風險降至最低。

英國資料保護法適用於所有類型的技術，故任何 AI 系統皆應遵循同樣的基本合規原則。與 AI 使用最為相關的資料保護原則包括：

- [可課責性](#accountability)：您的組織對風險有明確的歸屬，並對風險緩解與合規負起責任。
- [合法性](#lawfulness-and-purpose-limitation)：具備處理個人資料的適用合法依據，並確保處理流程符合資料保護或其他相關法規。
- [目的限制](#lawfulness-and-purpose-limitation)：明確定義處理個人資料之原因，且僅為該特定目的進行資料處理。
- [透明度與個人權利](#transparency-and-individual-rights)：公開個人資料的使用目的，並確保使用者能行使其資訊權利。
- [公平性](#fairness)：避免以不利、出乎意料或誤導的方式處理個人資料。
- [資料最小化](#data-minimisation)：確保所開發之系統僅處理目前任務所需的資料。
- [儲存限制](#storage-limitation)：避免在缺乏正當理由的情況下長期保存大量個人資料。
- [人類監督](#human-oversight)：在自動化決策流程中納入人類監督機制。
- [準確度](#accuracy)：制定相關措施，以確保 AI 生成之回應及個人相關資料的準確度。
- [資安](#security)：實施適當的技術與組織面緩解措施，以保護機敏與個人資料。

資料保護與隱私考量需要專業知識，因此務必從一開始就讓相關的資料保護、法律及其他資訊治理領域之專業人員參與 AI 專案，以遵循資料保護設計原則（data protection by design）。

#### 可課責性 {#accountability}

可課責性是用以確立風險歸屬、緩解措施的責任、法規遵循、證明合規的能力，以及高標準隱私保護的關鍵原則。

組織在規劃 AI 解決方案時，應該採取以下步驟：

- 針對任何 AI 技術的使用如何與現有的風險容忍度相契合，做出策略性決策。
- 檢視您的風險治理模型，以在高階主管層級確立 AI 風險的明確責任歸屬。
- 實施措施以緩解這些風險，並測試其有效性。
- 確保識別出殘餘風險，並確認其在組織的風險門檻範圍內。
- 保持協作與作業透明，並展現您如何緩解風險。
- 鑑於 AI 技術與新法規不斷演進的特性，請確保進行定期檢視，以利進一步的迭代。
- 從一開始就與組織內部的資料保護、隱私及法律專家展開合作。

[資料保護設計原則](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/accountability-and-governance/data-protection-by-design-and-default/#:~:text=Data%20protection%20by%20design%20is%20ultimately%20an%20approach%20that%20ensures,and%20then%20throughout%20the%20lifecycle.)（Data protection by design）是《英國一般資料保護規則》（UK GDPR）以風險為基礎之做法的重要環節，其要求在 AI 產品的整個生命週期內，將資料保護防護措施整合至個人資料處理活動中。

這將確保您實施適當的技術與組織措施，以保護[資料主體](https://ico.org.uk/for-organisations/data-protection-fee/legal-definitions-fees/#:~:text=compliance%20with%20them.-,Data%20subject,to%20whom%20personal%20data%20relates)（data subject）之權利，並遵循《英國一般資料保護規則》與《2018 年資料保護法》所規範的[資料保護原則](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-protection-principles/a-guide-to-the-data-protection-principles/)。

:::note[實務建議]

- [ ] 在高階主管層級建立 AI 風險的權責歸屬。
- [ ] 將 AI 的監督機制整合至您的治理流程中。
- [ ] 採取以風險為基礎的做法，明確定義風險胃納，並遵循[資料保護設計原則與資料保護預設原則](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/accountability-and-governance/data-protection-by-design-and-default/)（data protection by design and by default）。

:::

#### 合法性與目的限制 {#lawfulness-and-purpose-limitation}

在導入 AI 解決方案之前，您需要進行[資料保護影響評估（DPIA）](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/guide-to-accountability-and-governance/accountability-and-governance/data-protection-impact-assessments/)。這包括評估資料保護與隱私風險，並實施適當的技術與組織措施，以充分降低這些風險。

《英國一般資料保護規則》第 35 條第 3 項第 a 款要求，若您使用 AI 涉及以下任何情形，應進行資料保護影響評估：

- 基於自動化處理（包含剖析）對個人資料的各面向進行系統性且廣泛的評估，並據此做出對個人產生法律後果或其他類似重大影響的決定
- 大規模處理特殊類別的個人資料
- 對公眾可進入的場所進行大規模系統性監控

若您處理個人資料涉及使用創新技術，[英國資訊專員辦公室（ICO）](https://www.gov.uk/government/organisations/information-commissioner-s-office#:~:text=The%20Information%20Commissioner's%20Office%20%28ICO,for%20Science%2C%20Innovation%20and%20Technology.)亦要求您進行 DPIA。在您的 DPIA 中，您應該採取以下所有行動。

1. 描述個人資料處理活動的目的。
2. 評估個人資料處理的必要性與比例原則。
3. 識別所有正在處理的[個人資料](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/personal-information-what-is-it/what-is-personal-information-a-guide/)（包含[特殊類別個人資料](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/a-guide-to-lawful-basis/lawful-basis-for-processing/special-category-data/#scd1)），並涵蓋資料的來源與流向。
4. 識別《英國一般資料保護規則》第 6 條下的[有效合法依據](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/a-guide-to-lawful-basis/)（若涉及特殊類別個人資料，另需符合第 9 條下的任何[額外特殊條件](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/a-guide-to-lawful-basis/lawful-basis-for-processing/special-category-data/#scd3)）。
5. 識別您的組織作為資料控制者（data controller）的角色與義務，以及是否涉及任何資料處理者。
6. 識別 AI 處理與自動化決策可能對個人造成影響的階段。
7. 徵詢並記錄其個人資料正被處理之個人的意見，這包括查明資料主體是否知悉其個人資料正在受到處理。
8. 識別決策流程中涉及任何人類參與的階段。
9. 考量因偏見或不準確而對個人可能造成的任何損害。
10. 記錄已採取的措施與防護機制，以及該處理所帶來的任何殘餘風險程度。

資料的蒐集與使用目的，會顯著影響個人是否認為其隱私遭到侵犯。從一開始就清楚且明確地闡述目的，將有助於您審慎考量適用的合法依據，以及部署 AI 服務所絕對必要的最低限度個人資料。

AI 系統經常將個人資料重新用於與原始蒐集目的不同的新用途。這可能與《英國一般資料保護規則》的目的限制原則產生衝突。僅在新目的與原始蒐集目的「相容」的情況下，將個人資料改作其他用途才具有正當性。

將個人資料改作其他用途時，您應該考量以下標準：

- 新目的是否符合資料主體的預期
- 涉及何種類型的個人資料
- 對資料主體權益將產生何種潛在影響
- 資料控制者是否需要採取額外防護措施，以確保公平性與透明度

資料保護影響評估程序應識別 AI 從設計、資料取得與準備、訓練、測試、部署到監控等生命週期各階段的個人資料處理活動。儘管 AI 通常被描述為需要大量資料，但 AI 系統能夠直接感知並評估其環境，並根據接收到的資料進行調適。您不應低估 AI 的互動特性，例如透過觸控螢幕及影音輸入即時蒐集新資料的能力，以及根據這些輸入調整其回應與後續功能的能力。

在盤點個人資料流時，您應識別每一項獨立處理活動的地理位置，因為在英國境外處理資料將增加失去英國資料保護法律保障的風險。若個人資料在資料保護制度未被認定為適足的司法管轄區內進行處理，且個人資料的傳輸受到《英國一般資料保護規則》第 46 條限制，資料控制者可能需要引入額外防護措施，例如訂立[國際資料傳輸協議](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/international-transfers/international-data-transfer-agreement-and-guidance/)。

若您的評估顯示個人的資料保護權利面臨高風險，且即使已採取緩解措施，仍無法充分降低這些風險，您必須在開始處理個人資料之前諮詢英國資訊專員辦公室（ICO）。

:::note[實務建議]

- [ ] 在組建團隊時，應尋求資料合規專業人員的支援，包括資料保護、法律及隱私領域專家。
- [ ] 識別資料處理作業及其目的，並盤點個人資料來源與流向。
- [ ] 判斷每項活動是否需要使用個人資料，以及您是否正在處理特殊類別個人資料或兒童資料。
- [ ] 確認資料處理所適用的合法依據，並透過[資料保護影響評估](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/)及[正當利益評估](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/a-guide-to-lawful-basis/lawful-basis-for-processing/legitimate-interests/)來評估資料保護與隱私風險。
- [ ] 若在採取緩解措施後，資料保護與隱私風險仍然偏高，應[諮詢英國資訊專員辦公室（ICO）](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/do-we-need-to-consult-the-ico/)。
- [ ] 識別任何在英國境外進行的處理作業，以便在資料保護制度可能未達適足標準的司法管轄區中採取額外的防護措施來保護個人資料。
- [ ] 評估 AI 系統用途的任何變更，並確保您的 AI 系統持續合規且合法。

:::

#### 透明度與個人權利 {#transparency-and-individual-rights}

除了追求透明度的倫理理由外，組織也需要就 AI 系統中處理個人資料的方式保持透明，使個人能有效行使《英國一般資料保護規則》賦予他們的權利。

《英國一般資料保護規則》要求資料控制者（data controller）：

- 以簡潔、透明、易懂且易於取得的格式，並使用清晰平易的語言向使用者提供資訊。
- 針對處理個人資料之目的、保留期限，以及參與處理活動之第三方保持透明。
- 針對自動化決策之存在保持透明，並提供有意義的資訊，說明所涉邏輯，以及此類處理對資料主體之重要性與預期後果。
- 針對這些系統所產生之結果提供清晰的解釋。
- 維護個人權利（包含存取您所持有之其個人資料的權利），並具備簡單清晰的流程，以利當事人隨時行使其更正及反對處理其個人資料之權利。

透明度原則適用於從所有來源蒐集的個人資料，包括具備蒐集新資料能力之 AI 系統的互動特性，這些資料可能包含文字與影音輸入。例如，若您使用臉部辨識技術進行公共區域監控，就需要明確告知資料主體以保持透明。您可以透過清楚的標示，以及提供相關資料控制者、所蒐集的資訊、處理目的與合法依據，以及資料保存期限等資訊來做到這一點。

:::note[實務建議]

- [ ] 以淺顯易懂的語言說明您的系統。
- [ ] 對於處理個人資料的目的、保留期限，以及參與處理活動的第三方，應保持透明。
- [ ] 對於自動化決策的存在及其性質應保持透明，依規定使用《[演算法透明度記錄標準](https://www.gov.uk/government/collections/algorithmic-transparency-recording-standard-hub)》（ATRS），或將其作為最佳實務自願採用。
- [ ] 針對這些系統所產生的結果提供清楚的說明並遵循相關指引，例如 ICO 的《[以 AI 做成決策的說明](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/explaining-decisions-made-with-artificial-intelligence/)》（Explaining decisions made with AI）。

:::

#### 公平性 {#fairness}

公平性是《[英國一般資料保護規則](https://www.legislation.gov.uk/ukpga/2018/12/contents/enacted)》下的另一項原則，適用於處理個人資料的 AI 系統。在資料保護法規的背景下，公平性意指「您應僅以當事人合理預期的方式處理個人資料，且不得以任何可能對其造成不當負面影響的方式使用該資料」。

[資料保護影響評估](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/)是協助您考量個人權利與自由所面臨風險的主要工具，包括可能造成的重大社會或經濟不利影響。DPIA 亦有助於證明您的資料處理對於達成目的而言是否具備必要性、比例性及公平性。

英國科技創新部（DSIT）轄下的負責任技術採用小組（Responsible Technology Adoption Unit, RTA）於 2023 年 12 月公布了《[公眾對資料與 AI 態度調查](https://www.gov.uk/government/publications/public-attitudes-to-data-and-ai-tracker-survey-wave-3)》的結果。該報告發現，民眾對於 AI 使用的接受程度在很大程度上取決於具體情境。對於 AI 治理需求的看法也因領域而有顯著差異，相當比例的民眾認為應優先審慎管理應用於醫療照護、軍事，以及銀行與金融領域的 AI。

您必須確保 AI 系統不會以對當事人過度不利、出乎意料或具誤導性的方式處理個人資料。若 AI 系統推論出關於個人的資料，您需要確保該系統具備準確度且不具歧視性。您需要維護當事人的「被告知權」，凡其個人資料在 AI 系統開發與部署的任何階段被使用，皆應受此權利保障。這是落實透明度與公平性原則的一部分。

資料保護旨在保障個人在其個人資料處理方面的權利與自由，而非僅限於資訊權利。這不僅包括隱私權，也包括不受歧視的權利。例如，臉部辨識等電腦視覺技術因比對人臉時可能發生錯誤的風險，而引發關切。此類技術在用於女性及有色人種時，準確度已被證實較低，會產生帶有偏見的結果。這最終可能造成歧視，並因部分個人的臉部圖像被擷取與處理後所遭受的不利待遇，而引發基本權利方面的疑慮。

臉部圖像屬於生物辨識資料（biometric data）。這屬於個人資料，因為它是針對自然人的身體、生理或行為特徵進行特定技術處理後，所產生的結果，可用以確認該人的唯一身分識別。臉部圖像可能屬於[特殊類別個人資料](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/lawful-basis/a-guide-to-lawful-basis/lawful-basis-for-processing/special-category-data/#scd1)，因為這些圖像很可能揭露種族或族裔背景等機敏特徵，因此需要強化保護並採取額外的防護措施。

生物辨識資料若是為了識別個人身分而進行處理，亦被視為特殊類別的個人資料。您必須確保用於擷取與處理此類資料的技術以公開方式運作，並具備準確度、比例性與公平性，並部署狹窄的「辨識區域」。例如，若某人經過攝影機前，其圖像未達到潛在比對的門檻值，則應立即刪除其資料。

:::note[實務建議]

- [ ] 透過[資料保護影響評估](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/accountability-and-governance/data-protection-impact-assessments-dpias/)識別對個人權利與自由的風險，並評估您的處理是否為達成目的所必要、符合比例且公平。
- [ ] 使用 ICO 的《[AI 資料保護與風險工具包](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/ai-and-data-protection-risk-toolkit/)》，降低對個人權利與自由的風險。
- [ ] 運用 ICO [關於 AI 系統公平性的指引](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/artificial-intelligence/guidance-on-ai-and-data-protection/how-do-we-ensure-fairness-in-ai/what-about-fairness-bias-and-discrimination)來緩解風險。
- [ ] 向使用者明確表明您正在維護其隱私權，使其安心，包括在清楚的[隱私聲明](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/the-right-to-be-informed/what-methods-can-we-use-to-provide-privacy-information/)中提供簡易的權利行使程序。
- [ ] 處理使用者提出的任何異議（例如與完全自動化決策相關、或涉及重大法律影響的情況），透過實施防護措施（例如有意義的人類介入，或建立有效的程序以取得並考量個人意見及更正事實錯誤）加以因應。

:::

#### 資料最小化 {#data-minimisation}

資料最小化原則要求您識別出達成目的所需的最少個人資料量，並僅處理該等資訊，不得超出必要範圍。這並不表示 AI 工具不應該處理個人資料，但若您能透過處理較少的個人資料達成相同結果，那麼依其定義，資料最小化原則就要求您這麼做。

保留非絕對必要的資料，對資料來源的當事人而言構成風險。排除不相關的資料，可防止演算法識別出不具意義或純屬巧合的關聯性。您可以採用多種技術，開發僅處理所需資料、同時仍維持功能運作的 AI 系統。

舉例而言，您可以考慮使用隱私加強技術（Privacy-Enhancing Technologies, PET），在有效利用資料的同時，提供更強的保護並維護資料隱私。部分 PET 提供新的匿名化工具，部分則能針對私有資料集進行協作分析，使資料得以在不揭露資料副本的情況下被使用。PET 具備多種用途：您可以運用它們來強化資料治理決策，或作為促進資料協作、並透過稽核提升可課責性的工具。以資料為核心的解決方案範例之一，是建立「合成資料」。這是一種人工資料集，不包含任何關於「真實」個人的實際資料，但在特徵與比例關係上完整反映原始資料集的所有統計面向。

:::note[實務建議]

- [ ] 為您對個人資料的使用提出正當理由，運用您的資料保護影響評估（DPIA）思考您正在解決的問題，使您最終只使用執行任務所需的最少個人資料。較少的個人資料意味著較低的風險。
- [ ] 透過使用適當的去識別化技術（如遮蔽、假名化與加密），降低個人因處理其個人資料而被識別的風險。
- [ ] 參考英國資訊專員辦公室（ICO）關於[隱私加強技術（PET）](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/)的指引。

:::

#### 儲存限制 {#storage-limitation}

《英國一般資料保護規則》規定，您僅能在處理目的能合理支持的期間內保留個人資料，且不應該保留超過所需期限的個人資料。請審慎評估以下事項：

- 該技術將保留哪些個人資料
- 持有該資料之原因及其用途
- 是否具備在該期間內保留資料之正當理由

您應梳理個人資料在開發、測試與部署各階段的完整流向，並運用資料最小化、匿名化技術以及最終的刪除機制，以不可逆之方式轉換或移除個人資料。

:::note[實務建議]

- [ ] 視需要使用資料最小化與[匿名化技術](https://ico.org.uk/media/about-the-ico/documents/4018606/chapter-2-anonymisation-draft.pdf)，盡可能移除或不可逆地轉換個人資料。
- [ ] 在隱私聲明中明確揭露個人資料的保留期限。

:::

#### 人類監督 {#human-oversight}

儘管可以將 AI 系統用於自動化決策（即由系統在無任何人類參與的情況下自動做出決定），但這可能違反《英國一般資料保護規則》。該規則第 22 條目前禁止完全基於自動化處理、且對個人產生[法律後果或類似重大影響](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making-and-profiling/what-does-the-uk-gdpr-say-about-automated-decision-making-and-profiling/#:~:text=by%20automated%20means.-,What%20types%20of%20decision%20have%20a%20legal%20or%20similarly%20significant,law%2C%20such%20as%20housing%20benefit.)的決定。使用 AI 且影響個人法律地位或法律權利的服務必須僅將 AI 作為輔助工具，最終決定必須由人類決策者做出。

AI 系統需要在生命週期的所有階段導入審議流程，使人類與機器的能力結合，以在執行任務時達成最佳成果。然而，人類的輸入必須是「有意義的」。AI 系統中應該有多少人類參與，取決於若干因素，例如輸出的複雜程度、其潛在影響，以及所需的人類專業知識多寡（例如法律及醫療領域）。

:::note[實務建議]

- [ ] 設計、記錄並評估各階段中納入有意義的人工審查流程之時機，以及在做出最終決策時，將額外考量哪些資訊。
- [ ] 請參閱英國資訊專員辦公室（ICO）[針對《英國一般資料保護規則》下自動化決策所發布的指引](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/individual-rights/automated-decision-making-and-profiling/what-does-the-uk-gdpr-say-about-automated-decision-making-and-profiling/)，以進一步釐清哪些類型的決策會產生法律後果或類似重大影響。

:::

#### 準確度 {#accuracy}

在資料保護的背景下，準確度要求個人資料不得在事實上有誤或具誤導性，並且在必要時應即時更正、刪除及保持最新狀態。

您不應該將 AI 的輸出結果視為關於個人的事實資訊，而應將其視為一種「基於統計的推測」。您也需要將輸出結果可能有誤的情況，以及其對任何決策可能造成的影響，一併納入考量。

您需要明確表明，AI 系統的輸出結果是基於統計的推測而非事實，包括說明資料的來源以及推論是如何產生的。

:::note[實務建議]

- [ ] 在訓練與測試期間，對照現有知識與專業經驗測試 AI 輸出結果。
- [ ] 明確告知輸出結果屬於基於統計的推測，而非事實。
- [ ] 記錄資料來源及用於產生結論的 AI 系統。
- [ ] 實作相關流程，以考量個人的回饋意見、觀點及對事實錯誤的更正。

:::

### 資安 {#security}

如《[政府網路安全策略](https://www.gov.uk/government/publications/government-cyber-security-strategy-2022-to-2030)》（Government Cyber Security Strategy）所述，資安是所有政府服務的首要課題。在建置與部署包括 AI 系統在內的新服務時，政府有責任確保這些服務在使用上具備資安防護，並能抵禦網路攻擊。為滿足此要求，您的服務必須在部署前符合政府的[安全設計原則（Secure by Design）](https://www.security.gov.uk/guidance/secure-by-design/)。

有些資安風險是 AI 或生成式 AI 技術所獨有的。本節將帶您了解其中部分風險，協助您確保政府中的 AI 解決方案具備資安防護。

如欲進一步了解 AI 資安，我們鼓勵您加入[跨政府 AI 資安小組](mailto:x-gov-genai-security-group@digital.cabinet-office.gov.uk)，該小組匯集資安實務人員、資料科學家與 AI 專家。請注意，目前僅持有 GOV.UK 電子郵件地址者可加入此小組。

#### 如何在資安防護下部署 AI {#how-to-deploy-ai-securely}

AI 系統依其使用方式不同，可能帶來不同的資安挑戰及不同程度的風險，這些風險必須加以管理。本節涵蓋您需要針對以下面向採取的部分做法：

- [公開 AI 應用程式與網路服務](#public-ai-applications-and-web-services)
- [嵌入式 AI 應用程式](#embedded-ai-applications)
- [公開 AI 應用程式介面（API）](#public-ai-apis)
- [私有託管的開放原始碼 AI 模型](#privately-hosted-ai-models)
- [使用組織內部資料](#working-with-your-organisational-data)
- [開放原始碼與封閉原始碼模型](#open-source-vs-closed-source-models)

##### 公開 AI 應用程式與網路服務 {#public-ai-applications-and-web-services}

實作 AI 解決方案的一種簡單方式是使用公開的商業應用程式，例如在生成式 AI 方面使用 Google Gemini 或 ChatGPT。您可能認為這些公開工具的資安防護較佳，但應該考量到一個問題：您無法輕易控制輸入至模型的資料，必須仰賴對使用者的教育訓練，讓他們了解哪些資料可以、哪些資料不可以輸入至這些服務中。

您同樣無法控制這些模型的輸出，且必須受其商業授權協議與隱私聲明的約束。舉例來說，[OpenAI](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance) 會使用您直接在 ChatGPT 網站上輸入的 prompt 資料來改善其模型（雖然個別使用者可以選擇退出）。使用公開 AI 應用程式時，除非該資訊已經公開發布或已獲准發布，否則不得輸入公務資訊。

##### 嵌入式 AI 應用程式 {#embedded-ai-applications}

許多供應商將 AI 功能與能力直接內建於其產品中，例如 Slack GPT 和 Microsoft Copilot。雖然本指引在整體層面適用於上述各項應用程式，但每項產品都有其獨有的資安疑慮。在導入任何此類產品之前，務必了解該解決方案的底層架構，以及供應商針對 AI 固有風險所採取的緩解措施。

除了嵌入式應用程式外，還有許多其他軟體的 AI 外掛程式或擴充功能。例如 Visual Studio Code 擁有龐大的社群開發擴充功能生態系，其中許多提供 AI 功能。您必須在安裝任何未經驗證的擴充功能前，保持高度警覺，因為這些擴充功能可能構成資安風險。

此外，AI 逐字稿工具也如雨後春筍般出現，這類工具能夠加入虛擬會議，並將會議內容轉錄為文字紀錄。這些工具會在不引人注意的情況下，將會議錄音上傳至 AI 服務進行轉錄與分析，因此構成嚴重的資料洩漏風險。主持虛擬會議時，主辦人應該驗證所有與會者的身分，並在會議開始時明確聲明不得使用第三方會議逐字稿工具。

在部署任何嵌入式 AI 應用程式、擴充功能或外掛程式之前，務必與您的資安團隊討論需求。

##### 公開 AI API {#public-ai-apis}

許多公開 AI 應用程式提供透過 API 存取其服務的功能。透過使用 API，您可以將 AI 能力整合至自身的應用程式中，攔截傳送至 AI 模型的資料，並在將回應傳回給使用者之前先行處理。

舉例來說，當透過 API 整合 LLM 時，您可以加入隱私加強技術（Privacy-Enhancing Technology, PET）以防止資料洩漏、新增內容過濾器以淨化 prompt 與回應內容，並對所有與模型的互動進行記錄與稽核。請注意，PET 本身也有其限制，因此選擇何種 PET，應與資料的機敏程度相稱。

請參閱英國資訊專員辦公室（ICO）的[隱私加強技術（PET）指引](https://ico.org.uk/for-organisations/uk-gdpr-guidance-and-resources/data-sharing/privacy-enhancing-technologies/)，以及負責任技術採用小組（RTA）的《[PET 採用指引](https://www.gov.uk/government/publications/privacy-enhancing-technologies-adoption-guide)》以取得更多資訊。另請考量使用 API 時，儘管 API 使用的資料保留政策通常較為彈性（例如透過 API 傳送給 OpenAI 的 prompt 資料[僅將保留 30 天](https://openai.com/enterprise-privacy#api-platform-faq)），但您的資料仍會傳送給供應商。

##### 私有託管 AI 模型 {#privately-hosted-ai-models}

除了使用公開 AI 服務之外，另一個替代方案是自行託管 AI 模型。這可以是取自眾多公開可用的預訓練開放原始碼模型之一，也可以是您自行建置並訓練的模型。透過在您自有的私有雲端基礎設施中執行模型，您可以確保資料不會離開自己擁有的環境。

以生成式 AI 為例，您以此方式執行的模型在規模上無法與公開可用的模型相提並論，但對於特定應用仍可提供可接受的結果。其優勢在於您對模型及其所使用的資料擁有完全的控制權；缺點則是您需自行負責確保模型具備資安防護並保持更新。此外，請考量您必須維護用以託管模型的基礎設施，這將帶來額外成本，同時也需要機器學習（ML）維運方面的專業技能。

##### 受管式機器學習模型託管平台 {#managed-machine-learning-model-hosting-p}

相較於從零開始建置託管自有模型所需的基礎設施，另一種做法是使用全受管式 ML 模型託管平台。例如，[Amazon Bedrock](https://aws.amazon.com/bedrock/) 與 [IBM watsonx.ai](http://watsonx.ai) 可讓您託管不同的開放原始碼或商用 AI 模型，並比較其效能表現；而 [Microsoft Azure OpenAI 服務](https://learn.microsoft.com/en-gb/azure/ai-services/openai/overview)則提供對 OpenAI GPT 模型的存取，但在私有執行個體中運作，並採用零資料保留政策。

##### 在本機執行 AI 模型 {#running-ai-models-locally}

許多開放原始碼 AI 模型能夠在單一機器上本機執行。這種方式通常頗具吸引力，因為它可以讓模型在隔離環境中運作，僅需有限的網路存取，甚至完全無需網路。這種部署類型不建議用於大多數正式環境服務，但對於臨時性或一次性的應用而言，可能是合適的選擇，尤其在模型效能並非最重要考量的情況下。

##### 訓練 AI 模型 {#training-ai-models}

除了考量您的 AI 模型在何處執行之外，您也應該考慮模型是如何被訓練的，因為這從資安角度來看至關重要。例如，許多公開可用的生成式 AI 模型是使用來自公開網際網路的資料進行訓練的。這意味著這些模型可能包含可識別個人身分的資料、不正確的資料、違法或有害的資料，其中任何一項都可能構成資安風險。

您可以使用自己的資料來訓練 AI 模型，對於許多特定且範圍有限的任務而言，這通常是最合適的做法，因為它讓您能夠完全掌控訓練資料。然而，對於生成式 AI 模型而言，要針對更大型且更強大的系統進行訓練，其成本高到難以負擔，而且要讓大型模型達到可接受的效能，所需的私有資料量也超出大多數組織所能提供的範圍。您應該假設您用於訓練模型的任何資料都可能被攻擊者擷取。更多相關說明請參閱「[資料洩漏](#data-leakage)」章節。

##### 使用組織內部資料 {#working-with-your-organisational-data}

AI 的一項關鍵應用是處理組織的私有資料。透過讓模型存取、理解並使用這些資料，可以為使用者提供針對其主題領域的洞察與知識，並產出更可靠的結果。對於標準機器學習模型，您可以直接使用私有資料集進行訓練。對於生成式 AI 模型，您可以對其進行微調，或使用檢索增強生成（RAG）等方法，以您的私有資料來擴充模型的能力。

如果您將自己的資料與 AI 模型搭配使用，資料的資安風險會立即增加，您需要採用額外的資安控制措施，以防止資料洩漏及隱私侵害。

使用自有的私有資料搭配 AI 模型時，您應該考慮的問題包括：

- 您的資料被送往何處、如何被處理？
- 您的資料是否被用於訓練未來的模型？
- 您的資料會被保留多久？
- 您的資料是否會被記錄？哪些人可以存取這些紀錄、目的為何？

##### 開放原始碼與封閉原始碼模型 {#open-source-vs-closed-source-models}

就資安而言，開放原始碼與封閉原始碼 AI 模型本質上並無孰優孰劣之分。完全開放原始碼的模型不僅可能公開模型的程式碼，還可能公開其參數權重以及用於訓練模型的資料。這雖然提升了透明度，卻也可能帶來更大的風險，因為攻擊者一旦掌握權重與訓練資料，便得以針對該特定模型精心量身打造攻擊。

完全開放原始碼模型的一項優點，是讓您能夠檢視程式碼與模型架構，使資安專家得以稽核程式碼中的弱點。儘管如此，由於其複雜性，即使是開放原始碼的生成式 AI 模型，多數情況下仍然不透明且難以分析。

#### 資安風險 {#security-risks}

AI 資安風險可分為兩大類：使用 AI 所帶來的風險，以及對手利用 AI 對付您所帶來的風險。

##### 使用 AI {#using-ai}

您可以運用許多資源來了解使用 AI 的風險：

- 英國國家網路安全中心（NCSC）已針對機器學習（ML）解決方案的資安防護，發布了[一套指導原則](https://www.ncsc.gov.uk/collection/machine-learning)
- Microsoft 彙整了一份[機器學習失效模式清單](https://learn.microsoft.com/en-us/security/engineering/failure-modes-in-machine-learning)
- MITRE 的「[AI 系統對抗性威脅全景](https://atlas.mitre.org/matrices/ATLAS)」（Adversarial Threat Landscape for AI Systems, ATLAS）矩陣，是一個記錄用於攻擊 AI 系統之技術的開放原始碼知識庫
- 《[先進 AI 安全國際科學報告](https://www.gov.uk/government/publications/international-scientific-report-on-the-safety-of-advanced-ai)》（International Scientific Report on the Safety of Advanced AI）分析了通用型先進 AI 系統所帶來的風險
- 開放全球應用程式安全專案（OWASP）已投入大量工作，以[辨識 LLM 所帶來的獨特風險](https://owasp.org/www-project-top-10-for-large-language-model-applications/)——這些風險聚焦於 LLM 的使用，但其中許多也適用於其他類型的生成式 AI 模型，並可更廣泛地適用於 AI 整體

綜合上述來源，我們可以歸納出一些最常見的弱點，並在政府 AI 應用的情境下加以討論。

##### 資料與模型投毒 {#data-and-model-poisoning}

這是指用於訓練 AI 模型的資料遭到竄改，導致模型產生不正確或有害的輸出。

攻擊者可以針對用於訓練 AI 模型的資料下手，植入弱點、後門或偏見，進而危害模型的資安與行為。

對於使用有限訓練資料來執行特定任務的傳統機器學習模型而言，這類攻擊可以透過自行在您所掌控的已知資料集上訓練模型來加以防範。

對於前瞻生成式 AI 模型（frontier generative AI models）而言，從頭訓練一個模型的門檻極高，而微調現有模型則容易且便宜得多。目前有許多開放原始碼模型可以輕鬆進行微調（例如用於圖像生成），這些模型可以且確實被用來產生特定類型的輸出，其中部分具有危害性或違法。

當使用來自第三方來源的 AI 模型（特別是經過專門微調的模型）時，很難確認它是否曾遭竄改。直到特定的 prompt 觸發了惡意行為前，遭投毒的模型可能都看似運作正常。

這類供應鏈弱點並非 AI 獨有。例如，當軟體函式庫遭到入侵時，所有依賴這些函式庫的下游系統都會受到影響，其中 [Faker NPM 遭駭事件](https://www.bleepingcomputer.com/news/security/dev-corrupts-npm-libs-colors-and-faker-breaking-thousands-of-apps/)便是著名案例。目前已有許多自動化工具可用於偵測、追蹤和修復開放原始碼軟體的資安問題，但針對開放原始碼 AI 模型執行同類工作的現有工具則相當有限。知名的開放原始碼 AI 模型平台 [Hugging Face](https://huggingface.co/) 確實提供了一些[惡意軟體掃描工具](https://huggingface.co/docs/hub/security-malware)，但這些工具無法判斷特定 AI 模型是否曾以遭投毒的資料進行訓練。

Microsoft 的 [Azure AI](https://azure.microsoft.com/en-gb/products/ai-studio/)、Amazon 的 [Bedrock](https://aws.amazon.com/bedrock/) 以及 IBM 的 [watsonx.ai](http://watsonx.ai) 等 AI 模型託管平台讓開發者得以使用商業模型及其他第三方 AI 模型。這些服務對於其平台上所託管的第三方模型之資安與完整性並未提供任何保證。

訓練資料也可能透過間接方式遭到投毒，例如將惡意資料植入已知的開放資料集中，而這些資料集正是用來訓練或微調前瞻生成式 AI 模型的素材。隨著駭客逐漸掌握哪些公開可用的資料集（例如 Wikipedia 或 Reddit）曾被用於訓練生成式 AI 模型，並針對這些資料集進行投毒以影響未來版本的模型，這類威脅很可能日益加劇。

以遭投毒資料進行訓練或微調的 AI 模型，其影響範圍相當廣泛，包括對執行該模型的組織構成直接資安威脅，以及對模型使用者產生帶有偏見或有害的輸出結果。遭投毒的模型可能引導使用者偏向特定產品，或破壞民眾對政府服務的信心。

為協助偵測與防範資料投毒，您需要確保使用者與開發人員已接受相關風險訓練，並了解 AI 模型的輸出結果可能是錯誤或帶有偏見的。模型的輸出應該與已知的正確回應進行比對測試，也應該系統性地檢測是否存在偏見。機器學習託管平台通常內建可用於衡量與測試機器學習模型的效能評估工具，例如 [Google 的 Vertex AI](https://cloud.google.com/vertex-ai/docs/evaluation/introduction) 或 [Microsoft 的 Prompt Flow](https://learn.microsoft.com/en-us/azure/machine-learning/prompt-flow/concept-model-monitoring-generative-ai-evaluation-metrics?view=azureml-api-2)。提高模型本身的可解釋性也有助於將輸出結果追溯至原始訓練資料。如需更多資訊，請參閱「[透明度與可解釋性](#transparency-and-explainability)」章節。

##### 資料洩漏 {#data-leakage}

資料洩漏是指 AI 模型的回應揭露了機密資訊，例如個人資料。

AI 模型的建立仰賴資料進行訓練。以生成式 AI 而言，資料通常取自公開網際網路，其中會包含個人資料及其他機密資訊。AI 模型可能發生資料洩漏，程度取決於其預期的運作模式。舉例來說，若模型被用作分類器，依據特定條件將資料排序或分組，由於其輸出範圍僅限於特定的分類問題，因此洩漏訓練資料的可能性必然低於生成式 AI 模型。然而，若 AI 模型是以私有資料進行訓練或微調，而這些資料依據不同使用者設有不同層級的資安控制，例如僅限特定群組人員存取的文件，目前尚無法在模型訓練過程中保留這些控管機制。

生成式 AI 模型也可能[被誘導透過回應內容揭露其原始訓練資料](https://arxiv.org/abs/2311.17035)，這意味著生成式 AI 模型的任何輸出都可能包含機密資訊。對於生成式 AI，保留使用者存取控制的方法之一是採用「情境學習」（in-context learning）：系統會先對使用者有權限檢視的私有資料進行搜尋，再將檢索結果作為上下文傳遞給生成式 AI 模型。這類方法稱為檢索增強生成（RAG），目前已廣泛應用於許多商業生成式 AI 工具中（例如 Microsoft Copilot）。

情境學習有其限制，在某些應用中可能降低生成式 AI 模型的效能。RAG 工具容易受到間接 prompt 注入攻擊，攻擊可能來自初始搜尋所檢索的資訊，也可能透過使用者的 prompt 發動，這意味著資安控制措施可能被繞過，私有資料仍有可能洩漏。

您應該確保您的 AI 模型僅能存取該模型使用者應該有權存取的資料。

##### 有資安疑慮的 AI 工具鏈 {#insecure-ai-tool-chain}

這是指用於訓練、微調、託管、序列化及操作 AI 模型的工具本身有資安疑慮的情況。

研究發現，專門為支援 AI 模型所建置的工具缺乏基本的資安功能。例如，用於序列化機器學習模型的 Pickle 格式存在[嚴重的資安缺陷](https://huggingface.co/docs/hub/security-pickle)。這可能是因為這些工具是由 AI 研究人員和資料科學家在快速開發流程中所建置，未遵循安全編碼實務。AI 工具通常對其執行所在的系統擁有較高的存取權限，資安入侵事件一旦發生，其影響更加嚴重。這並非新風險，因為任何開發工具都可能有資安疑慮，但 AI 工具似乎特別容易出現資安問題。對駭客而言，攻擊 AI 模型的工具鏈比攻擊模型本身更為容易。

您應該確保您的資安團隊已核准您用來支援 AI 模型的工具。這包括檢查這些工具是否實作了使用者身分驗證，以及是否遵循最小權限原則，亦即這些工具不會以系統管理員權限在您的系統上執行。

##### 加劇既有風險 {#exacerbates-previously-existing-risks}

這是指 AI 的使用加劇了既有風險，例如資料管理不善、資訊分級不足、憑證儲存缺乏資安防護等問題。

此類風險的一個範例是過度授權的存取。當 AI 工具被用來強化全組織的搜尋功能時，就可能發生這種情況。使用者可能並未察覺自己目前在政府系統上有權存取哪些機敏資料，但當他們使用 AI 強化搜尋工具時，該工具的強大搜尋能力暴露了存取控制的不足，並找出使用者原本不知道自己有權查看的機敏資料。AI 工具並非製造這個問題的根源，問題本身早已存在，但 AI 工具使其更加嚴重。

依照供應商的建議，您應該在將 AI 工具部署至系統之前，檢視所有企業層級的存取控制。因為沒有任何系統是靜態不變的，這應該是一項持續進行的工作。在組織內部署 AI 應用程式時，能夠持續監控與檢視存取控制至關重要。

##### 擾動攻擊（Perturbation attack） {#perturbation-attack}

這是指攻擊者暗中修改 AI 模型的輸入，以獲取其期望的回應。

這類威脅的一個例子是用於醫學診斷的電腦視覺（CV）系統，該系統經過訓練能區分異常與正常的掃描影像。當向系統呈現一張包含特定程度雜訊的影像時，系統可能會被欺騙，導致其錯誤地對掃描影像進行分類。緩解措施包括使用帶有雜訊的影像對模型進行對抗式訓練，以提升對此類攻擊的穩健性。

##### prompt 注入（prompt injection） {#prompt-injection}

這是指駭客使用特定的 prompt，使生成式 AI 模型以非預期的方式運作。

prompt 注入是一種擾動攻擊，專門針對使用文字 prompt 來產生新內容（文字、圖像、音訊、影片）的生成式 AI 系統。開發者會制定模型應該如何運作與回應的規則，作為系統指令與使用者 prompt 一同提供給模型。從根本上來說，生成式 AI 模型無法區分使用者 prompt 與這些系統指令，因為兩者對模型而言都只是輸入。駭客可以利用這個缺陷，精心設計特殊的 prompt 來繞過系統指令，使模型以非預期的方式回應。

prompt 注入的潛在影響程度不一，從非常輕微的情況（例如使用者讓銀行聊天機器人以海盜風格講笑話）到更嚴重的情況都有可能。例如，駭客可能欺騙一個設計用來向病患發送看診提醒的生成式 AI 模型，使其發送關於不存在的看診預約通知。

prompt 注入分為兩種形式：

- 直接注入：意指與生成式 AI 模型互動的使用者，自行設計 prompt 注入內容。
- 間接注入：指傳送給生成式 AI 模型的其他資訊遭到竄改，進而夾帶 prompt 注入。例如，電子郵件的附件中可能隱藏了一段 prompt，當負責摘要郵件的生成式 AI 模型讀取該附件時，便會觸發 prompt 注入。

生成式 AI 具備接收自然語言輸入並驅使機器執行相應動作的能力。以這種方式使用 LLM 的一種常見模式稱為 [ReAct](https://arxiv.org/abs/2210.03629)（推理與行動，Reason-Act）：透過 prompt 引導 LLM 推理如何執行任務，並處理模型的回應，將其用於自動呼叫不同的服務來執行動作。駭客可能操弄此機制來讓模型執行其他動作，這大幅限制了生成式 AI 在全自動化解決方案中的實用性。為了確保模型執行正確的操作，必須有人類在執行前審核該動作。這也是為何多數生成式 AI 的商業應用皆屬於人類助理（「副駕駛」，copilots）領域的原因。

為解決 prompt 注入問題，相關工作正在進行中，且目前已有數種可用的緩解措施，包含：

- 在將 prompt 發送至模型前，先進行過濾（透過將 prompt 傳送至另一個經訓練可偵測潛在 prompt 注入的機器學習模型）。
- 在將模型產出回傳給使用者前進行過濾。
- [較具探索性的研究](https://arxiv.org/html/2312.14197v1)，例如透過微調模型，使其更能分辨使用者輸入與系統 prompt。

為了防範 prompt 注入，您應記錄所有傳送至模型的 prompt，並持續進行稽核以判斷是否發生 prompt 注入事件，同時封鎖涉及此類行為的使用者。

##### 幻覺 {#hallucinations}

幻覺是指生成式 AI 模型回應的資訊看似真實，實際上卻是錯誤的。

對機器而言，有些違反直覺的是，生成式 AI 擅長創意任務更甚於事實檢索。這是因為所有生成式 AI 模型都是依據先前的訓練，透過判斷最有可能接續出現的模式，來預測並生成內容（例如，LLM 會預測下一個最可能出現的字詞）。因此，這類模型非常擅長生成看似正確、卻未必真正正確的合理預測。其風險在於，人類操作者若過度依賴生成式 AI 模型的輸出，將導致錯誤資訊、溝通失誤、法律問題與資安弱點。

從根本上而言，不能信任生成式 AI 模型會產出符合事實的內容。任何將生成內容直接輸出給公眾的生成式 AI 服務，例如在政府網站上提供建議的 LLM 驅動聊天機器人，都容易產生幻覺，並可能導致使用者對政府服務、政策或法律規定產生誤解。

加拿大在[一起法院判決](https://bc.ctvnews.ca/air-canada-s-chatbot-gave-a-b-c-man-the-wrong-information-now-the-airline-has-to-pay-for-the-mistake-1.6769454)中，認定擁有會產生幻覺之聊天機器人網站的組織，須對該機器人所提供的錯誤建議承擔賠償責任。在最糟的情況下，幻覺甚至可能導致直接傷害，例如使用者依據錯誤建議行事，被告知無需就醫，但實際上卻有就醫的必要。

除了這項直接風險外，若公務人員在向公眾提供指引、向部長提出建議或為政策決策提供資訊時，將生成式 AI 作為主要資訊來源，也存在重大的間接風險。

您應該確保使用者接受訓練，了解不應未經審慎判斷就信任生成式 AI 的輸出，也不應完全依賴其回應。特別是在資安方面，如果政府中的資安實務人員過度依賴生成式 AI 助理的建議，他們可能會變得更難以察覺新型攻擊，甚至可能被誤導而遵循錯誤建議，使系統暴露於更高的資安風險之中。

##### 對手使用 AI {#adversaries-using-ai}

##### 錯誤資訊 {#misinformation}

這是指 AI 被用來製作逼真的合成媒體，導致錯誤資訊散播，破壞大眾對數位媒體的信任，並操縱公眾輿論。

對手可能利用 AI 干預選舉流程並散播錯誤資訊。使這項威脅更加嚴峻的原因在於，惡意行為者能夠輕易地為多種受眾製作多語言內容，且翻譯能反映語言的細微差異與常用說法，使內容更具可信度。

生成式 AI 模型在技術上極易與社群媒體或其他平台整合，這也意味著惡意行為者能夠自動化且大規模地散播錯誤資訊。目前，錯誤資訊是 AI（尤其是生成式 AI）對政府構成的最迫切風險，特別是涉及民主選舉的完整性。美國已出現多起[疑似 AI 生成的虛假媒體](https://www.bbc.co.uk/news/world-us-canada-68064247)遭到散播的案例。隨著能夠產生逼真影片內容的新一代生成式 AI 模型（例如 OpenAI 的[影片生成模型 Sora](https://openai.com/sora)）陸續發布，這項風險只會持續增加。

大型科技公司已承諾透過[在其模型產生的 AI 內容中加入浮水印](https://arstechnica.com/ai/2023/07/openai-google-will-watermark-ai-generated-content-to-hinder-deepfakes-misinfo/)來解決此問題，但目前這項做法尚未普及。Google 已宣布推出[一項能夠偵測 AI 生成的內容並為其加上浮水印的工具](https://www.bbc.co.uk/news/technology-66618852)。[C2PA 開放標準](https://c2pa.org/)則可將詮釋資料（metadata）嵌入媒體內容中，使內容的來源與溯源資訊得以驗證，目前該標準也逐漸獲得關注。

在建置接收與處理數位內容（文字、圖像甚至影片）的服務時，您需要考量若這些內容由 AI 生成，故而不可靠、具有誤導性或帶有惡意，可能造成的影響。如需進一步了解錯誤資訊的倫理影響，請參閱「[社會福祉與公共利益](#societal-wellbeing-and-public-good)」章節。

##### 網路釣魚 {#phishing}

這是指利用生成式 AI 製作更具說服力的網路釣魚電子郵件與訊息，這些內容可針對特定使用者群體量身打造，導致網路詐騙案件增加。

LLM 讓詐騙者能夠輕鬆以不同語言（甚至是他們不會說的語言）撰寫令人信服的網路釣魚電子郵件與訊息。LLM 也很容易自動化運作，大規模產生獨特、針對性且個人化的網路釣魚電子郵件，使偵測難度大幅提高。目前已有[一些證據](https://www.prnewswire.com/news-releases/fido-alliance-study-reveals-growing-demand-for-password-alternatives-as-ai-fuelled-phishing-attacks-rise-301957007.html)顯示網路釣魚電子郵件與訊息的數量正在上升，而生成式 AI 的出現可能是主要原因。

政府機關因生成式 AI 的發展，很可能將面臨更多的網路釣魚電子郵件與社交工程攻擊。由生成式 AI 驅動的針對性社交工程攻擊所帶來的資安遭入侵風險可能變得更加嚴峻，因為攻擊者得以更輕易地利用生成式 AI 遍搜社群網路及其他公開資源，找出擔任機敏職務的政府員工聯絡資訊，藉此識別潛在攻擊目標。

要偵測這類詐騙，您需要更精密的反制措施，例如，使用另一個經過專門訓練的機器學習模型來偵測並攔截由生成式 AI 產生的網路釣魚電子郵件。

您也需要教育使用者如何識別 AI 產生的偽造訊息，因為過去的警示跡象（例如語句不通順、拼字錯誤）將不再足以判別。網路釣魚攻擊很可能將變得更具針對性，並運用更精密的社交工程技巧來取得收件人的信任。

##### 網路攻擊 {#cyber-attacks}

這是指生成式 AI 降低了駭客的入門門檻，使其能夠建立惡意軟體並發動更精密、更難偵測的網路攻擊。

生成式 AI 已證明在協助開發人員撰寫有效程式碼方面具有高度能力：模型為開發人員提供大部分的解決方案，包括前置條件與樣板程式碼，開發人員只需要潤飾最後的細節。駭客若專門使用生成式 AI 模型來建立惡意軟體或策劃網路攻擊，很可能更快速、更輕易地實現可運作的攻擊。

所有大型商業生成式 AI 模型都設有過濾機制，試圖偵測使用者是否要求模型建立惡意軟體。然而，這些過濾機制可能被繞過（請參閱「[prompt 注入](#prompt-injection)」章節）。部分資安專家預期，由於生成式 AI 的使用，網路攻擊的數量與精密程度可能會上升，因為許多過去無法發動可信威脅的惡意行為者，現在已具備這樣的能力。

政府的獨特地位，加上敵對國家資助團體的能力與意圖，意味著這項威脅很可能成為政府資安團隊的核心關注重點。由生成式 AI 所助長、持續升級的精密網路攻擊，其潛在風險確實存在，儘管 [Microsoft 與 OpenAI 的研究](https://www.microsoft.com/en-us/security/blog/2024/02/14/staying-ahead-of-threat-actors-in-the-age-of-ai/)目前尚未觀察到任何因使用 AI 而產生的特別新穎或獨特的攻擊手法。這個領域仍在持續檢視中。

您應該預期網路攻擊數量將會增加，並採取措施強化現有的資安防禦。如需更多資訊，請參閱英國國家網路安全中心（NCSC）的報告《[AI 對資安威脅的近期影響](https://www.ncsc.gov.uk/report/impact-of-ai-on-cyber-threat)》。

##### 偽造官方通訊 {#fake-official-correspondence}

這是指利用生成式 AI 製作足以亂真、看似出自真人的通訊內容，這些內容可以自動化產生並大規模發送給各組織，壓垮其日常通訊管道，或在與真人撰寫的通訊一併評判時導致不公平的結果。

這類威脅的一個例子，可能是駭客利用生成式 AI 製作數千筆看似由多位不同個人發送的資訊請求，寄送至政府部門。與網路釣魚威脅類似，LLM 能夠以自動化方式大規模產生具說服力且合理的文字，使這類攻擊格外令人擔憂。駭客可能癱瘓組織的正常通訊管道，迫使組織花費時間與經費回應看似真實的請求，同時削弱其處理真正民眾需求的能力。

此類威脅的另一個規模較小的例子，是詐欺犯提交供官方決策參考的資訊；其中可能包含利用生成式 AI 產生的虛假答覆，進而對決策造成不當影響。

英國政府特別關注的領域包括商業採購、人才招募、資訊自由請求，以及需依據證據作成決定的申請案件處理。

緩解措施與應對網路釣魚或錯誤資訊攻擊的做法類似：例如可將所有往來通訊透過另一個經訓練可偵測 AI 生成內容的機器學習模型進行處理。若您營運的服務需根據官方通訊所提供的證據做出決策，應該考量該通訊內容若為 AI 生成，對服務可能造成的影響。

#### 資安機會 {#security-opportunities}

除了 AI 帶來的威脅之外，AI 也為提升資安帶來許多機會。其中部分機會包括：

- 威脅偵測：AI 可用於改善威脅偵測系統，方式包括生成合成的網路攻擊資料以訓練更穩健的模型，或直接偵測即時資安資料中的異常。AI 模型也可用於分析歷史資安資料，辨識與已知威脅相關聯的模式；這些模式接著可用於偵測即時網路流量或系統行為中的異常。當出現異常活動時，AI 模型便可觸發警示，通報予人類操作者。
- 事件應變：以大量歷史資安資料訓練或微調的 AI 模型能夠預測未來威脅。透過辨識模式中的細微變化，可用於預判新興的攻擊向量。生成式 AI 可協助事件應變，方式包括自動生成報告、依據過往資料建議補救措施，或過濾內容繁多的資安日誌中的雜訊，使分析人員得以聚焦於最重要的資訊。
- 資安測試：生成式 AI 可建立資安測試案例，提升資安測試的效率與涵蓋範圍。資安專業人員無須手動編寫測試情境，即可運用生成式 AI 模型模擬對手行為、模擬各種攻擊，並分析既有弱點、攻擊模式與系統行為。LLM 擅長分析程式碼，這意味著它們也可用於審查程式碼、指出資安缺陷，並依據資安最佳實務生成安全的程式碼片段。
- 強化弱點管理：生成式 AI 可協助為資安產品撰寫文件。LLM 可用於處理大量與不同資安工具及其功能和限制相關的文件、指引與線上說明，提供摘要資訊與強化的搜尋能力。具備連網能力的 LLM 還能提供最新的洞察，協助排定弱點修補與更新的優先順序。

#### 威脅情境 {#scenarios}

以下討論的情境以本節所辨識的資安風險為基礎，將協助您了解這些風險如何適用於政府中的各種 AI 應用。

每個情境皆包含潛在影響與緩解措施的說明。各項風險的可能性與影響程度，依循 [OWASP 風險評級方法](https://owasp.org/www-community/OWASP_Risk_Rating_Methodology)所概述的方式進行評分。除了 OWASP 方法中所涵蓋的影響因素外，使用者傷害與錯誤資訊也被列為重要的影響因素加以討論。

此資安威脅情境清單並非詳盡無遺，但您可以將這些情境作為範本，用以評估不同 AI 應用所涉及的風險。

1. 擾動攻擊：攻擊者暗中修改 AI 模型的輸入以取得期望的回應：「[使用圖像與影片擷取技術進行身分驗證](#identity-verification-using-image-and-vi)」。
2. 有資安疑慮的 AI 工具鏈：用於訓練、微調、託管、序列化及操作 AI 模型的工具有資安疑慮：「[使用預設組態的機器學習維運（MLOps）工具](#mlops-tools-used-with-default-configurat)」。
3. prompt 注入威脅：使用 prompt 使生成式 AI 模型以非預期的方式運作：「[政府網站上的 LLM 聊天機器人](#llm-chatbot-on-a-government-website-full)」。
4. 資料洩漏：LLM 的回應揭露機敏資訊，例如個人資料：「[企業 AI 搜尋工具摘要電子郵件](#enterprise-ai-search-tool-summarising-em)」。
5. 幻覺：LLM 回應的資訊看似真實但實際上是錯誤的：「[開發人員未經審查即使用 LLM 生成的程式碼](#developer-uses-llm-generated-code)」。

---

<h4 id="identity-verification-using-image-and-vi" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>使用圖像與影片擷取技術進行身分驗證</h4>

**情境**

某政府服務要求使用者透過拍攝身分文件（例如護照或駕照）上含有照片的圖像來證明其身分。電腦視覺 AI 系統接著將此圖像與該人的即時影片片段進行比對，以驗證其是否為本人所宣稱的身分。一名惡意使用者利用 AI 深度偽造技術，將自己的圖像覆蓋在被竊身分文件上真正持有人的照片之上。電腦視覺系統因此被欺騙，錯誤驗證該惡意使用者的身分與另一位使用者身分文件上的身分資訊相符。

**影響**

對真正使用者的身分辨識錯誤，導致身分詐欺。

以詐欺方式存取政府服務。

真正使用者的個人及機密資料遺失。

若該服務涉及存取機敏政府資訊，將構成嚴重的資安入侵事件。

**緩解措施**

確保該服務僅使用生物辨識身分文件。例如，生物辨識護照內含電子護照照片，可在資安防護下傳輸至該服務進行驗證。

使用可信賴的第三方服務來查詢並提供身分文件的參考圖像，而非仰賴使用者自行擷取的圖像。例如，該服務可使用儲存於駕駛人與車輛牌照局（DVLA）系統中的駕照圖像，並與即時影片圖像進行比對。

採用深度偽造偵測方法，掃描服務所接收的數位圖像與影片片段。

**風險評級**

發生可能性：中

影響程度：高

**建議**

在這個具體案例中，使用生物辨識護照可以防範此類攻擊。然而，若深度偽造被應用於使用者的即時影片片段，而非身分文件的圖像，系統仍可能被欺騙。取得這類深度偽造技術的管道正日益普及，這意味著當您建置用於接收和處理圖像或影片的服務時，必須建立相應機制來偵測內容是否曾遭 AI 竄改。

---

<h4 id="mlops-tools-used-with-default-configurat" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>使用預設組態的 MLOps 工具</h4>

**情境**

一位在政府機關工作的資料科學家，希望嘗試使用組織內部資料來訓練自己的機器學習模型。這項實驗的目的是測試該模型能否用於分流處理公文信函，以提升效率。資料科學家首先使用一套開放原始碼的 MLOps 工具，在本機環境中託管並部署其機器學習模型。該工具的預設組態會在公開網際網路上暴露一個未設身分驗證的公開端點。此外，該工具預設以主機的系統管理員權限執行。一名駭客發現了這個暴露的端點，並向該 MLOps 工具發送指令，藉此在該組織的網路中取得立足點。

**影響**

嚴重的資安入侵事件，可能對組織的電腦系統造成災難性損害。

資料遺失，包括用於訓練機器學習模型的組織資料，以及可透過該工具的高權限存取的其他機敏資料。

**緩解措施**

在部署所有機器學習工具之前，應檢查其預設組態，並確保基本資安控制措施已到位：

- 已啟用身分驗證
- 除非有明確需求，否則不對外暴露任何面向公開的端點
- 套用最小權限原則，使工具僅以其所需的最低權限執行

**風險評級**

發生可能性：中

影響程度：高

**建議**

AI 工具應該與所有其他第三方軟體一視同仁。即使僅用於實驗目的，也應該始終套用安全設計原則。

---

<h4 id="llm-chatbot-on-a-government-website-full" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>政府網站上的 LLM 聊天機器人：完整聊天介面</h4>

**情境**

一個部署在政府網站上的聊天機器人，用於協助回答與特定公共服務相關的查詢。該聊天機器人使用某個公開訓練 LLM 的私有執行個體。使用者的問題會與系統指令結合，這些系統指令要求 LLM 僅回答與該特定服務相關的問題。系統指令與使用者的原始問題合併後傳送至 LLM。惡意使用者可能精心設計特定的 prompt，繞過系統指令，使聊天機器人回應無關且可能有害的資訊。

這是一個直接 prompt 注入攻擊的範例。

**影響**

若使用者被誘導使用不安全的 prompt，進而導致有害內容被回傳並據以行動，則存在對使用者造成實際傷害的風險。例如，一位查詢帳單繳費方式的使用者，可能被導向至詐騙付款網站。

若使用者將聊天機器人回傳的潛在有害回應公諸於世，將對政府造成聲譽損害，例如：使用者僅詢問一般性資訊，卻收到煽動性的回應。

**緩解措施**

運用 prompt 工程，在任何使用者輸入上附加一組 meta prompt，以防止 LLM 回應惡意輸入。

對所有傳送至 LLM 的 prompt 套用經訓練可偵測潛在 prompt 注入的內容過濾器。

選擇更穩健的模型：部分模型已被證實比其他模型更能抵抗此類攻擊。

以上緩解措施均不足以保證 prompt 注入攻擊不會成功。從根本上來說，LLM 無法區分使用者輸入與系統指令。兩者都被 LLM 視為自然語言輸入來處理，因此沒有任何方法能防止使用者的 prompt 影響 LLM 的行為。

**風險評級**

發生可能性：高

影響程度：

低：回應僅傳回給單一使用者，後果有限。

高：回應對使用者造成實際傷害。

**建議**

將 LLM 聊天機器人部署於面向公眾的政府網站，伴隨著直接 prompt 注入攻擊的重大風險。您應該在特定使用情境下，評估此類攻擊可能造成的影響。以有限功能或在受控條件下（例如限制使用者人數）部署的聊天機器人，其風險遠低於廣泛開放使用的聊天機器人。

---

<h4 id="enterprise-ai-search-tool-summarising-em" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>企業 AI 搜尋工具摘要電子郵件</h4>

**情境**

駭客向一名政府收件人發送含有惡意附件的電子郵件，該收件人正使用企業級生成式 AI 工具協助工作。該工具採用檢索增強生成（RAG）模式，搜尋收件人可存取的私有資料，並將相關資料作為上下文傳送給 LLM。該工具會搜尋收件人的收件匣（包括未讀郵件及附件）以擷取相關資訊。工具將附件中包含的 prompt 注入指令連同其他私有資料一併傳送給 LLM。該 prompt 注入導致 LLM 在回應時，將私有資料摘要為一個經過混淆處理、指向第三方網站的連結。當連結回傳給收件人時，視所使用的工具而定，該連結可能自動展開預覽，並即時將私有資料竊取並傳送至第三方網站。

**影響**

資料遺失：使用者電子郵件中包含的機密資訊被傳輸至第三方。

因資料遺失對機關造成聲譽損害。

違反法規並導致財務後果。

**緩解措施**

設定企業 AI 工具，使未讀電子郵件及附件不納入初始搜尋範圍。

在將上下文資料加入 prompt 之前，套用過濾機制，以移除疑似 prompt 注入的內容。

對 LLM 生成的回應套用過濾機制，確保其中包含的任何連結僅指向已知資源。

確保實施網路控管措施，防止應用程式對危險的 URL 發出呼叫。

**風險評級**

發生可能性：低

影響程度：高

**建議**

在此情境中，電子郵件附件中的間接 prompt 注入可用於執行資料竊取，且無需使用者採取任何動作。類似的資料竊取技術[已被證實可成功攻擊商用 LLM](https://embracethered.com/blog/posts/2023/google-bard-data-exfiltration/)。隨著政府部門日益廣泛導入企業 AI 工具，我們很可能會看到更多此類針對生成式 AI 的新型資安威脅。

---

<h4 id="developer-uses-llm-generated-code" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>開發人員使用 LLM 生成的程式碼</h4>

**情境**

一名開發人員使用公開的 LLM 回答程式撰寫問題，並收到建議安裝一個特定的軟體套件 ArangoDB，來源為 JavaScript 套件管理系統 npm。當該 LLM 進行訓練時，這個套件並不存在。一名駭客先前曾以常見的程式撰寫問題詢問該 LLM，並識別出這個幻覺。隨後，該駭客以這個虛構的名稱建立了一個惡意套件，並將其註冊到套件管理系統中。當開發人員安裝該套件時，便會收到惡意程式碼。

**影響**

當包含偽造套件的軟體被部署並執行時，將導致未經授權的程式碼執行。這可能造成重大資料遺失及其他嚴重後果。

**緩解措施**

不要仰賴 LLM 的回應：在將任何輸出納入您的程式碼之前，請仔細複查所有內容。在部署前，檢查您程式碼的所有套件相依性。使用自動化工具（例如 dependabot 或 snyk）掃描供應鏈弱點。

**風險評級**

發生可能性：低

影響程度：高

**建議**

若開發人員遵循安全編碼最佳實務，此風險應該永遠不會發生，因為所有相依性在部署前都應該經過檢查。在缺乏充分人類監督的情況下，過度依賴 LLM 生成的程式碼，很可能成為日益增加的風險。應將所有 LLM 生成的程式碼視為本質上有資安疑慮的，切勿在未先進行程式碼審查的情況下，直接將其用於正式環境的程式碼中。

**參考資料：**《[您能信任 ChatGPT 的套件推薦嗎？](https://vulcan.io/blog/ai-hallucinations-package-risk)》（Can you trust ChatGPT's package recommendations?）

---

:::note[實務建議]

<strong>適用於 AI</strong>

- [ ] 以風險為導向設計資安防護，並考量您所使用之 AI 類型的失效模式，例如 OWASP《[LLM 十大資安風險](https://owasp.org/www-project-top-10-for-large-language-model-applications/)》或 [ATLAS 矩陣](https://atlas.mitre.org/matrices/ATLAS)。
- [ ] 使用一致的風險評級方法來評估每項風險的影響程度與發生可能性，例如 [OWASP 風險評級方法](https://owasp.org/www-community/OWASP_Risk_Rating_Methodology)。
- [ ] 僅使用您所需的 AI 功能，以縮小攻擊面，例如，不要將使用者輸入直接傳送給 LLM。
- [ ] 透過增加多層資安機制，實現縱深防禦，例如，使用隱私加強技術（PET）防止資料洩漏，並加入內容過濾器來淨化 AI 模型的輸出。
- [ ] 切勿使用需要不同層級使用者存取權限的私有資料來訓練或微調 AI 模型。
- [ ] 在建置接收與處理文字、圖像或影片的服務時，應採取步驟驗證輸入內容，以偵測該內容是否由 AI 生成，且可能不可靠、具誤導性或含有惡意。
- [ ] 在將 AI 工具部署至您的環境之前，應檢視所有企業層級存取控制措施，確保使用者只能存取其有權檢視的資料。
- [ ] 切勿將任何公務資訊直接輸入公開的 AI 應用程式或 API，除非該資訊已公開發布或已獲准發布。在特定應用程式中，若透過商業授權提供不同的資料處理條款，可能適用例外情形，例如 Microsoft Copilot。
- [ ] 在試用 AI 工具時，請留意資安，切勿假設預設組態已具備資安防護。

:::

:::note[實務建議]

<strong>適用於生成式 AI</strong>

- [ ] 避免在不適當或不必要的情境中使用生成式 AI。請自問：非 AI 解決方案或針對特定用途訓練的傳統機器學習模型，是否同樣能達到效果。
- [ ] 防止生成式 AI 的回應自動導致具破壞性或不可逆的操作，例如寄送電子郵件或修改紀錄。在這類情境中，必須有人類在場審核該操作。
- [ ] 避免在供人類閱讀的 LLM 回應中使用外部資源連結。若回應中包含外部連結，必須對回應進行過濾，以移除惡意 URL。
- [ ] 訓練您的使用者不要信任生成式 AI 的輸出結果，也不要完全依賴生成的回應。
- [ ] 將所有 LLM 生成的程式碼視為本質上有資安疑慮的內容，未經程式碼審查，絕不可直接用於正式環境。
- [ ] 避免在面向公眾的政府網站上部署 LLM 聊天機器人，除非在該特定使用情境下，直接 prompt 注入的風險屬於可接受範圍。
- [ ] 主持虛擬會議時，主辦人應該驗證所有與會者的身分，並於會議開始時明確聲明不允許使用第三方 AI 會議逐字稿工具。

:::

### 治理 {#governance}

為了成功推動 AI 計畫，鑑於合法性、資安、偏見與資料等相關風險，您必須建立健全的治理流程。無論這些流程是整合於現有的治理框架中，或是作為全新框架來實施，皆應著重於：

- 透過納入新知識、方法與技術，以達到持續精進。
- 識別代表不同組織與利益的重要利害關係人並與其合作，包含公民社會組織（CSO）與相關領域專家。這將有助於在任何 AI 專案或倡議的整個生命週期中，建立均衡的觀點。
- 規劃 AI 倡議的長期永續性，並將可擴展性、長期支援、維護、利害關係人的持續參與以及未來發展納入考量。

您應透過建立 AI 治理委員會，或在現有治理委員會中納入 AI 專家代表來管理 AI 治理。視您的運作情境而定，您亦可將倫理委員會納為治理框架的一部分。各自具有不同的角色與職責。

#### AI 治理委員會，或於現有委員會中設置 AI 代表 {#ai-governance-board-or-ai-representation}

AI 治理委員會的角色，或在委員會中設有代表席位的目的，在於提供監督、可課責性及策略指導，協助組織或團隊在 AI 的導入與使用上做出明智的決策。其涵蓋範圍包括風險管理、合規、保證、資源配置、利害關係人參與，以及與業務目標和倫理原則的一致性。

AI 治理委員會能協助您確保專案按計畫推進，並妥善管理策略、法律、倫理及營運層面的風險。

#### 倫理委員會 {#ethics-committee}

倫理委員會的主要職責，是評估組織或計畫中各項行動、專案及 AI 相關決策的倫理影響。該委員會從倫理角度評估 AI，聚焦於公平性、透明度及隱私等價值，其職能比 AI 治理委員會更為專門。

倫理委員會的成員通常包括法律專家、與您所提供服務相關之其他組織的代表、社區成員及利害關係人，這些成員皆能針對健康或安全等倫理議題提供專業觀點。

在設立倫理委員會之前，您應該考量組織或計畫的倫理、策略及營運情境。例如，該部門的規模可能過小，或計畫的風險層級過低，不一定需要設立此類委員會。設置 AI 治理委員會，或在計畫委員會中納入 AI 專家代表來協助管理倫理考量，可能就已足夠。AI 治理委員會應該能夠引導您判斷是否需要設立倫理委員會。如需更多資訊，請參閱「[倫理](#ethics)」章節。

#### 建立 AI 系統清冊 {#creating-an-ai-systems-inventory}

為全面掌握組織或計畫內所有已部署的 AI 系統，各組織應該建立 AI 與機器學習（ML）系統清冊。此舉是對《[演算法透明度記錄標準](https://www.gov.uk/government/collections/algorithmic-transparency-recording-standard-hub)》（ATRS）的補充，所有政府部門及部分非部會公共機構皆必須使用 ATRS，以確保其決策流程中所使用的演算法工具對公眾保持透明。

一份持續更新的清冊將有助於您的團隊、組織及利害關係人了解 AI 使用的範圍與規模。清冊透過提供更完善的監督及風險意識來達成此目的，這些風險包括資料品質、模型準確度、偏見、資安弱點及法規合規等。清冊對於稽核目的亦有所助益。

清冊應定期更新以下內容：

- 每套系統的目的、用途及相關風險說明。
- 資料元素、所有權、開發情況與關鍵日期等詳細資訊。
- 用於維護準確且詳細清冊的使用規範、架構與工具。

您應考慮與 [AI 實務社群](https://www.gov.uk/service-manual/communities/artificial-intelligence-community)分享您的清冊。這將使社群能支援您的工作，並協助您與政府內部開發過類似專案的團隊建立連結，以便分享專業知識與最佳實務，進而可能重複利用現有的解決方案。

#### 團隊治理架構 {#governance-structures-for-teams}

針對所有使用 AI 系統的計畫或服務，團隊應：

- 明定 AI 模型未來的長期維護與管理方式。
- 制定全面的知識移轉計畫，並為新進與現有員工提供教育訓練，以確保模型的永續管理。
- 確立明確的角色與職責以確保團隊內的可課責性，包含明定誰有權限變更與修改 AI 模型的程式碼。
- 透過納入廣泛的領域專業知識、技能與親身經歷，以確保專案團隊的多元性。
- 建立逐級呈報的管道，並針對特定 AI 相關議題指定主要聯絡窗口。
- 採行風險優先排序計畫，在交付與交付後的整個週期中訂定具體的專案控管措施，例如您將如何評估資料集是否存在偏見。
- 建立資料回報機制，記錄資料流在交付與交付後的整個週期中如何受到管理與維護。
- 明訂計畫或專案團隊將如何與其計畫委員會，以及倫理委員會（若已設立）協作並向其回報。

#### 風險管理 {#managing-risk}

風險管理是治理的一環，能協助您策略性地規劃與管理 AI 專案，以達成目標並靈活應對各種挑戰。

風險評估對於確保 AI 專案僅在潛在效益大於風險時才予以推動至關重要。您應該以客觀評估專案潛在風險與效益為基礎，設定此門檻標準，界定可接受的風險程度，並確保在專案生命週期的早期階段即識別並處理所有可能的風險。相關法律、法規及倫理考量應該納入評估之中。若您將 AI 計畫作為專案組合的一部分進行管理，《[The Orange Book](https://assets.publishing.service.gov.uk/media/6453b363c33b460012f5e6bf/Portfolio_Risk_Management_Guidance_Orange_Book_Annex.pdf)》的附件《專案組合風險管理指引》（Portfolio Risk Management Guidance）提供了完整的風險概覽。

作為專案設計的一部分，您應進行風險評估，以了解風險及其對個人或群體造成傷害的可能性，以及 AI 服務遭到誤用或濫用的可能性。影響應依據 AI 系統的複雜度、用於訓練系統的資料品質，以及人為錯誤或惡意意圖的可能性來計算。

進行評估時，您應考量 AI 相關的多項風險，包括資安、偏見管理、法律與營運風險。同時也應考量 AI 服務的自主程度可能會增加營運風險。例如，在自駕車的案例中，國際自動機工程師學會（SAE）的《[駕駛自動化等級](https://www.sae.org/blog/sae-j3016-update)》將自主性分為 0（無自主性）至 5（在所有條件下對所有功能完全自動化）的等級，此等級與風險水準相關。

除了風險評估之外，您還需要建立一套健全的風險管理框架，該框架應明確規範角色與職責，並包含清楚的逐級呈報管道，以協助降低風險。

##### 風險緩解 {#mitigating-risks}

您可以透過建立或制定計畫層級與技術層級的防護機制（最佳實務）來降低部分與 AI 服務效能相關的風險。這些防護機制將引導 AI 服務或應用程式的設計、實作與營運，是交付優質服務不可或缺的要素。

針對在社會照護或醫療照護等領域自主做出決策的自主式 AI 服務，可透過納入人類介入來降低 AI 服務自主性所帶來的影響。這些決策需在受控環境中進行，以避免將偏見重新引入 AI 服務中。

無論您的 AI 服務屬於自主運作，或包含人類介入的要素，都應該在專案生命週期的所有階段，包括設計、開發與營運進行評估。您的風險與緩解策略也應該涵蓋團隊如何執行持續性的效能監控，以防止生成帶有偏見或不準確的輸出結果。

此外還有資安與資料保護方面的風險，相關內容將在「[資安](#security-risks)」與「[資料保護與隱私](#data-protection-and-privacy)」章節中詳細說明。

#### AI 品質保證 {#ai-quality-assurance}

AI 品質保證確保 AI 服務符合服務水準要求，並提供該服務適合其用途的證據。它協助您檢查是否已採用穩健的技術來建置、測試、衡量及評估 AI 系統，同時也協助組織向外溝通其系統可信賴，且符合相關法規原則。品質保證應該貫穿 AI 服務的整個生命週期，包括開發階段的測試與驗證，以及 AI 服務上線使用後的監控。

為滿足品質保證的要求，AI 系統必須具備可信賴性、可課責性、透明度及穩健性。它們必須確保安全性、尊重隱私、緩解偏見、確保公平性，並具資安防護與韌性。鑑於 AI 系統的複雜性，您可能需要運用一套涵蓋不同產品、服務與標準的工具組合，以確保其有效性。例如，英國科技創新部（DSIT）的《[AI 保證入門指南](https://assets.publishing.service.gov.uk/media/65ccf508c96cf3000c6a37a1/Introduction_to_AI_Assurance.pdf)》即識別了 AI 保證程序的關鍵要素，包括風險評估、影響評估、偏見稽核、合規稽核、符合性評鑑及形式驗證。

##### 驗證 AI {#validation-of-ai}

能夠確認 AI 服務的品質，對於確保系統安全及服務具有可靠的準確度至關重要。

您必須確保 AI 系統的任何更新都具備量化測試與驗證程序，作為變更控制程序的一環。驗證是 AI 系統測試的一部分，其定義為「透過提供客觀證據，確認特定預期用途或應用之需求已獲滿足」（來源：[ISO 9000:2015](https://www.iso.org/standard/45481.html)）。

部署不準確、不可靠或對訓練資料以外的資料泛化能力不佳的 AI 系統，將生成並加劇負面的 AI 風險，同時降低可信賴度。您應該考量 AI 系統的複雜性，並識別確保其有效運作所需的不同產品、服務及標準。為此，您必須確保這些產品與服務符合標準制定組織（SDO）所定義的必要標準，例如[國際標準化組織（ISO）](https://www.iso.org/home.html)。

##### 營運監控 {#operational-monitoring}

當您的 AI 系統發布上線並進入營運階段後，您應該建立持續的效能監控機制。這將確保您的系統按預期運作，且您應該能夠提供相關證據。此機制也有助於您識別與管理模型的任何變更。

模型的任何更新都需要經過受控的發布程序。這將協助您降低任何程序變更所帶來的影響，並清楚記錄所做的變更以供日後參考。您應該確保發布版本可被撤回，並在必要時將系統還原至先前版本。

隨著系統與環境持續演進，當前的程序可能與 AI 系統訓練時期的狀態產生顯著偏離。這種現象稱為模型漂移（model drift），可能需要對 AI 系統中的模型進行重新訓練或導入新模型。密切監控至關重要，以便您能盡早發現此情況，減少對 AI 系統可能造成的干擾。

:::note[實務建議]

- [ ] 與您組織的保證團隊聯繫，並參閱《[AI 保證技術組合](https://www.gov.uk/guidance/cdei-portfolio-of-ai-assurance-techniques)》。
- [ ] 設立 AI 治理委員會，或將 AI 專家納入既有的治理委員會。
- [ ] 考慮設立一個倫理委員會，成員包括內部利害關係人、跨政府利害關係人、相關領域專家，以及公民社會組織等外部利害關係人。
- [ ] 建立 AI/ML 系統清冊，以提供您所屬機關內所有已部署 AI 系統的全面檢視。
- [ ] 確保您的計畫或專案團隊建立明確的治理架構。
- [ ] 在整個開發與專案生命週期中持續評估您的 AI 產品，識別風險並實施健全的緩解策略。
- [ ] 運用品質保證技術，確保您的 AI 產品可信賴、可課責、透明、穩健、具資安防護且具韌性，並能尊重隱私、緩解偏見、確保公平性。
- [ ] 充分運用現有的訓練資源，包括公務員學習平台上關於「[AI 商業價值](https://learn.civilservice.gov.uk/courses/oPEgywmEQumlVAmXlgnRqw)」與「[理解 AI 倫理](https://learn.civilservice.gov.uk/courses/f7Sf3JPkTQiwYgr2qatDEw)」的課程。

:::

## 附錄：公部門 AI 應用案例 {#appendix-example-ai-use-cases-in-the-pub}

<p style={{fontSize: '1.15em'}}>本節收錄了由實際在政府部門及公部門組織導入 AI 解決方案的團隊所提供的案例研究。這些都是 AI 導入的真實案例，呈現了所部署的技術、對其能力與不足之處的反思，以及各專案所遭遇挑戰與風險的討論。</p>

<p style={{fontSize: '1.15em'}}>請注意，這些案例研究是於 2024 年春季提出，且僅討論各團隊認為最具相關性且最值得關注的 AI 專案面向。這些案例並非鉅細靡遺的完整紀錄，也不應該被視為正式建議。您可以在本實務指南的「[建置 AI 解決方案](#building-ai-solutions)」章節中找到相關指引。</p>

<p style={{fontSize: '1.15em'}}>我們鼓勵您將您的 AI 專案分享至 [AI 實務社群](https://www.gov.uk/service-manual/communities/artificial-intelligence-community)，以納入本附錄未來更新的考量範圍。這也有助於社群將您與其他部門中開發過類似專案的團隊串連起來，讓您得以交流專業知識與最佳實務。</p>

### GOV.UK Chat：生成式 AI 實驗 {#gov-uk-chat-experimenting-with-generativ}

GOV.UK Chat 是一項試辦工具，利用相關網站內容來產生回應，旨在簡化使用者在 GOV.UK 超過 700,000 個頁面中的瀏覽流程，協助使用者找到所需資訊。該專案凸顯了審慎且分階段開發方法的重要性。從此原型中獲得的經驗，促使英國政府數位服務局（GDS）將重心放在提升系統準確度上，目標是在達到準確度門檻的前提下，推出有限範圍的公開試辦。

<h4 id="our-tool-and-the-problem-it-solves" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>我們的工具及其解決的問題</h4>

GOV.UK Chat 採用檢索增強生成（RAG）方法，讓使用者能以自然語言查詢的方式與 GOV.UK 內容互動。我們偏好採用 RAG 方法而非微調 LLM，因為 GOV.UK 的內容會定期更新，包括修改既有內容與發布新頁面。GOV.UK Chat 的初始版本旨在測試如何改善使用者與網站的互動體驗。我們選擇「商業」作為焦點領域，因為這對使用者而言較為複雜，涉及許多不同部門的政策與內容。

<h4 id="project-development" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>專案開發</h4>

本專案透過一系列分階段實驗進行管理，每個階段歷時約兩週，聚焦於迭代開發與評估。此方法有助於進行受控實驗並快速收集資料，以利系統精進。

<h4 id="measuring-success" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>衡量成效</h4>

GOV.UK Chat 的成效採用多面向方法進行評估，以確保其回應的可靠性與準確度。來自 GOV.UK 及跨政府部門的內容設計師對系統產生的答案進行評估，包括探索 GOV.UK Chat 如何處理使用者查詢、理解問題背後的意圖，以及檢索相關 GOV.UK 頁面以生成回應。

接著由專家評估所提問題的適當性、系統對問題的詮釋，以及所提供答案的事實準確度與完整性。

<h4 id="value-delivered" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>交付的價值</h4>

GOV.UK Chat 在受控環境中由數百位使用者透過特定的專屬登入連結（magic link）存取測試。回饋顯示使用者偏好 GOV.UK Chat 而非傳統的搜尋與導覽方式，凸顯了直接問答系統的便利性，尤其對於有較複雜問題的使用者而言更是如此。

然而，這項實驗也引發了對所提供資訊可靠性的擔憂，因為系統偶爾會產生「幻覺」回應。

使用後會向使用者發送滿意度調查。值得注意的是，近 70% 的使用者認為聊天機器人的回應有用，約 65% 對其使用體驗感到滿意。這項實驗的主要價值在於我們從以下過程中學到的經驗：觀察使用者互動、了解所提出的查詢類型與常見的失效模式，以及評估將此類系統更廣泛整合至 GOV.UK 的可行性。

<h4 id="technologies" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>技術</h4>

GOV.UK Chat 的開發以一系列現代雲端與 AI 技術為基礎，主要託管於 Google Cloud。這項選擇並非唯一方案，類似的架構同樣可以在其他功能對等的雲端服務上有效實作。

系統於答案生成部分直接呼叫 OpenAI 的應用程式介面（API）來驅動，運用其先進的生成式 LLM 進行動態答案生成。此外，我們使用了 [Qdrant 向量儲存庫](https://qdrant.tech/)，以促進高效的資料檢索與管理，並支援 RAG 方法的運作。

<h4 id="challenges-and-solutions" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>挑戰與解決方案</h4>

必須認知到生成式 AI 領域的技術正在快速演進。當 GOV.UK Chat 系統最初構思與開發時（2023 年 7 月），可用的相關技術選項相對有限。

在第一次實驗中，我們採用了過於簡化的檢索方式，直接回傳整頁內容。這種做法偶爾會導致錯誤，因為針對較專門主題的搜尋可能會回傳大量篇幅很長的頁面，超出 LLM 的 token 上限而產生錯誤。

為此，我們開始探索改進策略，具體包括更細緻的分塊（chunking）處理、替代的嵌入模型、向量化策略、重新排序，以及在 prompt 中改善少樣本（few-shot）範例。答案準確度為 80%，實驗結果顯示在產品部署供網站使用者使用之前，仍需提升準確度。

若要將 GOV.UK Chat 擴充為完整的正式上線試辦，一大挑戰將是品質保證。我們在第一階段所使用的技術高度仰賴人工作業，難以規模化。我們認為解決方案是建置一個經過品質評估的問題知識庫，藉此開發出半自動化的品質保證機制。

<h4 id="example-ethical-legal-and-security-consi" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>倫理、法律與資安考量範例</h4>

我們實施了防護措施以保護使用者隱私並防止上傳個人資料。我們遵循英國資料保護法規並進行了完整的資料保護影響評估，從 LLM 可存取的 GOV.UK 頁面中移除所有個人資料。此外，我們與來自 CDDO、Number 10DS 及 i.AI 的資安專家合作，透過「紅隊演練」（red teaming）來識別並緩解系統弱點，強化我們對負責任且具資安防護的技術部署之承諾。更多詳情請參閱 [GOV.UK Chat 部落格](https://insidegovuk.blog.gov.uk/2024/01/18/the-findings-of-our-first-generative-ai-experiment-gov-uk-chat/)。

### GOV.UK Chat：為 AI 產品進行使用者研究 {#gov-uk-chat-doing-user-research-for-ai-p}

本案例研究聚焦於我們在英國政府數位服務局（GDS）所進行的使用者研究，目的是協助開發 [GOV.UK Chat](#gov-uk-chat-experimenting-with-generativ) 工具的團隊了解使用者的反應，並與專家一同評估該系統。作為一個實驗性質的團隊，我們也希望了解哪些工具與方法適合用於開發 GOV.UK Chat。

起初，我們透過問卷調查來測試工具的準確度，將典型的使用者問題與回答呈現給領域專家（SME）進行評估。我們也搭配一輪線上測試，邀請內容設計社群的內部使用者提供對聊天機器人初始介面設計的回饋，以輔助這項評估。這種做法讓我們得以在向企業使用者展示系統之前，安全地進行開發。資料透過問卷收集，由領域專家評估一系列問答，但不告知哪些回答來自 GOV.UK Chat 背後的 LLM，哪些則出自人工撰寫。準確度評分透過李克特量表（Likert scales）搭配質性評論一併收集。

我們需要確認領域專家之間對其所給予的評分是否具有一致性，因為這能反映資料的可靠程度。我們計算了一致性程度，結果顯示一致性很高，代表領域專家的評分具有穩定性。接著，我們得以比較 LLM 與人工撰寫的參考答案所獲得的評分，確認兩者是否存在顯著差異。結果顯示並無顯著差異，LLM 的準確度評分與人工撰寫的參考答案不相上下。

後續的一輪線上測試針對即時查詢提供了更多關於準確度的洞察，同時也幫助我們檢視工具的對話記憶功能。在遠端測試期間，來自內容設計社群的內部使用者透過 GOV.UK Chat 搜尋資訊，以協助一位虛構的使用者規劃創業事宜。互動結束後，參與者填寫了一份關於使用體驗的簡短問卷。我們分析了測試工作階段的錄影，並將這些資料與問卷回覆進行三角驗證。

<h4 id="project-development-2" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>專案開發</h4>

我們與已經在經營事業的使用者，以及即將創業的使用者合作進行研究。測試分為兩個階段進行。首先，我們進行了一項質性研究，結合訪談與 GOV.UK Chat 原型的易用性測試。這讓我們得以探索使用者對 AI 工具的態度與經驗，蒐集對我們工具的回饋，並進一步評估準確度。

在第二階段的測試中，我們透過 GOV.UK 上的研究橫幅邀請了 1,000 名使用者測試 GOV.UK Chat。使用者與工具互動，針對回答的實用性提供訊息層級的回饋，並完成一份關於使用體驗的簡短問卷。在兩輪與企業使用者進行的測試中，我們透過蒐集領域專家（SME）對 LLM 回答的評分，持續評估準確度。

擴大規模的測試是重要的一步。擁有大量資料集進行分析，為我們評估準確度的方式增添了份量與信心。這也提供了機會來檢視使用者通常可能會提出的問題類型，以及更重要的是，這些問題的措辭方式。這有助於我們了解使用者在表述問題時需要多大程度的輔助。最後，擴大規模的測試讓我們能夠將對準確度的理解與使用者對工具使用體驗的回饋結合起來。

<h4 id="value-delivered-2" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>交付的價值</h4>

整體而言，69% 的使用者認為該工具有用或非常有用。我們也達到了 80% 的準確度門檻。

<h4 id="challenges-and-solutions-2" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>挑戰與解決方案</h4>

我們的研究方法源於在向使用者展示 LLM 之前，安全且負責任地進行測試的理念。然而，這是一種勞力密集的方法。每次調查都需要我們在探索使用者體驗的同時量化準確度，有時還會揭示關於工具價值主張的更廣泛洞察。

擴大規模的測試在結合不同資料來源方面特別有用，例如問卷評分、問題類型、參與者對生成回答是否有用的回饋、回答的準確度（由領域專家評估），以及回應時間。為了避免使用者因問卷過長而放棄填寫，我們刻意縮短問卷長度，只提出少量問題。

在未來正式上線環境的大規模測試中，我們計畫透過即時攔訪來補充這些資料，與正在使用 GOV.UK 和 GOV.UK Chat 來滿足新出現的資訊需求的企業使用者進行交流。這將有助於我們更深入地了解他們使用該工具的體驗及對該工具的態度。

### CCS 採購協議推薦系統 {#ccs-commercial-agreement-recommendation}

英國皇家商業服務局（CCS）利用支出資料與客戶市場區隔資料，建立了一套採購協議推薦系統。我們的目標是透過考量客戶過往的採購活動，以及同一市場領域其他同業機構的活動，為客戶推薦相關協議。此系統的靈感來自 Netflix 等公司所使用的技術，根據使用者的歷史資料提供智慧化且個人化的推薦。

<h4 id="our-tool-and-the-problem-it-solves-2" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>我們的工具及其解決的問題</h4>

當客戶使用我們數百個協議標項之一來採購產品與服務時，供應商會提供該筆交易的相關資料。隨著時間推移，我們將這些提交的資料彙整為客戶與產品互動的歷史資料集。

以此類資料訓練的機器學習（ML）推薦系統，能夠提供相關且詳細的推薦、無需客戶或工作人員輸入即可運作、跟上不斷演變的行為模式，並納入其他有用的資訊。

此推薦系統著重於協助客戶探索新協議，以每位客戶尚未接觸過的協議形式產生推薦，讓客戶得以了解他們原本可能不知道或無法自行找到的相關協議。

<h4 id="project-development-3" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>專案開發</h4>

在尚未有可供推薦服務使用的線上數位平台之前，我們採用此組態，讓一個小型團隊得以利用歷史資料快速開發試辦方案，並透過電子郵件行銷或在與客戶對談時將推薦內容提供給客戶。當此平台就緒後，新的挑戰隨之出現，包括如何確保推薦服務的持續性，以及如何透過在數位服務中衡量使用者與推薦內容的互動，建立更豐富的回饋迴圈。

<h4 id="measuring-success-2" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>衡量成效</h4>

一部分客戶收到了相關推薦，另一組人數相當的對照組則未收到推薦。根據這些推薦採取行動的結果，相較於對照組，這些客戶所使用的不重複協議平均數量有所增加。這是因為我們讓客戶認識了超出其目前使用範圍的新協議。

<h4 id="value-delivered-3" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>交付的價值</h4>

我們現在有潛力為更多客戶提供採購協議推薦。過去這項服務僅限於擁有專屬客戶經理（具備專業客戶知識）的客戶才能獲得。最終目標是將此系統整合至線上數位平台，讓客戶能在方便的時間自行取得推薦。

<h4 id="technologies-2" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>技術</h4>

我們用來建置此工具的演算法以 [TensorFlow Recommenders](https://www.tensorflow.org/recommenders) 為基礎，採用「雙塔」神經網路（NN）架構。這是現代推薦系統中廣受歡迎的架構。在訓練流程中，每個神經網路會學習交易情境與候選產品的嵌入向量（embeddings），使這些嵌入向量的組合能與訓練資料中所觀察到的該情境與候選項目之間的關聯性相對應。如此一來，便能對任意數量的潛在候選項目進行嵌入運算，再根據與特定情境的數學距離進行排序，從而產生推薦結果。

<h4 id="challenges-and-solutions-3" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>挑戰與解決方案</h4>

客戶與產品互動的離線歷史資料可用於重建客戶隨時間推移的購買行為，並將其與系統產生的推薦結果進行比較。然而，這些簡單的離線「命中」指標在探索情境中可能存在缺陷。

在我們的互動資料集中，客戶通常使用相同的產品，僅有些許變化。因此，在探索面向上，未能「命中」客戶下一次實際互動的產品，不一定代表表現不佳，因為我們的目標正是預測客戶尚未接觸過的產品。這在僅使用離線資料評估以探索為基礎的推薦系統效能時，會帶來相當的挑戰。

<h4 id="example-ethical-legal-and-security-consi-2" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>倫理、法律與資安考量範例</h4>

由於我們的客戶組織為法律實體而非個人，因此在產生推薦時不會使用個人資料。此外，我們以客觀的過往行為作為依據來產生推薦，僅供客戶組織參考。

### FCDO Services 的數位機敏性審查 {#digital-sensitivity-review-at-fcdo-servi}

英國外交部旗下機構（FCDO Services）開發了一套 AI 驅動的數位機敏性審查工具組。此工具組使各部門能夠以一致且符合資安要求的方式選取、審查及移轉數位紀錄，以永久保存於英國國家檔案館（The National Archives, TNA），符合《[公共紀錄法](https://www.nationalarchives.gov.uk/information-management/legislation/public-records-act/)》（Public Records Act）的要求。

<h4 id="our-toolset-and-the-problem-it-solves" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>我們的工具組及其解決的問題</h4>

數位機敏性審查工具組運用 AI 大幅提升數位紀錄審查與移轉的效率、成效，並降低風險。數位紀錄存在若干風險，因為紀錄中隱藏的資料往往包含機敏內容。例如，將裁切後的圖像插入文件中是常見做法，但使用者可能未意識到原始未裁切的圖像仍然存在且容易被還原。

由於受過訓練的機敏性審查人員供給有限，我們的工具組協助各部門偵測此類問題，並更妥善地應對日益增長的數位紀錄數量與複雜度。縮減數位資料量的技術，例如短期性紀錄識別、重複紀錄識別及分群，對此程序至關重要。因此，我們針對數位紀錄移轉所涉及的每個階段設計了專屬解決方案。

<h4 id="project-development-4" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>專案開發</h4>

為了開發此專案，我們依據 [ISO 44001](https://www.iso.org/standard/72798.html) 成立了 Team Cicero 作為協作工作機制。這使我們得以與業界及雪菲爾大學、格拉斯哥大學及拉夫堡大學的專業合作夥伴攜手合作，這些大學在終身機器學習技術等主題上進行前瞻研究。

我們根據非結構化資料（通常稱為「數位堆積」）的數量與複雜度來定義目標成果，並確立了一系列挑戰。從一開始就將技術與使用者整合至單一系統納入考量，同時也考慮了商業授權機制。我們決定盡可能採用現成軟體，並確保系統採模組化設計，使其易於升級。

<h4 id="measuring-success-3" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>衡量成效</h4>

我們的兩項關鍵指標為：在不變更紀錄選取政策的前提下，針對特定數量與複雜度達成目標風險胃納所需的機敏性審查人員數量，以及機敏內容遭公開的風險。

若沒有這項技術，我們將需要額外增加超過 100 名營運團隊成員（包括機敏性審查人員），才能滿足單一政府部門的數位審查與移轉需求。此外，為了應對需要審查的大量數位紀錄，我們需要一套運作速度至少比同等紙本審查系統快一個數量級的系統。

<h4 id="value-delivered-4" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>交付的價值</h4>

我們已能以僅 10% 的機敏性審查工作量處理紀錄，並將機敏內容遭公開的風險降低至遠低於未使用此技術時所能達到的水準。

<h4 id="challenges-and-solutions-4" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>挑戰與解決方案</h4>

機器學習技術需要大量範例來訓練模型，但迄今實際經過遮蔽處理的素材數量有限。在選定進行審查的紀錄中，通常不到 1% 的文件需要進行任何遮蔽處理。這對機器學習的應用構成了統計上的限制，因為盡可能取得最大量的機敏素材是發揮系統最大潛力的關鍵。

不同技術更適用於不同的《[資訊自由法](https://www.legislation.gov.uk/ukpga/2000/36/contents)》（Freedom of Information Act）豁免類別，這一事實進一步加劇了上述問題。例如，涉及國際關係的機敏性與涉及個人資訊的機敏性在本質上截然不同。不同部門採用不同政策，也降低了具統計顯著性之數量的可取得性。政策範例包括重複內容、短期性內容及機敏內容的定義。

<h4 id="example-ethical-legal-and-security-consi-3" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>倫理、法律與資安考量範例</h4>

我們的系統符合不同部門所要求的資安考量，且我們已考慮了若干法律與倫理議題。例如，這些技術目前僅用於輔助人類決策，而我們的審查人員均經過完整教育訓練，了解其工作中涉及的倫理與法律層面。該技術增強了審查人員處理更大量素材的能力，使其得以處理在缺乏技術支援下原本無法應對的工作量，但並未免除或取代審查人員的責任。

我們也發現了一項潛在挑戰：各部門能否在移轉後保留機敏內容，並提供具統計意義的資料量供機器學習使用，而各方對這麼做是否合法看法不一。我們認為，若要讓機器學習在機敏性審查中充分發揮其潛力，這一議題需要進一步討論。

### NHS 使用者研究搜尋工具 {#nhs-user-research-finder}

本專案專注於開發一項工具，協助同仁尋找組織內其他團隊已完成的使用者研究。

<h4 id="our-tool-and-the-problem-it-solves-3" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>我們的工具及其解決的問題</h4>

我們的工具讓使用者能夠上傳及搜尋使用者研究。使用者可將使用者研究上傳至我們的資料庫，系統隨後透過應用程式介面（API）使用商用 LLM 進行摘要。使用者可在確認送出前，檢閱並編輯 AI 產生的摘要。經以使用者為中心的設計營運團隊審核後，研究摘要即發布於工具上。使用者可透過自然語言查詢此資料庫，查詢內容由同一個 API 進行解讀。

本工具允許使用者輸入文字搜尋查詢，例如：

- 「我們對 111 線上服務有何了解？」
- 「我們對病歷存取有何了解？」
- 「家庭醫師診所對病患端應用程式有何需求？」

系統接著會向使用者呈現研究摘要，以及發布團隊的相關聯絡人。

<h4 id="project-development-5" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>專案開發</h4>

我們與一家專精於 AI 的商業夥伴合作，歷時 13 週開發出此工具。該工具目前正處於封閉測試（private beta）階段。我們採用典型的敏捷開發方法，並於整個流程中持續進行使用者研究與測試。

<h4 id="measuring-success-4" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>衡量成效</h4>

我們透過一系列關鍵績效指標（KPI）來衡量該工具的成效，包含使用量、上傳量、搜尋次數、搜尋查詢內容、滿意度與完成率。我們亦進行使用者研究，以評估其易用性以及回應原始使用者需求的有效性。

<h4 id="value-delivered-5" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>交付的價值</h4>

我們的工具使使用者研究成果更易於搜尋與檢視。若我們能在資訊治理規範的範圍內，進一步精進該工具的摘要功能，將能為使用者研究員節省大量時間，並將相關研究被忽略或重複工作的風險降至最低。

<h4 id="challenges-and-solutions-5" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>挑戰與解決方案</h4>

該工具利用 API 透過 LLM 來摘要資訊。其限制與不足之處包括：AI 目前無法總是正確識別特定研究產出中的所有章節，因此需要使用者自行補充遺漏的部分。

另一個意料之外的挑戰是 AI 摘要報告的方式。當要求工具連續多次處理同一份報告時，往往會產生不同的結果。搜尋功能亦然。此外，當搜尋查詢內容很長、很具體或很複雜時，LLM 可能只會回傳關聯性模糊的結果（而非不回傳任何結果）。

舉例來說，以下查詢：「是否有人研究過年輕人（大約 11 至 16 或 18 歲）對於就醫的感受、對醫療體系運作方式的理解（例如如何看家庭醫師或預約掛號）、父母在管理其醫療事務中的參與程度，以及何時會將管理責任『交棒』給年輕人？」回傳的結果卻是關於 111 線上服務針對 5 歲以下兒童家長的探索研究，以及關於成人代理就醫者（adult proxy patients）使用者需求的一般性研究。

我們在工具運作上本質上依賴第三方 API。在早期原型開發階段，我們曾嘗試在內部執行自建的 LLM，但在有限的開發時間內，產出結果的品質不夠理想。此方向未來可進一步探索。

<h4 id="example-ethical-legal-and-security-consi-4" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>倫理、法律與資安考量範例</h4>

開發一套彙整與查詢使用者研究的工具，並採用商用 LLM 提供摘要與搜尋功能，需要審慎考量倫理與資安議題。從倫理角度而言，我們考量了 AI 生成摘要可能產生的準確度與偏見問題，這些問題可能影響使用者研究的完整性。

隱私與法律方面的疑慮同樣重大，因為使用者研究往往包含機敏資訊。確保 LLM 不會危及參與者資料的機密性或違反資料保護法規是最重要的優先事項。使用商用 LLM 涉及檢核所部署系統的資安，以及處理著作權與智慧財產權等問題。尤其是本專案在關鍵功能上依賴第三方 API，這帶來了與資料的資安、服務持續性及資料處理控制權相關的依賴性與風險。因此，必須進行嚴謹的供應商評估與履約管理，以保障組織與使用者的權益。

此外，AI 生成輸出的變異性以及處理複雜查詢時所面臨的挑戰，更凸顯了持續監控、整合使用者回饋與迭代改進的必要性，以有效因應倫理、隱私及法律方面的疑慮。

### NHS.UK 評論：自動化評論審核工具 {#nhs-uk-reviews-an-automated-reviews-mode}

身為 NHS.UK 網站的經營者，我們需要審核數十萬筆英國國民保健署（NHS）服務評論，確保這些評論符合我們在個人資訊、辱罵言論、歧視言論及其他政策方面的準則。來自 NHS England 的資料科學家運用自然語言處理（NLP）技術，建置客製化模型來實作我們的政策，將評論審核程序自動化。

<h4 id="our-tool-and-the-problem-it-solves-4" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>我們的工具及其解決的問題</h4>

我們開發了一套 AI 工具，能自動辨識包含以下內容的評論：自殺及自我傷害意念的內容；應該以正式申訴而非評論方式處理的嚴重問題；不雅用語；電子郵件地址；人物描述；姓名；全大寫文字；URL；以及未描述實際經驗的文字。我們的 AI 解決方案具備可擴展性與可追蹤性，速度快且運作成本低，並因評論審核更加迅速且一致，進而提升了使用者體驗。

<h4 id="project-development-6" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>專案開發</h4>

為執行本專案，我們部署了一支跨領域團隊。初期，我們在 Flask 應用程式上開發該工具，採用命名實體辨識（Named Entity Recognition）、詞性標記、查表及簡單的正規表示式規則。這個階段有助於建立穩健的架構，並與該工具即將部署的 NHS.UK 平台進行整合。隨後，我們開發了更複雜的機器學習（ML）模型，這些模型需要高品質的訓練資料，以及充分的時間來進行訓練、測試與評估。

<h4 id="measuring-success-5" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>衡量成效</h4>

我們透過以下面向衡量 AI 解決方案的成效：解決方案成本的降低、審核時間的縮短，以及不可發布評論比例的減少。我們的 ML 模型也透過以下方式進行測試：

- 混淆矩陣（confusion matrices）：用於描述模型在測試資料集上的結果。我們使用了平衡的測試資料集，以及能反映真實世界資料量的資料集，以呈現實際運作中的效能表現
- 人工複查（clerical review）：針對偽陽性與偽陰性結果進行更深入的審查。這使我們得以理解模型表現不佳的邊界案例，並找出微調的機會
- 非功能性測試：指標包含延遲、吞吐量及運算資源的啟動時間。這些測試讓我們了解在各種可能情境與極端情境下，服務是否會出現效能下降的情況，同時也讓我們能向產品負責人保證該解決方案適合投入使用

<h4 id="value-delivered-6" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>交付的價值</h4>

AI 技術的使用消除了對第三方內容審核服務的需求，不僅降低了成本、提高了準確度，還透過自動化實現了審核作業的可擴展性。此外，從評論提交到發布的時間也因此縮短，改善了病患回饋。AI 系統提供的即時回饋使已發布評論的比例提升、遭拒評論的數量減少，並讓 NHS 團隊未來能根據需求輕鬆新增審核規則，同時據此審查所有留言。

<h4 id="technologies-3" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>技術</h4>

自動審核軟體以 Python 撰寫，託管於我們的虛擬私有雲服務上。其架構由一個 Flask 應用程式組成，負責處理 API 呼叫及傳送至託管機器學習推論模型的酬載。API 呼叫會將內容傳遞給模型，模型則回傳 JSON 酬載，告知 NHS.UK 系統應如何處理該內容。該工具結合使用了正規表示式（regex）與自然語言處理方法，以及 BERT、詞袋模型（bag of words）和 MNET 等預訓練嵌入模型。

<h4 id="challenges-and-solutions-6" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>挑戰與解決方案</h4>

這些技術在 NHS 中的應用尚不普及，我們必須摸索如何為包含 AI 的解決方案完成簽核。解決方案的模組化特性在此發揮了助益，因為我們得以為元件界定風險並逐一簽核，最後再對整體解決方案進行統一簽核。

AI 模型的機率性質需要清楚的說明與嚴謹的測試，以確保我們不會對服務引入額外的風險。此外，其中一個模型面臨訓練資料不足的挑戰，因為它針對的是一個較不常見的評論拒絕原因（弱勢者保護疑慮，safeguarding）。我們透過使用 NLP 工具產生合成資料來擴充資料集，解決了這個問題，這些合成資料隨後經由專業審核人員驗證，以確保其品質與相關性。

<h4 id="example-ethical-legal-and-security-consi-5" style={{scrollMarginTop: 'calc(var(--ifm-navbar-height) + 0.5rem)'}}>倫理、法律與資安考量範例</h4>

我們的產品涉及處理使用者回饋，其中可能包含個人或機敏資訊。這要求我們在整體專案生命週期中，特別關注倫理、法律及資安議題。我們的資料處理符合《2018 年資料保護法》的規定。

我們已制定相關機制，讓使用者在不滿意自動化回應時，可以請求由人工進行審查。這確保了人類操作者能參與程序，並監控自動化評論審查的結果。

我們特別重視倫理方面的考量。例如，我們開發了一套有效的自殺與自我傷害內容偵測器，並進行了臨床安全評估作業，以確保臨床風險被充分闡明並獲得適當的緩解。此外，團隊針對自動審核工具所訓練的 3 個模型進行了偏見分析，這些模型分別用於：弱勢者保護、申訴，以及「非實際經驗」分類。該分析旨在透過檢視被誤分類評論的情緒傾向、文字長度，以及依文字長度標準化後的拼寫錯誤數量，來識別這些模型中是否存在潛在的偏見。

我們的解決方案保證團隊對該解決方案進行了評估，特別聚焦於訓練資料的涵蓋範圍及模型行為，檢視評論者的讀寫能力水準在多大程度上影響了模型的產出結果。我們的技術審查委員會（由具備廣泛專業知識的專家組成）審查了該解決方案，並就提升資安及解決方案架構提出了建議。
