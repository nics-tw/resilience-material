---
description: "OECD AI 事件通用通報框架（OECD AI Papers No. 34）中文譯本，整理 29 個通報項目，協助各國與組織以一致、可互通的方式通報及監測 AI 事件。"
---

import Admonition from '@theme/Admonition';

# OECD AI 事件通用通報框架

> 本文翻譯自：OECD 發布 Towards a common reporting framework for AI incidents（OECD Artificial Intelligence Papers No. 34，2025 年）  
> 原文連結：https://doi.org/10.1787/f326d4ac-en  
> 翻譯日期：2026-09-15
>
> 授權：原文 © OECD 2025，以 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) 授權釋出；本譯文依該授權條款翻譯，非 OECD 官方譯本。  
> 更動：未收錄原文之封面、前言、致謝、法文摘要（Résumé）及目次；表格依網頁版面重新編排。
>
> 譯文與原文如有歧異，以原文為準。
>
> 本文為提供參考與理解脈絡使用，各國制度與實務作法存在差異，實際應用仍需結合本國情況並諮詢專業意見。

## 摘要

本報告提出一套人工智慧（AI）事件通用通報框架，為跨司法管轄區與跨產業的利害關係人提供全球性的基準。此框架使各國得以採用共通的通報方式，同時保有依據其國內政策與法律框架調整回應方式的彈性。透過 29 個項目，此框架旨在協助政策制定者理解不同情境下的 AI 事件、辨識高風險系統、評估當前及新興風險，並衡量 AI 對人類與地球的影響。

## 執行摘要

**AI 雖帶來諸多效益，但風險已逐漸具體化並造成損害**

儘管 AI 帶來巨大效益，卻也伴隨風險。部分風險已具體化，對個人、組織及環境造成損害，如歧視、侵害隱私、資安或安全問題。這些損害在新興術語中統稱為「AI 事件」（AI incidents）。隨著 AI 在經濟與社會各層面快速部署，AI 事件的增加勢所難免。

**各國亟需一套通用通報框架，以確保全球 AI 事件通報的一致性與互通性，避免事後回頭整合所產生的高額成本及效率不彰**

共通且一致的 AI 事件與危害通報框架，能為政策制定者與組織提供必要資訊，使其能從全球已發生的 AI 損害中汲取教訓，進而防止類似事件重演。該框架可在各司法管轄區實施通報機制前，先行統一通報方式。推動通報一致性刻不容緩，因事後回溯整合不僅成本高昂且效率低落。

**界定 AI 事件通報最相關的項目，應以對現行通報體系的共同理解為基礎**

這套 AI 事件通用通報框架係依照四項關鍵資源所制定：OECD AI 系統分類框架、AI 事件資料庫（AI Incidents Database, AIID）、OECD 全球產品召回入口網，以及 AI 事件監測平台（AI Incidents Monitor, AIM）。綜整上述四項資源後，共辨識出 88 個項目，用以評估 AI 事件；若涉及產品召回，則用以評估瑕疵產品。

**通用通報框架的設計兼具簡潔與全面性**

根據上述四項資源，共辨識出 29 個適用於通用通報框架的項目。若該項目在所分析的四個框架中至少出現於其中三個，則稱為重複出現項目（<em>recurrent criteria</em>）。若某個項目提供了重複出現項目未涵蓋的必要細節，則歸類為補充項目（<em>complementary criteria</em>）。

**作為現有政策的補充，此框架透過兼具彈性與互通性的 AI 事件通報，協助政策制定者掌握已具體化的 AI 風險**

本框架透過七個必填項目等設計，為 AI 事件的通報與監測提供彈性架構。其實施不僅能提升 AI 事件通報的互通性，亦可與國內政策及監理措施相輔相成。通報 AI 事件將協助政策制定者辨識不同情境下的高風險系統、了解目前及未來的風險，並評估其對受影響利害關係人的衝擊。該框架也將促進各司法管轄區之間分享有關 AI 事件的知識與資訊，同時不損及隱私、智慧財產權或資安相關法律。

**開放各界向 AIM 提交通報，將有助於測試與評估通用通報框架**

AIM 為蒐集與分析 AI 事件及危害的重要平台，可透過 <em>[oecd.ai/incidents](https://oecd.ai/incidents)</em> 存取。AIM 若開放各界提交通報，將可提供真實世界的環境，以測試與評估通用通報框架，並累積更多 AI 事件資料。AIM 最終將有助於促進安全、具資安防護且可信賴的 AI 開發與使用。

## 1　簡介

隨著 AI 系統日益普及，經報導或通報的事件與危害頻率也隨之增加。這些「AI 事件」和「AI 危害」可能帶來重大風險，因此有必要建立制度化的政府監督機制（OECD, 2023[1]）。

OECD.AI 於 2023 年 1 月成立的非正式 AI 事件專家小組，有兩項主要工作主軸：其一為概念性工作主軸，專注於 AI 事件與危害的分類，以及建立統一的通報框架；其二為應用性工作主軸，將上述概念定義與架構付諸實務，透過 AIM 追蹤現實世界中的事件與危害（OECD, 2023[1]）。

第一個工作主軸針對 AI 事件、危害及相關術語制定定義（OECD, 2023[1]），用以分類 AI 造成的損害，並促進自願性與強制性的通報。這些定義構成了通用通報框架的基礎，目標是建立一套跨國統一的事件通報體系。

<Admonition type="note" title="" icon={null}>

**Box 1.1 AI 事件與 AI 危害的定義**

<strong>AI 事件</strong>是指一個或多個 AI 系統的開發、使用或故障，直接或間接導致下列任一損害的事件、情況或一系列事件：

（a）對個人或群體造成傷害或健康受損；  
（b）關鍵基礎設施之管理與運作中斷；  
（c）違反人權，或違反適用法律中旨在保護基本權利、勞動權利及智慧財產權之義務；  
（d）對財產、社群或環境之損害。  

<strong>AI 危害</strong>是指某一事件、情況或一系列事件，其中一個或多個 AI 系統的開發、使用或故障，有合理可能導致 AI 事件，亦即可能造成下列任一損害：

（a）對個人或群體造成傷害或健康受損；  
（b）關鍵基礎設施之管理與運作中斷；  
（c）違反人權，或違反適用法律中旨在保護基本權利、勞動權利及智慧財產權之義務；  
（d）對財產、社群或環境之損害。  

資料來源：OECD（2024[2]）

</Admonition>

第二個工作主軸旨在增進對 AI 風險的理解，並針對相關的趨勢與發展提供洞察。目前，AIM 根據 Alexa 流量排名選取具公信力的媒體來源，並即時辨識其中與 AI 相關的事件及危害（OECD, 2024[3]）。未來將允許利害關係人透過開放提交程序，提交新的事件通報或補充現有通報。這將有助於在實務中測試與評估通用通報框架，並使資料更能反映真實世界的樣態。

本報告聚焦於 AI 事件與危害的通報，並未提供具體指引，說明 AI 開發人員、使用者、營運者或政策制定者在事件或危害發生後，應如何採取預防或矯正措施。本報告所概述的框架旨在補充而非取代現有的國家級事件通報框架。此框架的目標是在充分尊重各國法律要求並與之相輔相成的前提下，提升各國事件通報制度的一致性。針對特定地區或情境，額外的通報指引仍可能有所助益（例如，政策制定者可能希望向能取得非公開資訊的特定行為者，徵集事件原因、影響、緩和措施或其他要素等資訊，並納入通報內容）。

## 2　制定 AI 事件通用通報框架

若要在全球範圍內追蹤 AI 事件與危害，需要一套跨司法管轄區且一致、具互通性的通報框架。這樣的通報框架應該簡明扼要，同時兼具彈性與全面性。不僅應該允許任何人通報事件，同時也要確保事件通報符合一定的品質標準。此框架旨在供各國政府、國家主管機關及其他利害關係人使用，以促進可互通的 AI 事件通報。此框架使各國得以採用共通的通報方法，同時在回應方式上保有彈性。

本報告所討論的 AI 事件通用通報框架，旨在支援對 AI 事件與危害的國際監測。其目標是為跨司法管轄區的強制性及自願性事件通報奠定基礎（OECD, 2023[1]）。此通用通報框架預計將納入 AI 事件監測平台（AIM），建立一套在實務上通報與監測 AI 事件的系統。這將有助於蒐集證據，為 AI 治理提供依據，並預防未來事件發生。各國若能採用此框架，可望成為全球 AI 事件通報的基礎。

此通用通報框架共包含 29 個項目，其建立方法將於以下各小節說明。

### 方法論

#### <em>現有框架盤點</em>

以下四項既有資源與框架為本通用通報框架的制定提供了參考依據：OECD AI 系統分類框架（OECD, 2022[4]）、Responsible AI Collaborative 的 AI 事件資料庫（AIID, 2024[5]）、OECD 全球產品召回入口網（OECD, 2024[6]），以及 OECD AI 事件監測平台（AIM）（OECD, 2024[3]）。綜整這些資源後，可全面掌握用於描述 AI 系統、AI 事件及一般瑕疵產品特徵的各種相關項目（Box 2.1）。

<Admonition type="note" title="" icon={null}>

**Box 2.1 AI 事件通報相關框架之簡要說明與範圍**

- <strong>OECD AI 系統分類框架</strong>：一套易於使用的框架，能協助政策制定者對不同類型的 AI 應用系統進行分類。它有助於根據 AI 應用對個人、社會及地球的潛在影響，區分不同的 AI 應用。
- <strong>Responsible AI Collaborative 的 AI 事件資料庫</strong>：收錄 AI 系統部署所造成的損害或險些造成損害的事件。AI 事件經人工審查後決定是否納入資料庫，再以不同的分類法進行更詳細的標註。
- <strong>OECD 全球產品召回入口網</strong>：彙整由政府機關通報及發布之強制性與自願性產品召回資訊。
- <strong>OECD AI 事件監測平台</strong>：記錄 AI 事件，協助政策制定者、AI 從業人員及全球所有利害關係人深入了解使 AI 風險具體化的事件與危害。隨著時間推移，加上更廣泛的通報程序，AIM 將有助於呈現風險樣態，並建立對 AI 事件及其多面向本質的共同理解。

註：如需了解各框架的更多資訊，請參閱附件 A。

資料來源：OECD（2022[4]; 2024[6]; 2024[3]）及 AIID（2024[5]）

</Admonition>

綜整這四個框架，共辨識出 88 個用於描述 AI 系統、事件或產品特徵的項目。這些項目被歸類為八個構面，其中五個構面以 OECD AI 系統分類框架為基礎（即：人類與地球、經濟背景、資料與輸入、AI 模型，以及任務與輸出）。其餘三個構面則是事件詮釋資料、損害詳情，以及其他資訊（表 2.1）。

<p className="caption">**表 2.1 用於建立 AI 事件通用通報框架的 88 個潛在項目及其八個構面**</p>

<table>
<thead>
<tr><th style={{minWidth: '8em'}}>構面（8）</th><th style={{minWidth: '10em'}}>說明</th><th style={{minWidth: '6em'}}>項目數量（共88個）</th></tr>
</thead>
<tbody>
<tr><td>事件詮釋資料</td><td>每起事件的詮釋資料，包括發生日期、標題與描述。</td><td>14</td></tr>
<tr><td>損害詳情</td><td>探討損害的嚴重程度、類型及影響。</td><td>17</td></tr>
<tr><td>人類與地球</td><td>包含受影響的利害關係人及相關的 AI 原則。</td><td>10</td></tr>
<tr><td>經濟背景</td><td>檢視該 AI 系統所部署的經濟與環境領域。</td><td>11</td></tr>
<tr><td>資料與輸入</td><td>說明訓練 AI 系統所選定的資料與輸入。</td><td>10</td></tr>
<tr><td>AI 模型</td><td>與模型類型相關的資訊，包括其在部署前後的演進能力，以及相關使用權。</td><td>15</td></tr>
<tr><td>任務與輸出</td><td>說明 AI 系統的任務、行動自主等級及輸出。</td><td>5</td></tr>
<tr><td>其他資訊</td><td>相關人員針對事件所通報的行動及補充資訊。</td><td>6</td></tr>
</tbody>
</table>

資料來源：OECD 彙編之 AI 事件通用通報框架潛在項目資料庫。

#### <em>項目篩選</em>

本報告採用兩步驟程序，決定哪些項目納入通用通報框架。符合以下任一條件的項目即予納入：

- **重複出現項目**：共 10 項，在所分析的四個框架中，至少出現於其中三個。由於這些項目是大多數框架之間共有的基本要素，因此被視為與事件通報具有相關性。重複出現項目例如受影響的利害關係人、部署領域，以及事件發生的國家。
- **補充項目**：這些項目提供相關的補充資訊，用以描述重複出現項目未涵蓋的 AI 事件特徵。補充項目共計 19 項，可提供必要資訊，確保通用通報框架能掌握 AI 事件的重要細節，可能包括有關資料與輸入、AI 模型，以及所涉 AI 系統之任務與輸出的技術資訊。其他補充項目例如提交事件通報之個人或組織的詳細資訊，以及在適用情況下的損害量化資訊。

此程序最終選出 29 個項目，作為 AI 事件通用通報框架的基礎。

### 通用通報框架

最終產生的通用通報框架具有以下特點：

- **選填機制**：參考所分析之各項框架，通用通報框架的 29 個項目中，僅有部分為必填。這七個必填項目涵蓋了理解事件本身、事件影響，以及事件與 AI 系統的關聯所需之基本資訊。僅要求部分項目必填，可簡化通報程序；而選填項目有助於在可取得相關資訊時提供補充細節。必填項目於表 2.2 中以星號標示。
- **填答格式**：通用通報框架接受多種填答格式，包括是非題、多選題（如：允許通報者選擇一或多個選項）及開放式填答。是非題與多選題透過提供預設的回應選項，促進通報資訊的一致性與可比較性。
- **構面**：與表 2.1 的分類方式一致，通用通報框架所選定的 29 個項目被劃分為 8 個構面，並主要與 OECD AI 系統分類框架相互對應。

本框架說明了每筆事件通報所需之資料。儘管 AIM 旨在提供符合框架格式的介面，以供使用者通報事件與危害，但框架本身側重於定義資料格式，而非介面設計。因此，其他 AI 事件通報介面可依特定通報情境進一步調整，例如將更多選填項目設為必填。

<Admonition type="note" title="" icon={null}>

**Box 2.2 透過八個構面通報 AI 事件與危害**

- <strong>事件詮釋資料構面（9 個項目）</strong>：包含事件的標題、描述與佐證資料。
- <strong>損害詳情構面（4 個項目）</strong>：描述事件的嚴重程度以及造成的損害類型。
- <strong>人類與地球構面（3 個項目）</strong>：涵蓋受影響的利害關係人、相關 AI 原則，以及違反人權之情形。
- <strong>經濟背景構面（4 個項目）</strong>：涵蓋產業、業務職能，以及對關鍵基礎設施的影響等因素。
- <strong>資料與輸入構面（1 個項目）</strong>：涉及 AI 系統的訓練資料。
- <strong>AI 模型構面（3 個項目）</strong>：說明事件是否與 AI 模型或多個模型的互動有關。
- <strong>任務與輸出構面（2 個項目）</strong>：提供 AI 系統任務及自主等級的資訊。
- <strong>其他資訊構面（3 個項目）</strong>：供通報者提供額外的事件細節。若通報者隸屬於開發或部署該 AI 系統的組織，亦可說明為終止、預防或緩和風險所採取的行動。

</Admonition>

表 2.2 所列的 29 個項目彙整了理解 AI 事件所需的資訊，同時也允許補充額外細節，為政策制定者與監理機關提供更細緻的洞察。更詳細的表格請參見附件 B（表 B.1）。

<p className="caption">**表 2.2 通用通報框架的項目**</p>

<table>
<thead>
<tr><th style={{minWidth: '7.5em'}}>事件通報框架項目</th><th style={{minWidth: '11em'}}>子項目</th></tr>
</thead>
<tbody>
<tr><td>1. <em>標題\*</em></td><td>N/A</td></tr>
<tr><td>2. <em>事件描述\*</em></td><td>N/A</td></tr>
<tr><td>3. AI 系統與該事件的關聯為何\*</td><td>直接原因；促成因素；未採取行動；過度依賴與蓄意濫用；人為錯誤；未遵循法律框架；其他（請逐項說明）（附件 C）</td></tr>
<tr><td>4. 通報者資訊（角色、所屬單位等）\*</td><td>角色；電子郵件；所屬單位；利害關係人類別或來源類型；與事件的關係：「我代表政府或監理機關」、「我任職或隸屬於公益組織或非政府組織」、「我任職或隸屬於開發或提供所涉 AI 系統的組織」、「我是所涉 AI 系統的使用者」、「我是受影響的利害關係人」、「以上皆非，但對該事件具有部分或充分的了解（例如第一手知識、研究等）」、「其他（請說明）」</td></tr>
<tr><td>5. <em>已知最早發生日期</em></td><td>N/A</td></tr>
<tr><td>6. <em>事件發生的國家</em></td><td>國家列表</td></tr>
<tr><td>7. <em>關於該事件的佐證資料\*</em></td><td>N/A</td></tr>
<tr><td>8. AI 系統或產品的名稱與版本</td><td>N/A</td></tr>
<tr><td>9. 開發或部署該 AI 系統的組織</td><td>N/A</td></tr>
<tr><td>10. <em>嚴重程度\*</em></td><td>危害；嚴重危害；事件；嚴重事件；災難；其他（請說明）（OECD[1]）</td></tr>
<tr><td>11. <em>損害類型\*</em></td><td>身體傷害；心理傷害；名譽損害；經濟／財產損失；環境損害；公共利益／關鍵基礎設施；人權或基本權利；其他（請說明）（OECD[1]）</td></tr>
<tr><td>12. 損害量化（如適用）</td><td>經濟損失；死亡人數；受傷人數；受影響的利害關係人數量；賠償金額；其他（請說明）</td></tr>
<tr><td>13. 與以非預期或不當方式使用 AI 系統相關的事件（並說明如何相關）</td><td>若選擇此項，請說明（簡答，字數有限）</td></tr>
<tr><td>14. <em>受影響的利害關係人</em></td><td>消費者；兒童；勞工；工會；企業；政府；公民社會；一般大眾；其他（請說明）（OECD[4]）</td></tr>
<tr><td>15. 對人權或基本權利的不利影響</td><td>若選擇此項，請說明（簡答，字數有限）</td></tr>
<tr><td>16. <em>相關 AI 原則</em></td><td>可課責性；公平性；包容性成長；隱私；資料治理；尊重人權；穩健性；數位安全；安全性；環境永續性；透明度；可解釋性；民主；人類自主性（OECD[7]）</td></tr>
<tr><td>17. <em>產業別</em></td><td>依據《國際標準行業分類》（ISIC）之分類（ILOSTAT[8]）</td></tr>
<tr><td>18. 發生 AI 事件的業務職能</td><td>人力資源管理；銷售；資通訊管理與資訊安全；行銷與廣告；物流；公民／客戶服務；採購；維護；會計；監測與品管；生產；規劃與預算編列；研究與開發；合規與司法；其他（請說明）（OECD[4]）</td></tr>
<tr><td>19. 與關鍵功能／基礎設施運作相關的事件</td><td>能源（包括石油與天然氣）；供水與廢水管理；醫療保健與公共衛生；運輸與物流；電信與資通訊基礎設施；食品與農業；金融服務；公共安全與緊急服務；政府運作與公共行政（包括選舉系統）；製造與工業；教育與研究；住宅與都市基礎設施；公用事業與環境保護；供應鏈與物流網路；國防與邊境安全；其他（請說明）（CISA[9]；EU[10]）</td></tr>
<tr><td>20. 部署範圍</td><td>試辦計畫（例如團隊／小型群組）；小範圍部署（例如公司／城市）；大範圍部署（例如產業／國家）；廣泛部署（例如多個產業／多個國家）；其他（請說明）（OECD[4]）</td></tr>
<tr><td>21. 與 AI 系統訓練資料相關的事件（並說明如何相關）</td><td>若選擇此項，請說明（簡答，字數有限）</td></tr>
<tr><td>22. 與 AI 模型相關的事件（並說明如何相關）</td><td>若選擇此項，請說明（簡答，字數有限）</td></tr>
<tr><td>23. 使用權</td><td>一次性授權；付費使用；僅限研究用途；非商業用途；限制存取；免費；創用 CC授權；開放原始碼／寬鬆授權；著佐權（copyleft）／相同方式分享；其他（請說明）（OECD[11]）</td></tr>
<tr><td>24. 與多個 AI 系統互動相關的事件</td><td>若選擇此項，請說明（簡答，字數有限）</td></tr>
<tr><td>25. AI 系統的任務</td><td>辨識／物件偵測；組織／推薦系統；事件／異常偵測；預測／預報；互動支援／聊天機器人；目標導向組織；基於知識結構的推理／規劃；內容生成；其他（請說明）（OECD[4]）</td></tr>
<tr><td>26. AI 系統的最高自主等級</td><td>無行動自主性（僅支援人類決策，human support）；低行動自主性（行動須經人類核准，human-in-the-loop）；中等行動自主性（人類監督並可介入，human-on-the-loop）；高行動自主性（無人類介入，human-out-of-the-loop）；其他（請說明）（OECD[4]）</td></tr>
<tr><td>27. 已採取之措施（如適用）</td><td>預防；緩和；終止；補救；其他（請逐項說明）（OECD）</td></tr>
<tr><td>28. 重現該事件的步驟（如適用）</td><td>若選擇此項，請說明（開放式填答）</td></tr>
<tr><td>29. 補充資訊</td><td>N/A</td></tr>
</tbody>
</table>

註：以斜體標示的項目至少被三個框架納入。星號表示必填項目。為提升可用性，本報告亦附上一份各司法管轄區普遍採納的關鍵功能與基礎設施核心清單。  
資料來源：OECD。

## 3　結論與後續步驟

本報告所提出的通用通報框架旨在促進國際 AI 事件通報的一致性，同時允許各國主管機關依據其國內政策與法律框架監測事件。這種彈性使通報方式得以因地制宜，而探討這些差異，將有助於政策制定者理解不同情境下對事件的認知。

鼓勵負責監測 AI 事件的各國主管機關在實務中測試此通用通報框架。所蒐集之實證資料將有助於深入分析 AI 事件及其背後的風險，進而能針對嚴重事件展開更深入的調查。這將協助政策制定者辨識高風險 AI 系統、評估其衝擊，並掌握目前與未來的風險。實施此框架亦可使政策制定者進一步掌握預防與緩和措施，特別針對常見事件，進而為未來的政策建議提供重要參考依據。

與各國際組織及司法管轄區建立夥伴關係，對於擴大通用通報框架的涵蓋範圍與成效至關重要。與各組織及事件通報領域的專家（包含標準制定組織）合作，將能促進 AI 事件管理上的知識與良好實務交流。釐清框架與其他通報機制（例如 G7 先進 AI 開發行為準則之通報框架）的銜接狀況，將進一步鼓勵各方採用，並提升通報體系的互通性。

展望未來，AIM 與通用通報框架的緊密銜接至關重要。為達成此目標，可依循該框架，將開放提交機制整合至 AIM，並確保來自媒體的 AI 事件與危害資訊，皆依據框架所定義之項目進行標記。

## 附件 A：現有框架分析——作為 AI 事件通報之參考

### OECD AI 系統分類框架

經濟合作暨發展組織（OECD）於 2022 年發布的 AI 系統分類框架，是一套易於使用的框架，讓政策制定者能夠對不同類型的 AI 應用系統進行分類。該框架有助於根據 AI 應用對個人、社會及地球的潛在影響，區分不同的 AI 應用（OECD, 2022[4]）。

此框架將 AI 系統的技術特性與 OECD AI 原則中所列的政策意涵相互連結，並依照五個構面、共計 37 個項目對 AI 系統進行分類（表 A.1）。

<p className="caption">**表 A.1 OECD AI 系統分類框架的構面**</p>

<table>
<thead>
<tr><th style={{minWidth: '7em'}}>構面</th><th style={{minWidth: '10em'}}>說明</th><th style={{minWidth: '6em'}}>項目數量</th></tr>
</thead>
<tbody>
<tr><td>人類與地球</td><td>列出適用於促進以人為本且可信賴之 AI 的項目，旨在造福人類與地球。內容涵蓋受影響的利害關係人、使用者及環境影響。</td><td>6</td></tr>
<tr><td>經濟背景</td><td>檢視 AI 系統部署情境。<br />強調針對特定產業制定政策的必要性，並納入產業類別與部署範圍等項目。</td><td>6</td></tr>
<tr><td>資料與輸入</td><td>說明用於訓練 AI 系統所使用的資料與輸入內容。<br />它包括資料來源、收集方法及資料屬性，以確保隱私性、包容性與公平性。</td><td>9</td></tr>
<tr><td>AI 模型</td><td>說明模型特性，以及模型建構與推論方法。</td><td>11</td></tr>
<tr><td>任務與輸出</td><td>包含系統的任務、其行動自主性、評估方法及核心應用領域。</td><td>5</td></tr>
</tbody>
</table>

資料來源：改編自 OECD（2022[4]）。

此框架具有通用性，同時能讓使用者深入檢視 AI 典型風險，例如偏差、可解釋性與穩健性，從而促成細緻且精確的政策討論。由於 AI 系統的特性會影響其實施所需的技術與程序措施，此框架亦有助於政策及法規的制定（OECD, 2022[4]）。

### AI 事件資料庫

AIID 是 Responsible AI Collaborative 所推動的專案，為收錄 AI 損害與險些造成損害的資料庫（AIID, 2024[5]）。AIID 使用兩套分類法對 AI 事件進行分類：安全與新興技術中心（Center for Security and Emerging Technology）為 AIID 制定的「AI 損害分類法」（CSETv1），以及「目標、方法與失效」（Goals, Methods and Failures, GMF）分類法（表 A.2）。

<p className="caption">**表 A.2 AI 事件資料庫所使用之分類法說明**</p>

<table>
<thead>
<tr><th style={{minWidth: '6em'}}>分類法</th><th style={{minWidth: '10em'}}>說明</th><th style={{minWidth: '6em'}}>項目數量</th></tr>
</thead>
<tbody>
<tr><td>CSETv1</td><td>AI 事件相關損害特徵分類法。<br />提出一套擷取 AI 損害資訊的架構，可用於追蹤趨勢、預防事件，以及辨識各類 AI 損害。<br />包含 AI 系統、產業別、環境、實體、地點、日期及損害類型等詳細資訊。</td><td>70</td></tr>
<tr><td>GMF</td><td>本分類法以三項因素為基礎：AI 系統目標、AI 方法與技術，以及 AI 失效原因。<br />這些因素藉由研究分類關係、事件紀錄及技術知識，建立 GMF 標註。</td><td>18</td></tr>
</tbody>
</table>

資料來源：Hoffmann et al.（2023[12]）, Pittaras and McGregor（2022[13]）。

AIID 的提交與審查程序可為 AIM 所提議的開放通報系統提供寶貴的經驗借鏡。OECD 與 AIID 在 AI 事件監測與通報方面展開合作，重點在於找出兩個平台之間的綜效與互補性。

### 全球產品召回入口網

OECD 全球產品召回入口網（OECD Global Portal on Product Recalls）由 OECD 消費品安全工作小組（OECD Working Party on Consumer Product Safety）開發，旨在促進多方參與者之間的產品安全資訊共享與合作。該網站透過及早辨識安全問題、共享資訊與實務做法，以及以一致的方式處理安全疑慮來達成此目標，同時支持國際對話（OECD, 2024[6]）。AI 事件的監測預期也將達成類似的目標。

該網站收錄了已公開發布、且經政府機關通報與發布的強制性及自願性產品召回資訊。消費者與企業均可存取該入口網，其中包含來自 47 個司法管轄區的產品召回資訊。每項產品召回都有專屬的詳細資訊頁面，呈現表 A.3 所述的 16 個項目，用以描述單一召回。

<p className="caption">**表 A.3 全球產品召回入口網項目表**</p>

<table>
<thead>
<tr><th style={{minWidth: '8em'}}>構面</th><th style={{minWidth: '10em'}}>說明</th><th style={{minWidth: '6em'}}>項目數量</th></tr>
</thead>
<tbody>
<tr><td>召回詳情</td><td>關於整體警報的資訊，包括警報日期及相關經濟體的詳細資料。</td><td>6</td></tr>
<tr><td>產品詳細資訊</td><td>危害描述、可能造成的傷害，以及針對警報所選擇的應對措施。</td><td>8</td></tr>
<tr><td>分類</td><td>產品類別詳細資訊。</td><td>1</td></tr>
<tr><td>標籤</td><td>描述該召回的標籤。</td><td>1</td></tr>
</tbody>
</table>

資料來源：OECD（2024[6]）。

### AI 事件監測平台（AIM）

目前，AIM 從全球具公信力的媒體即時追蹤 AI 事件，協助政策制定者、AI 從業人員及全球所有利害關係人，針對使 AI 風險具體化的事件與危害取得寶貴見解。隨著時間推移，加上未來可能依據此通用通報框架建立開放式通報系統，AIM 將有助於呈現風險樣態、建立對 AI 事件及其多面向本質的共同理解，並成為實現可信賴 AI 的重要工具。

AIM 包含的事件特徵與 OECD 對 AI 事件及相關術語的定義一致（OECD, 2024[2]）。AIM 包含 27 個項目，涵蓋損害類型、嚴重程度、受影響的利害關係人、國家、產業及其他事件詮釋資料（表 A.4）。

<p className="caption">**表 A.4 AIM 中所含資訊摘要表**</p>

<table>
<thead>
<tr><th style={{minWidth: '8em'}}>構面</th><th style={{minWidth: '10em'}}>說明</th></tr>
</thead>
<tbody>
<tr><td>損害類型</td><td>包含心理、身體、環境等</td></tr>
<tr><td>嚴重程度</td><td>主要與身體傷害相關，包含危害、傷害及死亡</td></tr>
<tr><td>受影響的利害關係人</td><td>涵蓋從消費者到企業及一般大眾</td></tr>
<tr><td>AI 原則</td><td>與該事件最密切相關的 AI 原則</td></tr>
<tr><td>產業</td><td>超過 20 種產業</td></tr>
<tr><td>未來威脅</td><td>可能具體化為事件的危害</td></tr>
<tr><td>標籤</td><td>與該事件相關的關鍵主題</td></tr>
<tr><td>事件詮釋資料</td><td>識別編號、發生日期、國家、新聞報導連結</td></tr>
<tr><td>說明</td><td>事件摘要、「為何這是一起 AI 事件」段落</td></tr>
</tbody>
</table>

資料來源：OECD（2024[3]）。

## 附件 B：通用通報框架之詳細項目

<p className="caption">**表 B.1 通用通報框架的項目**</p>

<table>
<thead>
<tr><th style={{minWidth: '8em'}}>構面</th><th style={{minWidth: '10em'}}>事件通報框架項目</th><th style={{minWidth: '7em'}}>填答格式</th><th style={{minWidth: '16em'}}>子項目</th></tr>
</thead>
<tbody>
<tr><td rowSpan={9}>事件詮釋資料</td><td>1. <em>標題\*</em></td><td>開放式填答</td><td>N/A</td></tr>
<tr><td>2. <em>事件描述\*</em></td><td>開放式填答</td><td>N/A</td></tr>
<tr><td>3. AI 系統與該事件的關聯為何\*</td><td>多選含開放式填答</td><td>直接原因；促成因素；未採取行動；過度依賴與蓄意濫用；人為錯誤；未遵循法律框架；其他（請逐項說明）（附件 C）</td></tr>
<tr><td>4. 通報者資訊（角色、所屬單位等）\*</td><td>開放式填答與多選</td><td>角色；電子郵件；所屬單位；利害關係人類別或來源類型；與事件的關係：「我代表政府或監理機關」、「我任職或隸屬於公益組織或非政府組織」、「我任職或隸屬於開發或提供所涉 AI 系統的組織」、「我是所涉 AI 系統的使用者」、「我是受影響的利害關係人」、「以上皆非，但對該事件具有部分或充分的了解（例如第一手知識、研究等）」、「其他（請說明）」</td></tr>
<tr><td>5. <em>已知最早發生日期</em></td><td>日期</td><td>N/A</td></tr>
<tr><td>6. <em>事件發生的國家</em></td><td>多選</td><td>國家列表</td></tr>
<tr><td>7. <em>關於該事件的佐證資料\*</em></td><td>開放式填答、網址及上傳按鈕</td><td>N/A</td></tr>
<tr><td>8. AI 系統或產品的名稱與版本</td><td>開放式填答</td><td>N/A</td></tr>
<tr><td>9. 開發或部署該 AI 系統的組織</td><td>開放式填答</td><td>N/A</td></tr>
<tr><td rowSpan={4}>損害詳情</td><td>10. <em>嚴重程度\*</em></td><td>多選</td><td>危害；嚴重危害；事件；嚴重事件；災難；其他（請說明）（OECD[1]）</td></tr>
<tr><td>11. <em>損害類型\*</em></td><td>多選</td><td>身體傷害；心理傷害；名譽損害；經濟／財產損失；環境損害；公共利益／關鍵基礎設施；人權或基本權利；其他（請說明）（OECD[1]）</td></tr>
<tr><td>12. 損害量化（如適用）</td><td>多選</td><td>經濟損失；死亡人數；受傷人數；受影響的利害關係人數量；賠償金額；其他（請說明）</td></tr>
<tr><td>13. 與以非預期或不當方式使用 AI 系統相關的事件（並說明如何相關）</td><td>核取方塊</td><td>若選擇此項，請說明（簡答，字數有限）</td></tr>
<tr><td rowSpan={3}>人類與地球</td><td>14. <em>受影響的利害關係人</em></td><td>多選</td><td>消費者；兒童；勞工；工會；企業；政府；公民社會；一般大眾；其他（請說明）（OECD[4]）</td></tr>
<tr><td>15. 對人權或基本權利的不利影響</td><td>核取方塊</td><td>若選擇此項，請說明（簡答，字數有限）</td></tr>
<tr><td>16. <em>相關 AI 原則</em></td><td>多選</td><td>可課責性；公平性；包容性成長；隱私；資料治理；尊重人權；穩健性；數位安全；安全性；環境永續性；透明度；可解釋性；民主；人類自主性（OECD[7]）</td></tr>
<tr><td rowSpan={4}>經濟背景</td><td>17. <em>產業別</em></td><td>多選</td><td>依據《國際標準行業分類》（ISIC）之分類（ILOSTAT[8]）</td></tr>
<tr><td>18. 發生 AI 事件的業務職能</td><td>多選</td><td>人力資源管理；銷售；資通訊管理與資訊安全；行銷與廣告；物流；公民／客戶服務；採購；維護；會計；監測與品管；生產；規劃與預算編列；研究與開發；合規與司法；其他（請說明）（OECD[4]）</td></tr>
<tr><td>19. 與關鍵功能／基礎設施運作相關的事件</td><td>核取方塊</td><td>能源（包括石油與天然氣）；供水與廢水管理；醫療保健與公共衛生；運輸與物流；電信與資通訊基礎設施；食品與農業；金融服務；公共安全與緊急服務；政府運作與公共行政（包括選舉系統）；製造與工業；教育與研究；住宅與都市基礎設施；公用事業與環境保護；供應鏈與物流網路；國防與邊境安全；其他（請說明）（CISA[9]；EU[10]）</td></tr>
<tr><td>20. 部署範圍</td><td>單選</td><td>試辦計畫（例如團隊／小型群組）；小範圍部署（例如公司／城市）；大範圍部署（例如產業／國家）；廣泛部署（例如多個產業／多個國家）；其他（請說明）（OECD[4]）</td></tr>
<tr><td>資料與輸入</td><td>21. 與 AI 系統訓練資料相關的事件（並說明如何相關）</td><td>核取方塊</td><td>若選擇此項，請說明（簡答，字數有限）</td></tr>
<tr><td rowSpan={3}>AI 模型</td><td>22. 與 AI 模型相關的事件（並說明如何相關）</td><td>核取方塊</td><td>若選擇此項，請說明（簡答，字數有限）</td></tr>
<tr><td>23. 使用權</td><td>多選</td><td>一次性授權；付費使用；僅限研究用途；非商業用途；限制存取；免費；創用 CC授權；開放原始碼／寬鬆授權；著佐權（copyleft）／相同方式分享；其他（請說明）（OECD[11]）</td></tr>
<tr><td>24. 與多個 AI 系統互動相關的事件</td><td>核取方塊</td><td>若選擇此項，請說明（簡答，字數有限）</td></tr>
<tr><td rowSpan={2}>任務與輸出</td><td>25. AI 系統的任務</td><td>多選</td><td>辨識／物件偵測；組織／推薦系統；事件／異常偵測；預測／預報；互動支援／聊天機器人；目標導向組織；基於知識結構的推理／規劃；內容生成；其他（請說明）（OECD[4]）</td></tr>
<tr><td>26. AI 系統的最高自主等級</td><td>單選</td><td>無行動自主性（僅支援人類決策，human support）；低行動自主性（行動須經人類核准，human-in-the-loop）；中等行動自主性（人類監督並可介入，human-on-the-loop）；高行動自主性（無人類介入，human-out-of-the-loop）；其他（請說明）（OECD[4]）</td></tr>
<tr><td rowSpan={3}>其他</td><td>27. 已採取之措施（如適用）</td><td>開放式填答，多選</td><td>預防；緩和；終止；補救；其他（請逐項說明）（OECD）</td></tr>
<tr><td>28. 重現該事件的步驟（如適用）</td><td>開放式填答</td><td>若選擇此項，請說明（開放式填答）</td></tr>
<tr><td>29. 補充資訊</td><td>開放式填答</td><td>N/A</td></tr>
</tbody>
</table>

註：以斜體標示的項目至少被三個框架納入。星號表示必填項目。  
資料來源：OECD。

## 附件 C：AI 系統與事件之間可能關聯的分類法

表 C.1 針對 AI 系統與特定事件之間可能存在的不同關係，提出一套分類方式。每個類別均附有說明與範例。

以下類別並非要窮盡列出 AI 系統與事件之間的所有可能關係。這些關聯並非互斥，每起事件中可能同時涉及多種關聯。通報者應選取所有適用的關聯，並註明未涵蓋在這 6 個類別中的任何其他關聯。

<p className="caption">**表 C.1 AI 系統與事件之間可能關聯的分類法**</p>

<table>
<thead>
<tr><th style={{minWidth: '6em'}}>參與類型</th><th style={{minWidth: '8em'}}>類別</th><th style={{minWidth: '15em'}}>描述</th><th style={{minWidth: '15em'}}>範例</th></tr>
</thead>
<tbody>
<tr><td rowSpan={3}><strong>直接</strong></td><td><strong>直接原因</strong></td><td>AI 系統因故障或錯誤輸出，為導致該事件的主要原因。</td><td>一輛自駕車因誤判道路號誌而導致碰撞事故。</td></tr>
<tr><td><strong>促成因素</strong></td><td>AI 系統在造成該事件的過程中，扮演輔助性或次要的角色。</td><td>一套以 AI 為基礎的交通管理系統未能正確最佳化交通流量，成為緊急應變期間交通壅塞的原因之一。</td></tr>
<tr><td><strong>未採取行動</strong></td><td>AI 系統未偵測到或未回應其預期應處理的問題。</td><td>AI 驅動的詐欺偵測系統未能標記可疑交易，導致財務損失。</td></tr>
<tr><td rowSpan={6}><strong>間接</strong></td><td rowSpan={2}><strong>過度依賴與蓄意濫用</strong></td><td><em>過度依賴</em>：事件的發生是因為使用者刻意濫用 AI 或過度依賴 AI，忽視應有的監督。</td><td>AI 輔助醫療診斷工具建議了錯誤的治療方式，且該建議被醫師採納。</td></tr>
<tr><td><em>蓄意濫用，包括惡意使用</em>：AI 系統可能仍按預期運作，但其惡意使用導致事件。</td><td>一套為安全目的開發的 AI 人臉辨識系統，在未經個人同意的情況下被用於監控他人。</td></tr>
<tr><td rowSpan={3}><strong>人為錯誤</strong></td><td><em>開發人員錯誤</em>：AI 本身可能仍按預期運作，但其開發過程中的人為錯誤導致非預期的結果。</td><td>資料科學家使用有缺陷的資料訓練 AI 模型，導致預測結果錯誤。</td></tr>
<tr><td><em>操作者錯誤</em>：AI 系統可能仍按預期運作，但由於操作者技能不足、系統組態錯誤、監測不足或應用方式不當，而產生非預期的結果。</td><td>操作人員誤解 AI 的建議，導致採取不當行動。</td></tr>
<tr><td><em>使用者錯誤</em>：使用者與 AI 系統互動時所犯的錯誤，通常源於對輸出結果的誤解、不當的輸入，或缺乏訓練。</td><td>自動駕駛車輛因偵測到碰撞而切換車道，但駕駛人未察覺碰撞情況，阻止了車輛變換車道。</td></tr>
<tr><td><strong>未遵循法律框架</strong></td><td>AI 系統運作符合預期，但未能遵循現行法律框架。</td><td>AI 系統未遵循現行資料保護法律與政策，因而侵害使用者的隱私權。</td></tr>
</tbody>
</table>

資料來源：OECD。

{/* verify:end 以下為原文附錄，不列入譯文比對 */}

## 參考文獻（References）

以下參考文獻保留原文，未翻譯。

AIID (2024), <em>AI Incident Database (AIID)</em>, [https://incidentdatabase.ai/](https://incidentdatabase.ai/) (accessed on 22 January 2024). \[5\]

CISA (2024), <em>National Critical Functions Set</em>, [https://www.cisa.gov/national-critical-functions-set](https://www.cisa.gov/national-critical-functions-set) (accessed on 30 October 2024). \[9\]

EU (2022), <em>Directive (EU) 2022/2557 of the European Parliament and of the Council of 14 December 2022 on the resilience of critical entities and repealing Council Directive 2008/114/EC (Text with EEA relevance)</em>, [http://data.europa.eu/eli/dir/2022/2557/oj](http://data.europa.eu/eli/dir/2022/2557/oj). \[10\]

Hoffmann, M. et al. (2023), <em>CSET AI Harm Taxonomy for AIID and Annotation Guide</em>, [https://github.com/georgetown-cset/CSET-AIID-harm-taxonomy/blob/main/CSET%20V1%20AI%20Annotation%20Guide%20(with%20Schema%20and%20Field%20Descriptions)%2025Jul2023.pdf](https://github.com/georgetown-cset/CSET-AIID-harm-taxonomy/blob/main/CSET%20V1%20AI%20Annotation%20Guide%20%28with%20Schema%20and%20Field%20Descriptions%29%2025Jul2023.pdf). \[12\]

ILOSTAT (2024), <em>International Standard Industrial Classification of All Economic Activities (ISIC)</em>, [https://ilostat.ilo.org/resources/concepts-and-definitions/classification-economic-activities/](https://ilostat.ilo.org/resources/concepts-and-definitions/classification-economic-activities/) (accessed on 12 March 2024). \[8\]

OECD (2024), <em>AI Incidents Monitor (AIM)</em>, [https://oecd.ai/incidents](https://oecd.ai/incidents) (accessed on 18 January 2024). \[3\]

OECD (2024), "Defining AI incidents and related terms", <em>OECD Artificial Intelligence Papers</em>, No. 16, OECD Publishing, Paris, [https://doi.org/10.1787/d1a8d965-en](https://doi.org/10.1787/d1a8d965-en). \[2\]

OECD (2024), <em>Global portal on product recalls</em>, [https://globalrecalls.oecd.org/#/](https://globalrecalls.oecd.org/#/) (accessed on 22 January 2024). \[6\]

OECD (2023), "Stocktaking for the development of an AI incident definition", <em>OECD Artificial Intelligence Papers</em>, No. 4, OECD Publishing, Paris, [https://doi.org/10.1787/c323ac71-en](https://doi.org/10.1787/c323ac71-en). \[1\]

OECD (2022), "OECD Framework for the Classification of AI systems", <em>OECD Digital Economy Papers</em>, [https://doi.org/10.1787/cb6d9eca-en](https://doi.org/10.1787/cb6d9eca-en). \[4\]

OECD (2021), "Tools for trustworthy AI: A framework to compare implementation tools for trustworthy AI systems", <em>OECD Digital Economy Papers</em>, No. 312, OECD Publishing, Paris, [https://doi.org/10.1787/008232ec-en](https://doi.org/10.1787/008232ec-en). \[11\]

OECD (2019), <em>Recommendation of the Council on Artificial Intelligence</em>, [https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0449](https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0449). \[7\]

Pittaras, N. and S. McGregor (2022), <em>A taxonomic system for failure cause analysis of open source AI incidents</em>, [https://doi.org/10.48550/arXiv.2211.07280](https://doi.org/10.48550/arXiv.2211.07280). \[13\]
