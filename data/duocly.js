// Dược lý (Pharmacology) — YCS4 Final Exam Review Module (Răng Hàm Mặt - ĐH Phenikaa)
// Generated from 9 official 2026 Phenikaa Pharmacology lecture PDFs.
window.YCS4_MODULES = window.YCS4_MODULES || [];
window.YCS4_MODULES.push({
  "id": "duocly",
  "name": "Dược lý",
  "shortName": "Dược lý",
  "color": "#10b981",
  "icon": "pill",
  "description": "Phân nhóm, cơ chế tác dụng, chỉ định, tác dụng không mong muốn và chống chỉ định của các nhóm thuốc thiết yếu.",
  "lessons": [
    {
      "id": "duocly-01",
      "title": "Thuốc kháng sinh",
      "sourceFiles": [
        {
          "name": "Thuốc kháng sinh 2026.pdf",
          "driveId": "1KuKZoUhnwSdmTi_DiX5_STGbXXiGpUtw"
        }
      ],
      "objectives": [
        "Giải thích được 5 đích tác dụng phân tử chính và phân loại các nhóm kháng sinh thiết yếu.",
        "Liên hệ được 3 chỉ số dược động học/dược lực học (T>MIC, Cmax/MIC, AUC/MIC) với cách tối ưu hóa chế độ liều.",
        "Phân tích được phổ kháng khuẩn, giới hạn phổ tự nhiên, chỉ định và độc tính đặc trưng của từng nhóm kháng sinh.",
        "Trình bày được 5 cơ chế đề kháng kháng sinh của vi khuẩn và cách diễn giải kháng sinh đồ theo ngưỡng CLSI/EUCAST.",
        "Vận dụng được nguyên tắc kê đơn hợp lý, đánh giá lại sau 48–72 giờ và phân loại WHO AWaRe trong quản lý kháng sinh (AMS)."
      ],
      "overview": "Kháng sinh là các hoạt chất ức chế (kìm khuẩn) hoặc tiêu diệt (diệt khuẩn) vi khuẩn ở nồng độ điều trị, hoàn toàn không có hiệu lực trên virus. Việc lựa chọn kháng sinh đòi hỏi kết hợp chặt chẽ giữa vị trí ổ nhiễm, tác nhân nghi ngờ, thông số PK/PD tại mô đích, kháng sinh đồ và đặc điểm cơ địa người bệnh (chức năng thận, gan, thai kỳ, tiền sử dị ứng). Trong thực hành y khoa và Răng Hàm Mặt, tuân thủ nguyên tắc quản lý kháng sinh (AMS) và đánh giá lại sau 48–72 giờ là chìa khóa tối ưu hiệu quả điều trị và bảo tồn hiệu lực kháng sinh trước đại dịch kháng thuốc.",
      "sections": [
        {
          "heading": "1. Cơ chế tác dụng, chỉ số PK/PD và cơ chế kháng thuốc",
          "bullets": [
            "Năm đích tác động chính của kháng sinh: (1) Vách tế bào (β-lactam gắn PBP ngăn tạo liên kết chéo peptidoglycan; glycopeptide như vancomycin gắn đuôi D-Ala-D-Ala); (2) Màng tế bào (polymyxin B, colistin gắn lipid A màng ngoài Gram âm; daptomycin làm rối loạn màng Gram dương); (3) Ribosome tổng hợp protein tại tiểu đơn vị 30S (aminoglycoside gây đọc sai mRNA diệt khuẩn; tetracycline kìm khuẩn) hoặc 50S (macrolide, clindamycin, chloramphenicol, linezolid); (4) Tổng hợp/cấu trúc acid nucleic (fluoroquinolone ức chế DNA gyrase và topoisomerase IV; rifampicin ức chế ARN polymerase phụ thuộc ADN; metronidazole tạo chất trung gian làm đứt gãy ADN vi khuẩn kỵ khí); (5) Chuyển hóa acid folic (sulfonamide đối kháng PABA ức chế dihydropteroate synthase; trimethoprim ức chế dihydrofolate reductase).",
            "Ba chỉ số PK/PD cốt lõi quyết định cách dùng thuốc: T>MIC (thời gian nồng độ thuốc tự do vượt MIC, mục tiêu thường ≥ 40–70% khoảng liều — điển hình là β-lactam, tối ưu bằng chia liều hợp lý hoặc truyền tĩnh mạch kéo dài); Cmax/MIC (tỷ số nồng độ đỉnh/MIC, mục tiêu thường ≥ 8–10 — điển hình là aminoglycoside, fluoroquinolone); AUC0-24/MIC (tổng phơi nhiễm 24 giờ so với MIC, mục tiêu ≥ 400 với vancomycin trong nhiễm MRSA nặng; cũng áp dụng cho fluoroquinolone, linezolid).",
            "MIC (nồng độ ức chế tối thiểu) được phân loại S (nhạy) / I (nhạy khi tăng phơi nhiễm hoặc trung gian) / R (kháng) dựa trên breakpoint hiện hành của CLSI hoặc EUCAST; không bao giờ diễn giải MIC tách rời loài vi khuẩn, vị trí ổ nhiễm và chế độ liều.",
            "Năm cơ chế đề kháng kháng sinh của vi khuẩn: (1) Tiết enzym bất hoạt thuốc (β-lactamase như ESBL, AmpC, carbapenemase; enzym biến đổi aminoglycoside; chloramphenicol acetyltransferase); (2) Tăng biểu hiện bơm tống thuốc (efflux pumps họ RND, MFS, ABC gây đa kháng); (3) Giảm tính thấm màng ngoài do giảm/mất kênh porin (thường gặp ở trực khuẩn Gram âm kháng carbapenem, quinolone); (4) Biến đổi đích tác dụng (biến đổi PBP thành PBP2a ở MRSA, đột biến DNA gyrase/topoisomerase hoặc biến đổi ribosome); (5) Tạo đường chuyển hóa thay thế (bypass trong kháng sulfonamide/trimethoprim)."
          ],
          "table": {
            "headers": [
              "Chỉ số PK/PD",
              "Nhóm kháng sinh điển hình",
              "Mục tiêu & Ứng dụng chế độ liều"
            ],
            "rows": [
              [
                "T > MIC (Phụ thuộc thời gian)",
                "β-lactam (Penicillin, Cephalosporin, Carbapenem, Monobactam)",
                "Duy trì nồng độ tự do trên MIC ≥ 40–70% khoảng cách liều; ưu tiên chia nhiều lần hoặc truyền kéo dài."
              ],
              [
                "Cmax / MIC (Phụ thuộc nồng độ)",
                "Aminoglycoside (Gentamicin, Tobramycin, Amikacin)",
                "Đạt đỉnh Cmax/MIC ≥ 8–10; gộp liều 1 lần/ngày (khi phù hợp) giúp tối ưu diệt khuẩn và giảm tích lũy độc thận."
              ],
              [
                "AUC0-24 / MIC (Tổng phơi nhiễm)",
                "Vancomycin, Fluoroquinolone, Linezolid",
                "Với vancomycin điều trị MRSA nặng, theo dõi AUC/MIC (mục tiêu ≥ 400) được khuyến nghị hơn chỉ đo nồng độ đáy (trough)."
              ]
            ]
          }
        },
        {
          "heading": "2. Kháng sinh ức chế tổng hợp vách và màng tế bào",
          "bullets": [
            "Penicillin gồm 4 phân nhóm: tự nhiên (penicillin G tiêm, penicillin V uống — điều trị liên cầu nhạy cảm, giang mai bằng benzathine penicillin G, lưu ý phản ứng Jarisch-Herxheimer); kháng penicillinase tụ cầu (oxacillin, cloxacillin, flucloxacillin — chỉ trị MSSA, không trị được MRSA); aminopenicillin (ampicillin, amoxicillin — mở rộng sang một số Gram âm, nhạy với Enterococcus và Listeria nhưng dễ bị β-lactamase phá hủy); kháng Pseudomonas (piperacillin, thường phối hợp chất ức chế β-lactamase là tazobactam).",
            "Cephalosporin qua 5 thế hệ: Thế hệ 1 (cefazolin dự phòng phẫu thuật, cephalexin) mạnh trên cầu khuẩn Gram dương (Streptococcus, MSSA); Thế hệ 2 (cefuroxime; nhóm cephamycin như cefoxitin, cefotetan có thêm hoạt tính kỵ khí nhưng gây phản ứng giống disulfiram với rượu); Thế hệ 3 (ceftriaxone thải trừ kép qua mật và thận, ít phải chỉnh liều suy thận nhưng liều cao dễ gây sỏi mật giả; cefotaxime; ceftazidime mạnh trên Pseudomonas nhưng yếu trên Gram dương); Thế hệ 4 (cefepime phổ rộng cả Gram dương, Gram âm và Pseudomonas, bền với nhiều β-lactamase); Thế hệ 5 (ceftaroline gắn được PBP2a nên diệt được MRSA, nhưng không bao phủ Pseudomonas). Giới hạn bắt buộc nhớ: KHÔNG cephalosporin thông thường nào đáng tin cậy trên Enterococcus và Listeria.",
            "Carbapenem (meropenem, imipenem/cilastatin, ertapenem) có phổ rất rộng bao phủ vi khuẩn sinh ESBL: lưu ý ertapenem KHÔNG có hoạt tính đáng tin cậy trên Pseudomonas và Acinetobacter; imipenem có nguy cơ kích phát co giật cao hơn (nhất là ở người suy thận hoặc tổn thương TKTW).",
            "Monobactam (aztreonam) chỉ tác dụng trên trực khuẩn Gram âm hiếu khí (gồm Pseudomonas nhạy), hoàn toàn không tác dụng trên Gram dương và kỵ khí. Các chất ức chế β-lactamase (clavulanate, sulbactam, tazobactam) bảo vệ kháng sinh nền trong các chế phẩm như amoxicillin/clavulanate, ampicillin/sulbactam, piperacillin/tazobactam.",
            "Glycopeptide (vancomycin) chỉ tác dụng trên vi khuẩn Gram dương: đường tĩnh mạch dùng cho nhiễm MRSA và Gram dương nặng (truyền nhanh gây giải phóng histamin — hội chứng 'red man' đỏ bừng, tụt huyết áp; độc thận tăng khi phối hợp aminoglycoside); đường uống hầu như không hấp thu, dùng tại chỗ trong lòng ruột để điều trị viêm đại tràng do Clostridioides difficile.",
            "Polymyxin (colistin, polymyxin B) phá vỡ màng ngoài vi khuẩn Gram âm đa kháng khi hết lựa chọn an toàn hơn; hạn chế lớn bởi độc tính thận, độc tính thần kinh và nguy cơ nhầm lẫn đơn vị liều của colistin."
          ],
          "table": {
            "headers": [
              "Nhóm / Thuốc tiêu biểu",
              "Phổ nổi bật & Giới hạn quan trọng",
              "Độc tính & Lưu ý thực hành"
            ],
            "rows": [
              [
                "Penicillin & Phối hợp ức chế β-lactamase",
                "Liên cầu, giang mai (Pen G); Listeria, Enterococcus (Ampicillin); kỵ khí khoang miệng (Amox/clav)",
                "Dị ứng/phản vệ cao nhất nhóm β-lactam; co giật khi tích lũy liều cao ở suy thận."
              ],
              [
                "Cephalosporin (Thế hệ 1 → 5)",
                "TH1: MSSA/Streptococcus; TH3: Gram âm (Ceftazidime trị Pseudomonas); TH5 (Ceftaroline): MRSA. Không phủ Listeria, Enterococcus",
                "Ceftriaxone thải qua mật (sỏi mật giả); Cefotetan/Cefoperazone gây phản ứng giống disulfiram."
              ],
              [
                "Carbapenem (Meropenem, Imipenem, Ertapenem)",
                "Phổ rộng gồm vi khuẩn sinh ESBL; Ertapenem không phủ Pseudomonas và Acinetobacter",
                "Imipenem dễ gây co giật khi suy thận; cần bảo tồn, tránh lạm dụng thường quy."
              ],
              [
                "Vancomycin (Glycopeptide)",
                "Chỉ diệt Gram dương (MRSA); uống không hấp thu (trị C. difficile tại ruột)",
                "Độc thận, hội chứng 'Red man' khi truyền nhanh; theo dõi AUC/MIC ≥ 400."
              ]
            ]
          }
        },
        {
          "heading": "3. Kháng sinh ức chế tổng hợp protein, acid nucleic và chuyển hóa folate",
          "bullets": [
            "Nhóm gắn tiểu đơn vị 30S: Aminoglycoside (gentamicin, tobramycin, amikacin) diệt khuẩn phụ thuộc nồng độ, mạnh trên trực khuẩn Gram âm hiếu khí nhưng hoàn toàn KHÔNG tác dụng trên vi khuẩn kỵ khí (vì vận chuyển thuốc qua màng cần oxy); độc tính nổi bật là độc thận (hồi phục được), độc tai tiền đình - ốc tai (không hồi phục) và phong bế thần kinh - cơ. Tetracycline (doxycycline, tetracycline) kìm khuẩn, trị vi khuẩn không điển hình (Chlamydia, Mycoplasma), bệnh do ve truyền; gây nhuộm màu răng và ức chế phát triển xương (tránh ở thai kỳ và trẻ < 8 tuổi), viêm loét thực quản, nhạy cảm ánh sáng và tạo phức chelat giảm hấp thu với cation đa hóa trị (Ca²⁺, Mg²⁺, Fe²⁺, Al³⁺).",
            "Nhóm gắn tiểu đơn vị 50S: Macrolide (erythromycin, clarithromycin, azithromycin) trị vi khuẩn không điển hình và một số nhiễm khuẩn hô hấp; gây kéo dài khoảng QT và ức chế mạnh CYP3A4 (nổi bật ở erythromycin và clarithromycin, ít gặp hơn nhiều ở azithromycin). Clindamycin (lincosamide) bao phủ cầu khuẩn Gram dương và vi khuẩn kỵ khí nhưng có nguy cơ cao gây viêm đại tràng giả mạc do C. difficile. Chloramphenicol bị giới hạn dùng toàn thân do nguy cơ suy tủy xương và hội chứng trẻ xám (Gray baby syndrome). Linezolid (oxazolidinone) sinh khả dụng uống rất cao, trị MRSA và cầu khuẩn ruột kháng vancomycin (VRE), không phủ Gram âm; dùng kéo dài (> 2 tuần) gây giảm tiểu cầu và ức chế MAO dẫn tới hội chứng serotonin khi phối hợp thuốc serotonergic.",
            "Nhóm tác động acid nucleic và folate: Fluoroquinolone (ciprofloxacin mạnh trên Gram âm/Pseudomonas nhưng yếu trên phế cầu; levofloxacin, moxifloxacin là 'quinolone hô hấp', trong đó moxifloxacin KHÔNG dùng cho nhiễm khuẩn tiết niệu vì thải qua nước tiểu kém); độc tính nghiêm trọng gồm viêm/đứt gân Achilles (tăng ở người cao tuổi, dùng kèm corticoid), tổn thương sụn khớp, bệnh thần kinh ngoại biên, kéo dài QT, rối loạn đường huyết và phình tách động mạch chủ. Rifampicin dùng phối hợp trị lao (không bao giờ đơn trị), cảm ứng mạnh CYP450, độc gan và nhuộm màu đỏ cam nước tiểu/nước mắt. Metronidazole diệt kỵ khí và đơn bào (không phủ hiếu khí), gây vị kim loại và phản ứng giống disulfiram khi uống rượu. Co-trimoxazole (TMP-SMX) ức chế kép tổng hợp folate, trị nhiễm khuẩn tiết niệu, Nocardia, Pneumocystis jirovecii; ADR gồm hội chứng Stevens-Johnson/TEN, thiếu máu tan máu ở người thiếu G6PD, ức chế tủy, tăng kali máu và tương tác mạnh với warfarin."
          ],
          "table": {
            "headers": [
              "Nhóm kháng sinh",
              "Cơ chế & Đặc điểm dược lý",
              "Độc tính / Tương tác đặc trưng cần nhớ"
            ],
            "rows": [
              [
                "Aminoglycoside (Gentamicin, Amikacin)",
                "Gắn 30S gây đọc sai mRNA (diệt khuẩn); chỉ trị hiếu khí, vô hiệu trên kỵ khí",
                "Độc thận, độc tai không hồi phục, nhược cơ/phong bế thần kinh - cơ."
              ],
              [
                "Tetracycline (Doxycycline) & Macrolide",
                "Tetracycline gắn 30S; Macrolide gắn 50S (kìm khuẩn, phủ vi khuẩn không điển hình)",
                "Tetracycline: sậm màu răng trẻ < 8 tuổi, tạo chelat với Ca²⁺/Fe²⁺; Clarithromycin/Erythromycin: ức chế CYP3A4, kéo dài QT."
              ],
              [
                "Clindamycin & Linezolid",
                "Cùng gắn 50S; Clindamycin phủ Gram (+) + kỵ khí; Linezolid phủ MRSA, VRE",
                "Clindamycin: viêm đại tràng do C. difficile; Linezolid: giảm tiểu cầu (> 2 tuần), hội chứng serotonin."
              ],
              [
                "Fluoroquinolone (Cipro-, Levo-, Moxifloxacin)",
                "Ức chế DNA gyrase (Gram âm) và Topoisomerase IV (Gram dương); diệt khuẩn",
                "Viêm/đứt gân gót, kéo dài QT, phình tách ĐMC; Moxifloxacin không điều trị nhiễm khuẩn tiết niệu."
              ],
              [
                "Metronidazole & Co-trimoxazole (TMP-SMX)",
                "Metronidazole phá vỡ ADN kỵ khí; TMP-SMX ức chế nối tiếp 2 bước tổng hợp folate",
                "Metronidazole: vị kim loại, phản ứng disulfiram với rượu; TMP-SMX: SJS/TEN, tăng K⁺ máu, tan máu G6PD."
              ]
            ]
          }
        },
        {
          "heading": "4. Nguyên tắc kê đơn hợp lý và Quản lý sử dụng kháng sinh (AMS)",
          "bullets": [
            "Năm câu hỏi trước khi kê đơn kháng sinh: (1) Có bằng chứng nhiễm vi khuẩn thật sự hay do virus/viêm không nhiễm khuẩn? (2) Ổ nhiễm ở đâu, tác nhân nào khả dĩ nhất và có cần can thiệp kiểm soát ổ nhiễm (dẫn lưu áp-xe, lấy mô hoại tử) không? (3) Có cần lấy bệnh phẩm nuôi cấy trước khi cho liều kháng sinh đầu tiên? (4) Kháng sinh nào đủ bao phủ nhưng phổ không quá rộng theo dữ liệu kháng thuốc địa phương? (5) Liều, đường dùng, thời gian và mốc đánh giá lại là gì?",
            "Lấy bệnh phẩm vi sinh trước khi dùng kháng sinh nhưng tuyệt đối KHÔNG làm trì hoãn kháng sinh cấp cứu ở bệnh nhân nhiễm khuẩn huyết/sốc nhiễm khuẩn.",
            "Đánh giá lại sau 48–72 giờ dựa trên diễn biến lâm sàng và kết quả kháng sinh đồ để thực hiện xuống thang (de-escalation — thu hẹp phổ), chuyển từ đường tĩnh mạch sang đường uống (khi lâm sàng ổn định, tiêu hóa hấp thu tốt và kiểm soát được ổ nhiễm) hoặc ngừng thuốc nếu loại trừ nhiễm khuẩn.",
            "Phân loại WHO AWaRe hỗ trợ quản lý kháng sinh: nhóm Access (ưu tiên lựa chọn đầu tay cho nhiễm khuẩn thông thường, ít nguy cơ thúc đẩy kháng thuốc), nhóm Watch (phổ rộng hơn, nguy cơ chọn lọc kháng thuốc cao, cần giám sát chỉ định) và nhóm Reserve (kháng sinh dự trữ cuối cùng cho vi khuẩn đa kháng nguy hiểm)."
          ]
        }
      ],
      "clinicalPearls": [
        "Liên hệ Răng Hàm Mặt: Nhiễm khuẩn vùng hàm mặt thường là nhiễm khuẩn hỗn hợp cầu khuẩn Gram dương hiếu khí và vi khuẩn kỵ khí (như Peptostreptococcus, Prevotella, Fusobacterium). Kiểm soát ổ nhiễm tại chỗ (rạch dẫn lưu áp-xe, điều trị nội nha, nhổ răng nguyên nhân) luôn là nền tảng; kháng sinh (như amoxicillin ± clavulanate, metronidazole phối hợp) chỉ đóng vai trò hỗ trợ khi có lan rộng hoặc biểu hiện toàn thân.",
        "Bệnh nhân được kê đơn Metronidazole (hoặc cephalosporin có nhóm MTT như cefotetan, cefoperazone) phải được dặn tuyệt đối kiêng rượu bia vì thuốc gây phản ứng giống disulfiram (đỏ bừng mặt, nôn dữ dội, nhức đầu, tụt huyết áp).",
        "Tetracycline gắn không hồi phục vào mô canxi hóa đang phát triển gây xỉn màu men - ngà răng vĩnh viễn và chậm phát triển xương, do đó chống chỉ định ở phụ nữ mang thai và trẻ em dưới 8 tuổi; khi uống phải cách xa sữa, thuốc kháng acid hoặc viên sắt/canxi.",
        "Không dùng Moxifloxacin để điều trị nhiễm khuẩn đường tiết niệu vì thuốc chuyển hóa chủ yếu qua gan/mật, nồng độ đạt được trong nước tiểu thấp; ngược lại Ceftazidime bao phủ Pseudomonas rất tốt nhưng yếu trên cầu khuẩn Gram dương hơn Ceftriaxone.",
        "Clindamycin từng dùng phổ biến cho bệnh nhân dị ứng penicillin trong nha khoa nhưng cần cân nhắc rất kỹ lợi ích - nguy cơ vì đây là một trong những kháng sinh có tỷ lệ gây viêm đại tràng giả mạc do Clostridioides difficile cao nhất."
      ],
      "flashcards": [
        {
          "id": "duocly-01-fc01",
          "front": "Ba chỉ số PK/PD cốt lõi của kháng sinh và nhóm thuốc đại diện tương ứng là gì?",
          "back": "1) T > MIC (≥ 40–70% khoảng liều): nhóm β-lactam.\n2) Cmax / MIC (≥ 8–10): nhóm Aminoglycoside.\n3) AUC0-24 / MIC (≥ 400 với MRSA): Vancomycin (và Fluoroquinolone, Linezolid).",
          "tag": "PK/PD"
        },
        {
          "id": "duocly-01-fc02",
          "front": "Hai vi khuẩn Gram dương quan trọng nào mà mọi Cephalosporin thông thường (thế hệ 1–4) đều KHÔNG có hiệu lực đáng tin cậy?",
          "back": "Enterococcus spp. và Listeria monocytogenes (ngoài ra thế hệ 1–4 cũng không trị được MRSA; chỉ thế hệ 5 là Ceftaroline mới gắn được PBP2a của MRSA).",
          "tag": "Phổ tác dụng"
        },
        {
          "id": "duocly-01-fc03",
          "front": "Điểm khác biệt lớn nhất về phổ kháng khuẩn của Ertapenem so với Meropenem và Imipenem là gì?",
          "back": "Ertapenem KHÔNG có hoạt tính đáng tin cậy trên Pseudomonas aeruginosa và Acinetobacter baumannii (dù vẫn bao phủ tốt Enterobacterales sinh ESBL).",
          "tag": "Phổ tác dụng"
        },
        {
          "id": "duocly-01-fc04",
          "front": "Vì sao Aminoglycoside hoàn toàn không có tác dụng trên vi khuẩn kỵ khí?",
          "back": "Quá trình vận chuyển chủ động Aminoglycoside qua màng tế bào vi khuẩn vào tới ribosome 30S phụ thuộc năng lượng từ chuỗi hô hấp hiếu khí (cần oxy).",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-01-fc05",
          "front": "Sự khác biệt về chỉ định giữa Vancomycin đường tiêm tĩnh mạch và Vancomycin đường uống là gì?",
          "back": "Vancomycin tĩnh mạch điều trị nhiễm khuẩn Gram dương nặng toàn thân (như MRSA). Vancomycin uống hầu như không hấp thu qua ruột nên chỉ dùng tại chỗ điều trị viêm đại tràng do Clostridioides difficile.",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-01-fc06",
          "front": "Độc tính huyết học và tương tác thần kinh đặc trưng cần giám sát khi dùng Linezolid kéo dài (> 2 tuần) là gì?",
          "back": "Giảm tiểu cầu / ức chế tủy xương và nguy cơ hội chứng serotonin (do Linezolid có hoạt tính ức chế MAO yếu khi phối hợp với SSRI/SNRI/tramadol).",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-01-fc07",
          "front": "Trong nhóm Macrolide, hoạt chất nào ít gây tương tác ức chế enzym CYP3A4 nhất?",
          "back": "Azithromycin ít ức chế CYP3A4 hơn rõ rệt so với Erythromycin và Clarithromycin (tuy nhiên cả nhóm vẫn cần lưu ý nguy cơ kéo dài khoảng QT).",
          "tag": "Tương tác thuốc"
        },
        {
          "id": "duocly-01-fc08",
          "front": "Cơ chế phối hợp hiệp đồng của Co-trimoxazole (Trimethoprim + Sulfamethoxazole) là gì?",
          "back": "Ức chế nối tiếp 2 bước tổng hợp acid tetrahydrofolic của vi khuẩn: Sulfamethoxazole đối kháng PABA ức chế dihydropteroate synthase; Trimethoprim ức chế dihydrofolate reductase.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-01-fc09",
          "front": "Phân loại kháng sinh AWaRe của Tổ chức Y tế Thế giới (WHO) gồm 3 nhóm nào và ý nghĩa của từng nhóm?",
          "back": "Access (ưu tiên đầu tay, phổ hẹp, ít gây kháng), Watch (nguy cơ kháng thuốc cao hơn, cần giám sát chỉ định) và Reserve (thuốc dự trữ cuối cùng cho vi khuẩn đa kháng).",
          "tag": "Lâm sàng & RHM"
        }
      ],
      "questions": [
        {
          "id": "duocly-01-q01",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Chỉ số dược động học/dược lực học (PK/PD) nào giữ vai trò quyết định nhất đối với hiệu quả diệt khuẩn của nhóm kháng sinh β-lactam?",
          "options": [
            "Thời gian nồng độ thuốc tự do vượt trên MIC (T > MIC)",
            "Tỷ số diện tích dưới đường cong 24 giờ trên MIC (AUC24 / MIC)",
            "Tỷ số giữa nồng độ đỉnh trong huyết tương và MIC (Cmax / MIC)",
            "Thời gian kéo dài tác dụng hậu kháng sinh sau liều đơn (PAE)"
          ],
          "answerIndex": 0,
          "explanation": "Kháng sinh nhóm β-lactam có đặc tính diệt khuẩn phụ thuộc thời gian; hiệu quả tối ưu khi thời gian nồng độ thuốc tự do vượt trên MIC (T > MIC) đạt ít nhất 40–70% khoảng cách giữa các liều."
        },
        {
          "id": "duocly-01-q02",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Kháng sinh cephalosporin nào sau đây gắn được vào PBP2a để có hoạt tính lâm sàng trên tụ cầu vàng kháng methicillin (MRSA) nhưng không bao phủ Pseudomonas aeruginosa?",
          "options": [
            "Cefoxitin nhóm cephamycin có hoạt tính kỵ khí",
            "Ceftaroline thế hệ 5 dùng đường tiêm tĩnh mạch",
            "Cefepime thế hệ 4 dùng đường tiêm tĩnh mạch",
            "Ceftazidime thế hệ 3 dùng đường tiêm tĩnh mạch"
          ],
          "answerIndex": 1,
          "explanation": "Ceftaroline là cephalosporin thế hệ 5 có khả năng gắn vào PBP2a bị biến đổi nên có hiệu lực với MRSA, tuy nhiên thuốc không bao phủ được Pseudomonas aeruginosa (khác với ceftazidime và cefepime)."
        },
        {
          "id": "duocly-01-q03",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Khi so sánh các kháng sinh trong nhóm carbapenem, đặc điểm nào sau đây là giới hạn phổ quan trọng cần lưu ý của ertapenem?",
          "options": [
            "Không có hoạt tính trên các cầu khuẩn Gram dương hiếu khí",
            "Không có hoạt tính trên các vi khuẩn đường ruột sinh men ESBL",
            "Không có hoạt tính trên nhóm vi khuẩn kỵ khí trong ổ bụng",
            "Không có hoạt tính đáng tin cậy trên Pseudomonas và Acinetobacter"
          ],
          "answerIndex": 3,
          "explanation": "Theo bài giảng, ertapenem có phổ rộng bao phủ nhiều vi khuẩn sinh ESBL và kỵ khí nhưng không có hoạt tính đáng tin cậy đối với Pseudomonas aeruginosa và Acinetobacter baumannii."
        },
        {
          "id": "duocly-01-q04",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Nhóm kháng sinh nào sau đây tác động bằng cách gắn vào tiểu đơn vị 30S của ribosome gây đọc sai mã mRNA dẫn đến tác dụng diệt khuẩn phụ thuộc nồng độ?",
          "options": [
            "Nhóm Oxazolidinone (như linezolid đường uống)",
            "Nhóm Tetracycline (như doxycycline, tetracycline)",
            "Nhóm Macrolide (như clarithromycin, azithromycin)",
            "Nhóm Aminoglycoside (như gentamicin, amikacin)"
          ],
          "answerIndex": 3,
          "explanation": "Aminoglycoside gắn không hồi phục vào tiểu đơn vị 30S và gây đọc sai trình tự mRNA nên có tác dụng diệt khuẩn phụ thuộc nồng độ (Cmax/MIC), khác với tetracycline cũng gắn 30S nhưng chủ yếu kìm khuẩn."
        },
        {
          "id": "duocly-01-q05",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Kháng sinh aztreonam thuộc nhóm monobactam có đặc điểm phổ kháng khuẩn nào sau đây?",
          "options": [
            "Bao phủ đồng đều cả cầu khuẩn Gram dương, trực khuẩn Gram âm và kỵ khí",
            "Chủ yếu tác dụng trên cầu khuẩn Gram dương đa kháng gồm MRSA và VRE",
            "Tác dụng chọn lọc trên vi khuẩn kỵ khí bắt buộc ở khoang miệng và ổ bụng",
            "Chủ yếu tác dụng trên trực khuẩn Gram âm hiếu khí gồm cả Pseudomonas nhạy"
          ],
          "answerIndex": 3,
          "explanation": "Aztreonam (monobactam) chỉ tác động chọn lọc trên vi khuẩn Gram âm hiếu khí (bao gồm Pseudomonas nhạy cảm) và hoàn toàn không có tác dụng trên vi khuẩn Gram dương hay vi khuẩn kỵ khí."
        },
        {
          "id": "duocly-01-q06",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Vì sao kháng sinh moxifloxacin (nhóm fluoroquinolone) không được lựa chọn để điều trị nhiễm khuẩn đường tiết niệu?",
          "options": [
            "Vì thuốc không hấp thu được qua đường tiêu hóa khi dùng dạng viên uống",
            "Vì thuốc chỉ ức chế topoisomerase IV mà không ức chế được DNA gyrase",
            "Vì thuốc thải trừ qua thận thấp nên không đạt nồng độ hiệu quả tại đường niệu",
            "Vì thuốc bị bất hoạt hoàn toàn trong môi trường pH acid của nước tiểu"
          ],
          "answerIndex": 2,
          "explanation": "Moxifloxacin là fluoroquinolone hô hấp chuyển hóa chủ yếu ngoài thận nên nồng độ thuốc có hoạt tính trong nước tiểu thấp, không phù hợp điều trị nhiễm khuẩn tiết niệu (khác với ciprofloxacin và levofloxacin)."
        },
        {
          "id": "duocly-01-q07",
          "type": "concept",
          "difficulty": "hard",
          "stem": "Khi kê đơn rifampicin trong phác đồ phối hợp điều trị bệnh lao, bác sĩ cần cảnh báo trước cho người bệnh về đặc điểm dược lý và tương tác nào sau đây?",
          "options": [
            "Thuốc ức chế mạnh CYP3A4 làm tăng độc tính các thuốc dùng kèm và gây xanh tím",
            "Thuốc chỉ hấp thu khi tiêm tĩnh mạch chậm và thường gây hội chứng đỏ bừng mặt",
            "Thuốc cảm ứng mạnh enzym CYP450 gây giảm nồng độ nhiều thuốc và làm dịch tiết màu cam đỏ",
            "Thuốc thải hoàn toàn qua thận gây tinh thể niệu và làm nước tiểu có màu xanh lá"
          ],
          "answerIndex": 2,
          "explanation": "Rifampicin ức chế ARN polymerase phụ thuộc ADN, là chất cảm ứng mạnh hệ enzym CYP450 ở gan (làm giảm nồng độ nhiều thuốc dùng kèm), có nguy cơ độc gan và làm nước tiểu, mồ hôi, nước mắt chuyển màu cam đỏ lành tính."
        },
        {
          "id": "duocly-01-q08",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 35 tuổi sau rạch dẫn lưu áp-xe quanh chóp răng được kê đơn phối hợp amoxicillin và metronidazole đường uống trong 5 ngày. Tư vấn an toàn nào sau đây là bắt buộc đối với metronidazole?",
          "options": [
            "Kiêng tuyệt đối rượu bia trong và ngay sau đợt thuốc để tránh phản ứng giống disulfiram",
            "Uống thuốc ngay sau khi uống sữa tươi để giảm kích ứng niêm mạc thực quản",
            "Dùng kèm thuốc nhuận tràng thẩm thấu để phòng ngừa biến chứng táo bón kéo dài",
            "Phơi nắng sáng mỗi ngày tối thiểu 30 phút để tránh giảm chuyển hóa vitamin D"
          ],
          "answerIndex": 0,
          "explanation": "Metronidazole gây vị kim loại trong miệng và gây phản ứng giống disulfiram (đỏ bừng mặt, buồn nôn, nôn ói dữ dội, nhức đầu) nếu người bệnh uống rượu bia trong thời gian điều trị."
        },
        {
          "id": "duocly-01-q09",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nữ 74 tuổi đang dùng prednisolone dài ngày do viêm khớp dạng thấp, nay xuất hiện viêm bể thận cấp. Nếu bác sĩ cân nhắc dùng ciprofloxacin, biến chứng cơ xương khớp đặc trưng nào có nguy cơ tăng cao ở bệnh nhân này?",
          "options": [
            "Viêm gân và đứt gân gót (gân Achilles)",
            "Hoại tử vô mạch chỏm xương đùi cấp tính",
            "Nhuộm màu vàng nâu vĩnh viễn men răng",
            "Co cứng cơ vân toàn thân kèm sốt ác tính"
          ],
          "answerIndex": 0,
          "explanation": "Fluoroquinolone có tác dụng không mong muốn nghiêm trọng là gây viêm gân và đứt gân (đặc biệt gân gót Achilles); nguy cơ này tăng rõ rệt ở người cao tuổi (> 60 tuổi) và người đang sử dụng corticosteroid."
        },
        {
          "id": "duocly-01-q10",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nam 62 tuổi nhiễm khuẩn huyết do MRSA được truyền tĩnh mạch vancomycin. Hai mươi phút sau khi bắt đầu truyền nhanh, bệnh nhân đỏ bừng vùng mặt cổ, ngứa nhiều và huyết áp giảm nhẹ nhưng không co thắt phế quản. Xử trí và theo dõi dược lý nào phù hợp với vancomycin ở bệnh nhân này?",
          "options": [
            "Tiếp tục giữ nguyên tốc độ truyền nhanh và phối hợp thêm gentamicin kéo dài để bảo vệ ống thận",
            "Chẩn đoán sốc phản vệ qua IgE bắt buộc ngừng vĩnh viễn mọi glycopeptide và chuyển sang aztreonam",
            "Nhận diện phản ứng liên quan tốc độ truyền (hội chứng red man) và theo dõi chỉ số AUC/MIC cùng chức năng thận",
            "Chuyển ngay sang uống vancomycin viên nang để tiếp tục điều trị nhiễm khuẩn huyết MRSA"
          ],
          "answerIndex": 2,
          "explanation": "Truyền nhanh vancomycin gây giải phóng histamin trực tiếp tạo hội chứng 'red man' (đỏ bừng mặt cổ, ngứa, tụt áp). Vancomycin uống không hấp thu nên không trị được nhiễm khuẩn huyết; với nhiễm MRSA nặng cần truyền chậm đúng quy chuẩn, theo dõi chức năng thận và giám sát phơi nhiễm qua AUC/MIC (mục tiêu ≥ 400)."
        },
        {
          "id": "duocly-01-q11",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nữ 48 tuổi đang điều trị trầm cảm bằng escitalopram (nhóm SSRI), nhập viện vì viêm mô tế bào sâu do cầu khuẩn ruột kháng vancomycin (VRE) và được chỉ định dùng linezolid đường uống trong 3 tuần. Hai nguy cơ an toàn đặc trưng nào cần được giám sát chặt chẽ nhất?",
          "options": [
            "Tăng kali máu nặng do chẹn kênh ống góp và đứt gân gót hai bên đột ngột",
            "Giảm tiểu cầu do ức chế tủy xương và hội chứng serotonin do tương tác thuốc",
            "Độc tính ốc tai không hồi phục và kết tủa sỏi mật giả trên siêu âm bụng",
            "Hội chứng trẻ xám do thiếu enzym liên hợp và xỉn màu men răng vĩnh viễn"
          ],
          "answerIndex": 1,
          "explanation": "Linezolid dùng kéo dài (> 2 tuần) thường gây giảm tiểu cầu/ức chế tủy xương cần theo dõi công thức máu; đồng thời linezolid có tính ức chế MAO nên khi dùng chung với SSRI (escitalopram) có nguy cơ khởi phát hội chứng serotonin."
        },
        {
          "id": "duocly-01-q12",
          "type": "clinical",
          "difficulty": "easy",
          "stem": "Bệnh nhân nam 55 tuổi nhập viện vì viêm phổi nặng, đã được lấy máu và đờm nuôi cấy trước khi dùng kháng sinh phổ rộng đường tĩnh mạch. Sau 48–72 giờ, bệnh nhân hết sốt, huyết động ổn định, ăn uống tốt và kháng sinh đồ trả về vi khuẩn nhạy cảm với amoxicillin. Bước xử trí nào đúng nguyên tắc quản lý kháng sinh (AMS)?",
          "options": [
            "Phối hợp thêm một kháng sinh nhóm carbapenem để rút ngắn một nửa thời gian nằm viện",
            "Thực hiện thu hẹp phổ (xuống thang) và chuyển sang kháng sinh đường uống phù hợp theo kháng sinh đồ",
            "Giữ nguyên kháng sinh tĩnh mạch phổ rộng đủ 14 ngày để phòng ngừa tái nhiễm tại bệnh viện",
            "Ngừng toàn bộ kháng sinh ngay lập tức vì triệu chứng sốt của người bệnh đã thuyên giảm"
          ],
          "answerIndex": 1,
          "explanation": "Theo nguyên tắc AMS, mốc 48–72 giờ là thời điểm bắt buộc đánh giá lại đáp ứng lâm sàng và kết quả vi sinh để thu hẹp phổ kháng sinh (de-escalation) và chuyển từ đường tĩnh mạch sang đường uống khi bệnh nhân ổn định, hấp thu tiêu hóa tốt."
        }
      ]
    },
    {
      "id": "duocly-02",
      "title": "Thuốc kháng nấm",
      "sourceFiles": [
        {
          "name": "Dược lý thuốc kháng nấm 2026.pdf",
          "driveId": "1MGzhVS3CePKq0snchtNpS_QuA-aUYtxU"
        }
      ],
      "objectives": [
        "Phân biệt được 3 nhóm nấm gây bệnh thường gặp (nấm men, nấm sợi, nấm lưỡng hình) và 4 đích tác dụng phân tử của thuốc kháng nấm.",
        "So sánh được cơ chế, phổ kháng nấm, đặc tính dược động học và độc tính của nhóm polyene, azole và echinocandin.",
        "Trình bày được vai trò, giới hạn chỉ định và độc tính của flucytosine, terbinafine và griseofulvin.",
        "Giải thích được tương tác thuốc qua hệ CYP450 và chỉ định giám sát nồng độ thuốc trong máu (TDM) đối với nhóm azole.",
        "Vận dụng được nguyên tắc lựa chọn thuốc kháng nấm theo vị trí nhiễm (niêm mạc miệng/thực quản, da móng, xâm lấn) và tác nhân (Candida, Aspergillus, Cryptococcus, Mucorales)."
      ],
      "overview": "Tế bào nấm là sinh vật nhân thực nhưng khác tế bào người ở thành tế bào giàu β-glucan/chitin và màng tế bào chứa ergosterol thay vì cholesterol — đây chính là các đích tác động chọn lọc của thuốc kháng nấm. Không có một thuốc kháng nấm nào phù hợp cho mọi loài nấm và mọi vị trí ổ nhiễm: cùng nhóm azole nhưng phổ tác dụng, độ hấp thu, khả năng thấm dịch não tủy và tương tác CYP450 khác biệt rất xa. Trong Răng Hàm Mặt và nội khoa, nắm vững ranh giới giữa thuốc dùng tại chỗ (như nystatin cho nấm Candida miệng) và thuốc toàn thân (fluconazole, echinocandin, voriconazole, amphotericin B) giúp điều trị trúng đích và tránh độc tính nặng.",
      "sections": [
        {
          "heading": "1. Ba nhóm nấm gây bệnh và 4 đích tác dụng cốt lõi",
          "bullets": [
            "Ba nhóm nấm gây bệnh ở người: (1) Nấm men (Candida, Cryptococcus); (2) Nấm sợi / nấm mốc (Aspergillus, nấm da dermatophytes, Mucorales); (3) Nấm lưỡng hình (Histoplasma, Blastomyces).",
            "Phân tầng lâm sàng theo vị trí nhiễm: Nhiễm nấm nông/da - tóc - móng (chủ yếu dermatophytes và một số Candida; ưu tiên tại chỗ, trừ nấm móng/nấm tóc thường cần thuốc uống); Nhiễm nấm niêm mạc (miệng, thực quản, âm đạo — chủ yếu Candida; nấm miệng nhẹ dùng tại chỗ, còn nấm thực quản bắt buộc điều trị toàn thân); Nhiễm nấm xâm lấn/toàn thân (máu, phổi, hệ thần kinh trung ương ở người suy giảm miễn dịch/ICU — cần chẩn đoán nhanh và điều trị toàn thân).",
            "Bốn đích tác dụng phân tử của thuốc kháng nấm: (1) Màng tế bào – ergosterol: nhóm Polyene (amphotericin B, nystatin) gắn trực tiếp ergosterol tạo lỗ rò rỉ màng; nhóm Azole ức chế enzym lanosterol 14α-demethylase (CYP51) làm giảm tổng hợp ergosterol; (2) Thành tế bào – β-glucan: nhóm Echinocandin ức chế enzym β-(1,3)-D-glucan synthase; (3) Tổng hợp acid nucleic nội bào: Flucytosine chuyển hóa trong tế bào nấm thành chất ức chế tổng hợp ADN/ARN; (4) Giai đoạn sterol sớm hoặc phân bào: Terbinafine (nhóm allylamine) ức chế squalene epoxidase gây tích lũy squalene độc cho nấm; Griseofulvin gắn vi ống ức chế thoi phân bào."
          ],
          "table": {
            "headers": [
              "Nhóm thuốc kháng nấm",
              "Đích & Cơ chế phân tử",
              "Hoạt chất đại diện & Vai trò tiêu biểu"
            ],
            "rows": [
              [
                "Polyene",
                "Gắn trực tiếp ergosterol màng tế bào nấm → tạo lỗ gây rò rỉ ion nội bào",
                "Amphotericin B (IV: nấm xâm lấn nặng); Nystatin (tại chỗ: Candida miệng, da, âm đạo)"
              ],
              [
                "Azole (Triazole)",
                "Ức chế lanosterol 14α-demethylase (CYP51) → ngăn tổng hợp ergosterol",
                "Fluconazole, Itraconazole, Voriconazole, Posaconazole, Isavuconazole"
              ],
              [
                "Echinocandin",
                "Ức chế β-(1,3)-D-glucan synthase → phá vỡ thành tế bào nấm",
                "Caspofungin, Micafungin, Anidulafungin (IV: lựa chọn đầu tay nhiễm Candida máu/xâm lấn)"
              ],
              [
                "Pyrimidine (Flucytosine)",
                "Chuyển hóa nội bào nấm thành chất ức chế tổng hợp ADN/ARN và protein",
                "Flucytosine (phối hợp Amphotericin B tấn công viêm màng não do Cryptococcus)"
              ],
              [
                "Allylamine & Khác",
                "Terbinafine: ức chế squalene epoxidase; Griseofulvin: ức chế vi ống/phân bào",
                "Điều trị nấm da, tóc, móng (dermatophytes); không dùng cho Candida xâm lấn"
              ]
            ]
          }
        },
        {
          "heading": "2. Nhóm Polyene (Amphotericin B, Nystatin) và Echinocandin",
          "bullets": [
            "Amphotericin B dùng đường truyền tĩnh mạch cho các nhiễm nấm xâm lấn nặng phổ rộng (bao gồm cả Mucormycosis, Cryptococcus nặng, Aspergillus khi không dùng được azole). Các chế phẩm lipid/liposomal ít độc thận hơn rõ rệt so với dạng cổ điển amphotericin B deoxycholate, nhưng dược động học khác nhau nên tuyệt đối KHÔNG tự quy đổi hoặc hoán đổi liều giữa các chế phẩm.",
            "Độc tính đặc trưng của Amphotericin B: (1) Phản ứng liên quan truyền (sốt, rét run, tụt huyết áp, khó thở); (2) Độc tính thận làm tăng creatinine/giảm eGFR kèm rối loạn điện giải điển hình là hạ K⁺ và hạ Mg²⁺ máu (dễ gây loạn nhịp); (3) Thiếu máu khi dùng kéo dài. Bắt buộc kiểm tra và theo dõi định kỳ creatinine, K⁺, Mg²⁺, công thức máu và rà soát các thuốc độc thận dùng kèm.",
            "Nystatin hấp thu qua đường tiêu hóa rất kém nên hoàn toàn không dùng cho nhiễm nấm xâm lấn; chỉ dùng tại chỗ (hỗn dịch rơ/ngậm miệng, viên đặt, kem bôi) điều trị nhiễm Candida da và niêm mạc.",
            "Echinocandin (caspofungin, micafungin, anidulafungin) chỉ dùng đường tĩnh mạch, dung nạp tốt (ADR chủ yếu là tăng men gan nhẹ hoặc phản ứng truyền). Thuốc là lựa chọn ban đầu cho nhiễm Candida máu (candidemia) và Candida xâm lấn ở nhiều bệnh nhân nặng (kể cả chủng kháng azole); có thể xuống thang sang fluconazole uống khi bệnh nhân ổn định và chủng nấm nhạy cảm. Giới hạn: Echinocandin phân bố kém vào dịch não tủy (CNS) và nước tiểu, và không khuyến cáo đơn trị đầu tay cho aspergillosis xâm lấn."
          ]
        },
        {
          "heading": "3. Nhóm Azole: Khác biệt quyết định về phổ, dược động học, tương tác và TDM",
          "bullets": [
            "Fluconazole: sinh khả dụng đường uống rất cao, hấp thu ít phụ thuộc thức ăn hay pH dạ dày, thấm tốt vào dịch não tủy và thải trừ chủ yếu qua thận (cần chỉnh liều khi suy thận, đạt nồng độ cao trong nước tiểu). Hiệu quả trên Candida nhạy cảm và giai đoạn củng cố/duy trì viêm màng não do Cryptococcus, nhưng KHÔNG có tác dụng đáng tin cậy trên Aspergillus. Ức chế CYP2C19 và một số CYP khác.",
            "Itraconazole: mở rộng phổ sang một số nấm mốc và nấm lưỡng hình. Sinh khả dụng khác biệt lớn giữa dạng viên nang và dung dịch uống: dạng viên nang cần thức ăn và môi trường acid dạ dày để hấp thu (thuốc PPI/kháng H2 làm giảm mạnh hấp thu nang). Ức chế mạnh CYP3A4, gây độc gan và có nguy cơ gây phù/làm nặng suy tim sung huyết.",
            "Voriconazole: thuốc lựa chọn chính hàng đầu điều trị aspergillosis xâm lấn (theo IDSA), nhưng cảnh báo quan trọng là voriconazole KHÔNG bao phủ được nấm Mucorales (gây bệnh mucormycosis). Chuyển hóa phức tạp qua CYP2C19, CYP2C9, CYP3A4 nên nồng độ huyết tương biến thiên rất lớn giữa các cá thể → thường khuyến cáo giám sát nồng độ thuốc trong máu (TDM). ADR đặc trưng gồm rối loạn thị giác thoáng qua, ảo giác, nhạy cảm ánh sáng/phản ứng da, độc gan và kéo dài khoảng QT.",
            "Posaconazole và Isavuconazole: Posaconazole bao phủ nhiều nấm mốc (dạng viên giải phóng chậm hấp thu ổn định hơn hỗn dịch uống; cân nhắc TDM khi nghi kém hấp thu). Isavuconazole có hoạt tính trên cả aspergillosis xâm lấn lẫn mucormycosis, và có đặc điểm độc đáo là có thể làm RÚT NGẮN khoảng QT (ngược với đa số azole khác gây kéo dài QT).",
            "Tương tác thuốc của Azole: Các chất cảm ứng enzym mạnh như rifampicin làm giảm vọt nồng độ azole gây thất bại điều trị; ngược lại azole ức chế CYP3A4/CYP2C19 làm tăng độc tính nhiều thuốc phối hợp (thuốc ức chế miễn dịch, statin, warfarin, thuốc kéo dài QT)."
          ],
          "table": {
            "headers": [
              "Hoạt chất Azole",
              "Phổ lâm sàng cốt lõi",
              "Đặc điểm Dược động học & TDM",
              "ADR & Tương tác nổi bật"
            ],
            "rows": [
              [
                "Fluconazole",
                "Candida nhạy cảm, Cryptococcus; KHÔNG phủ Aspergillus",
                "Uống hấp thu cao, không cần acid; thấm tốt DNT; thải chính qua thận",
                "Ức chế CYP2C19; độc gan, kéo dài QT hiếm gặp"
              ],
              [
                "Itraconazole",
                "Nấm da/móng, nấm lưỡng hình, một số nấm mốc",
                "Viên nang cần thức ăn & pH acid dạ dày; chuyển hóa qua gan",
                "Ức chế mạnh CYP3A4; nguy cơ làm nặng suy tim, độc gan"
              ],
              [
                "Voriconazole",
                "Lựa chọn số 1 Aspergillosis xâm lấn; KHÔNG phủ Mucorales",
                "Biến thiên lớn qua CYP2C19/2C9/3A4 → khuyến cáo làm TDM",
                "Rối loạn thị giác, ảo giác, nhạy cảm ánh sáng, độc gan, kéo dài QT"
              ],
              [
                "Posaconazole",
                "Dự phòng/điều trị nhiều nấm mốc xâm lấn",
                "Viên giải phóng chậm hấp thu ổn định hơn hỗn dịch; TDM khi cần",
                "Độc gan, kéo dài QT, tương tác CYP3A4"
              ],
              [
                "Isavuconazole",
                "Aspergillosis xâm lấn và cả Mucormycosis",
                "Triazole phổ rộng, hấp thu ổn định hơn",
                "Có thể RÚT NGẮN khoảng QT (khác các azole khác); vẫn cần theo dõi gan"
              ]
            ]
          }
        },
        {
          "heading": "4. Flucytosine, thuốc trị nấm da (Terbinafine, Griseofulvin) và chiến lược theo tác nhân",
          "bullets": [
            "Flucytosine thải trừ qua thận (phải chỉnh liều khi suy thận), gây ức chế tủy xương (giảm bạch cầu, tiểu cầu) và độc gan. Không bao giờ dùng flucytosine đơn độc vì nấm kháng thuốc rất nhanh; vai trò kinh điển là phối hợp cùng Amphotericin B trong giai đoạn tấn công viêm màng não do Cryptococcus (sau đó chuyển sang fluconazole củng cố/duy trì, đồng thời kiểm soát áp lực nội sọ).",
            "Terbinafine (ức chế squalene epoxidase) và Griseofulvin (ức chế phân bào, tích lũy vào mô keratin mới hình thành, tăng hấp thu khi uống cùng bữa ăn giàu chất béo, gây cảm ứng enzym và nhạy cảm ánh sáng) chỉ dùng điều trị nấm da/tóc/móng do dermatophytes (terbinafine uống ưu thế trong nấm móng); tuyệt đối không dùng cho nấm xâm lấn hay nhiễm Candida hệ thống.",
            "Chiến lược thực hành theo tác nhân: Với Candida thực quản phải dùng thuốc toàn thân (như fluconazole); với Candidemia ưu tiên echinocandin ban đầu, rút/kiểm soát ổ nhiễm và cấy máu lặp lại; với Candiduria không triệu chứng không điều trị kháng nấm thường quy; với Mucormycosis phải nhận diện sớm để dùng Amphotericin B dạng lipid hoặc Isavuconazole kết hợp cắt lọc ngoại khoa (không dùng voriconazole)."
          ]
        }
      ],
      "clinicalPearls": [
        "Liên hệ Răng Hàm Mặt: Nhiễm nấm Candida niêm mạc miệng (tưa miệng ở người đeo hàm giả, khô miệng, dùng corticoid hít hoặc kháng sinh kéo dài) mức độ nhẹ - vừa đáp ứng tốt với Nystatin ngậm/rơ tại chỗ vì thuốc không hấp thu toàn thân; nếu lan xuống thực quản (nuốt đau, nuốt nghẹn) hoặc suy giảm miễn dịch nặng, bắt buộc dùng thuốc toàn thân như Fluconazole.",
        "Cạm bẫy phổ kháng nấm rất hay hỏi thi: Fluconazole KHÔNG trị được Aspergillus; Voriconazole là thuốc đầu tay trị Aspergillus nhưng KHÔNG trị được Mucorales (Mucormycosis — nấm xâm lấn xoang-hốc mắt-não ở bệnh nhân đái tháo đường nhiễm toan ceton phải dùng Amphotericin B lipid hoặc Isavuconazole).",
        "Bệnh nhân uống viên nang Itraconazole đang dùng kèm thuốc ức chế bơm proton (omeprazole) sẽ bị giảm hấp thu nghiêm trọng do thiếu môi trường acid dạ dày; đồng thời phải tránh dùng itraconazole ở bệnh nhân suy tim tâm thu.",
        "Echinocandin là trụ cột điều trị nhiễm Candida máu ở ICU nhưng không thấm đủ vào dịch não tủy và nước tiểu, nên không dùng để điều trị viêm màng não do nấm hay nhiễm nấm đường tiết niệu đơn thuần.",
        "Trong khi fluconazole, voriconazole, posaconazole có nguy cơ kéo dài khoảng QT, Isavuconazole lại là ngoại lệ đặc biệt trong nhóm azole vì có thể gây rút ngắn khoảng QT."
      ],
      "flashcards": [
        {
          "id": "duocly-02-fc01",
          "front": "Sự khác biệt cơ chế tác dụng trên ergosterol giữa nhóm Polyene và nhóm Azole là gì?",
          "back": "Polyene (Amphotericin B, Nystatin) gắn trực tiếp vào ergosterol có sẵn trên màng tạo lỗ rò rỉ ion; Azole ức chế enzym lanosterol 14α-demethylase (CYP51) làm ngừng tổng hợp ergosterol.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-02-fc02",
          "front": "Vì sao Nystatin chỉ dùng cho nhiễm nấm Candida da và niêm mạc miệng/tiêu hóa/âm đạo mà không dùng cho nhiễm nấm xâm lấn?",
          "back": "Vì Nystatin hầu như không hấp thu qua đường tiêu hóa/da niêm mạc và quá độc nếu dùng đường tiêm toàn thân.",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-02-fc03",
          "front": "Hai rối loạn điện giải điển hình nhất cần theo dõi sát khi truyền tĩnh mạch Amphotericin B là gì?",
          "back": "Hạ kali máu (K⁺) và hạ magie máu (Mg²⁺) do tổn thương ống thận (kèm tăng creatinine, thiếu máu và sốt/rét run khi truyền).",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-02-fc04",
          "front": "Cơ chế tác dụng của nhóm Echinocandin (caspofungin, micafungin, anidulafungin) là gì?",
          "back": "Ức chế enzym β-(1,3)-D-glucan synthase, làm gián đoạn tổng hợp thành tế bào nấm (đặc biệt hiệu quả trên Candida xâm lấn).",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-02-fc05",
          "front": "Thuốc lựa chọn hàng đầu điều trị Aspergillosis xâm lấn theo IDSA là gì và ADR thần kinh - thị giác đặc trưng của thuốc đó?",
          "back": "Voriconazole. ADR đặc trưng: rối loạn thị giác thoáng qua (nhìn mờ, thay đổi nhận cảm màu/ánh sáng), ảo giác, nhạy cảm ánh sáng, độc gan và kéo dài QT.",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-02-fc06",
          "front": "Vì sao Flucytosine không bao giờ được dùng đơn độc trong điều trị viêm màng não do Cryptococcus?",
          "back": "Vì dùng đơn độc vi khuẩn nấm phát sinh kháng thuốc rất nhanh; phải phối hợp với Amphotericin B ở giai đoạn tấn công (và theo dõi ức chế tủy xương, chỉnh liều theo thận).",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-02-fc07",
          "front": "Cơ chế tác dụng của Terbinafine trong điều trị nấm móng và nấm da (dermatophytes) là gì?",
          "back": "Thuộc nhóm allylamine, ức chế enzym squalene epoxidase làm giảm ergosterol và gây tích lũy squalene độc cho tế bào nấm.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-02-fc08",
          "front": "Những thuốc kháng nấm nhóm Azole nào thường được cân nhắc giám sát nồng độ thuốc trong máu (TDM) và vì sao?",
          "back": "Voriconazole, Itraconazole và một số chế phẩm Posaconazole, do hấp thu hoặc chuyển hóa qua CYP biến thiên lớn, nhiều tương tác thuốc và cửa sổ hiệu quả - độc tính cần kiểm soát.",
          "tag": "PK/PD"
        },
        {
          "id": "duocly-02-fc09",
          "front": "Thuốc kháng nấm nào có hiệu lực trên cả Aspergillus lẫn nấm Mucorales (Mucormycosis) và có đặc tính rút ngắn khoảng QT?",
          "back": "Isavuconazole (bên cạnh Amphotericin B dạng lipid cũng là thuốc chủ lực điều trị Mucormycosis).",
          "tag": "Phổ tác dụng"
        }
      ],
      "questions": [
        {
          "id": "duocly-02-q01",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Nhóm thuốc kháng nấm echinocandin (caspofungin, micafungin, anidulafungin) phát huy tác dụng thông qua cơ chế phân tử nào sau đây?",
          "options": [
            "Ức chế enzym lanosterol 14α-demethylase ngăn sinh tổng hợp ergosterol",
            "Phá vỡ cấu trúc vi ống của thoi vô sắc làm ngừng quá trình phân bào nấm",
            "Ức chế enzym β-(1,3)-D-glucan synthase làm tổn thương thành tế bào nấm",
            "Gắn trực tiếp vào phân tử ergosterol tạo các lỗ thủng làm rò rỉ màng nấm"
          ],
          "answerIndex": 2,
          "explanation": "Echinocandin ức chế đặc hiệu enzym β-(1,3)-D-glucan synthase tại thành tế bào nấm, trong khi polyene gắn ergosterol, azole ức chế CYP51 (14α-demethylase) và griseofulvin tác động lên vi ống phân bào."
        },
        {
          "id": "duocly-02-q02",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Khi so sánh đặc tính dược động học của fluconazole với các thuốc khác trong nhóm azole, phát biểu nào sau đây là chính xác?",
          "options": [
            "Không hấp thu qua đường tiêu hóa nên chỉ dùng tại chỗ trị nấm niêm mạc miệng",
            "Sinh khả dụng uống cao, thấm tốt vào dịch não tủy và thải trừ chủ yếu qua thận",
            "Chuyển hóa hoàn toàn qua mật nên không cần lưu ý liều ở người suy thận nặng",
            "Bắt buộc phải uống cùng bữa ăn nhiều dầu mỡ và dịch vị acid mới hấp thu được"
          ],
          "answerIndex": 1,
          "explanation": "Fluconazole hấp thu đường uống rất tốt (ít phụ thuộc thức ăn và pH dạ dày), thấm tốt vào dịch não tủy và thải trừ chủ yếu qua thận dưới dạng còn hoạt tính nên cần chỉnh liều khi suy thận."
        },
        {
          "id": "duocly-02-q03",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Độc tính thận và rối loạn điện giải điển hình nhất cần theo dõi định kỳ ở bệnh nhân đang truyền tĩnh mạch amphotericin B là gì?",
          "options": [
            "Đái tháo nhạt do trung ương kèm tăng phospho máu cấp tính",
            "Tăng kali máu và tăng canxi máu kèm kiềm chuyển hóa nặng",
            "Hạ natri máu do pha loãng và tăng magie máu mức độ nguy hiểm",
            "Tăng creatinine huyết thanh kèm hạ kali máu và hạ magie máu"
          ],
          "answerIndex": 3,
          "explanation": "Amphotericin B gây độc ống thận dẫn đến tăng creatinine/giảm eGFR và mất điện giải qua thận gây hạ K⁺ và hạ Mg²⁺ máu đáng kể (có thể thúc đẩy loạn nhịp tim), kèm thiếu máu và phản ứng sốt rét run khi truyền."
        },
        {
          "id": "duocly-02-q04",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Thuốc kháng nấm nào sau đây tác động bằng cách ức chế enzym squalene epoxidase và đặc biệt hiệu quả khi dùng đường uống điều trị nấm móng do dermatophytes?",
          "options": [
            "Flucytosine dạng viên uống",
            "Nystatin dạng hỗn dịch uống",
            "Terbinafine nhóm allylamine",
            "Caspofungin truyền tĩnh mạch"
          ],
          "answerIndex": 2,
          "explanation": "Terbinafine thuộc nhóm allylamine, ức chế squalene epoxidase làm giảm ergosterol và tích lũy squalene gây độc cho dermatophytes, là thuốc uống chủ lực trong điều trị nấm móng."
        },
        {
          "id": "duocly-02-q05",
          "type": "concept",
          "difficulty": "hard",
          "stem": "Đặc điểm điện tâm đồ nào giúp phân biệt isavuconazole với phần lớn các thuốc kháng nấm nhóm triazole khác (như voriconazole, posaconazole, fluconazole)?",
          "options": [
            "Isavuconazole kích phát rung nhĩ đáp ứng thất nhanh ở mọi người bệnh trẻ",
            "Isavuconazole luôn gây block nhĩ - thất cấp III ngay từ liều nạp đầu tiên",
            "Isavuconazole gây chênh lên đoạn ST lan tỏa giống nhồi máu cơ tim cấp",
            "Isavuconazole có thể làm rút ngắn khoảng QT thay vì gây kéo dài khoảng QT"
          ],
          "answerIndex": 3,
          "explanation": "Theo bài giảng, đa số các azole (fluconazole, voriconazole, posaconazole) có nguy cơ kéo dài khoảng QT, riêng isavuconazole có thể làm rút ngắn khoảng QT (và có phổ phủ cả Aspergillus lẫn Mucormycosis)."
        },
        {
          "id": "duocly-02-q06",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Trong phác đồ điều trị giai đoạn tấn công viêm màng não do Cryptococcus, flucytosine thường được phối hợp cùng amphotericin B. Lưu ý an toàn quan trọng nhất đối với flucytosine là gì?",
          "options": [
            "Thuốc hoàn toàn không qua được hàng rào máu não nên phải tiêm trực tiếp vào tủy sống",
            "Phải chỉnh liều theo chức năng thận và theo dõi công thức máu vì nguy cơ ức chế tủy xương",
            "Có thể chuyển sang dùng flucytosine đơn độc ngay ngày thứ hai để tránh độc thận",
            "Thuốc chỉ hấp thu được khi uống lúc đói kèm thuốc kháng acid nhóm ức chế bơm proton"
          ],
          "answerIndex": 1,
          "explanation": "Flucytosine không được dùng đơn độc vì kháng thuốc xuất hiện nhanh; thuốc thải trừ qua thận nên khi suy thận (hoặc khi thận bị ảnh hưởng bởi amphotericin B dùng kèm) thuốc dễ tích lũy gây ức chế tủy xương và độc gan."
        },
        {
          "id": "duocly-02-q07",
          "type": "clinical",
          "difficulty": "easy",
          "stem": "Bệnh nhân nữ 68 tuổi đeo hàm giả toàn hàm tháo lắp, đến khám Răng Hàm Mặt vì mảng trắng dễ bóc trên niêm mạc vòm miệng và lưỡi nghi nấm Candida miệng mức độ nhẹ, không nuốt đau, không suy giảm miễn dịch. Lựa chọn thuốc tại chỗ nào sau đây phù hợp và ít phơi nhiễm toàn thân nhất?",
          "options": [
            "Caspofungin truyền tĩnh mạch chậm mỗi ngày tại phòng khám",
            "Nystatin dạng hỗn dịch ngậm/rơ niêm mạc miệng tại chỗ",
            "Griseofulvin uống cùng bữa ăn giàu chất béo trong 2 tuần",
            "Terbinafine đường uống kéo dài 6 tuần liên tục sau bữa ăn"
          ],
          "answerIndex": 1,
          "explanation": "Nystatin gắn sterol màng nấm Candida nhưng hầu như không hấp thu qua niêm mạc và đường tiêu hóa, rất an toàn và hiệu quả để điều trị tại chỗ nấm Candida niêm mạc miệng nhẹ."
        },
        {
          "id": "duocly-02-q08",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 45 tuổi nhiễm HIV có CD4 thấp, xuất hiện mảng trắng khoang miệng lan xuống họng kèm nuốt đau và nuốt nghẹn dữ dội, nội soi chẩn đoán viêm thực quản do Candida. Hướng điều trị kháng nấm nào đúng nguyên tắc bài giảng?",
          "options": [
            "Bắt buộc điều trị kháng nấm toàn thân (như fluconazole uống hoặc tĩnh mạch)",
            "Dùng griseofulvin đường uống để thuốc tích lũy bền vững vào lớp biểu mô thực quản",
            "Không cần dùng thuốc kháng nấm nếu cấy máu ngoại vi chưa mọc nấm Candida",
            "Chỉ súc miệng bằng hỗn dịch nystatin vì thuốc sẽ tráng dọc toàn bộ thực quản"
          ],
          "answerIndex": 0,
          "explanation": "Khác với nấm miệng nhẹ có thể dùng thuốc tại chỗ, nhiễm Candida thực quản bắt buộc phải điều trị bằng thuốc kháng nấm có tác dụng toàn thân (điển hình là fluconazole)."
        },
        {
          "id": "duocly-02-q09",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nam 54 tuổi giảm bạch cầu hạt nặng sau hóa trị, sốt kéo dài và chụp CT ngực có tổn thương phổi điển hình của nhiễm nấm Aspergillus xâm lấn. Bác sĩ khởi trị thuốc lựa chọn đầu tay theo IDSA, sau 4 ngày bệnh nhân than nhìn mờ, chói sáng và thấy lóe màu bất thường. Thuốc bệnh nhân đang dùng và bước quản lý phù hợp là gì?",
          "options": [
            "Voriconazole; cần kiểm tra tương tác thuốc, chức năng gan và giám sát nồng độ thuốc trong máu (TDM)",
            "Micafungin; cần chuyển ngay sang đường uống vì dạng tĩnh mạch gây độc thần kinh thị giác",
            "Terbinafine; cần bổ sung vitamin A liều cao để phục hồi sắc tố võng mạc mắt tức thì",
            "Fluconazole; cần tăng gấp đôi liều uống vì thuốc thấm kém qua mô nhu mô phổi bị viêm"
          ],
          "answerIndex": 0,
          "explanation": "Voriconazole là thuốc lựa chọn hàng đầu điều trị aspergillosis xâm lấn theo IDSA. Rối loạn thị giác (nhìn mờ, thay đổi ánh sáng/màu sắc) và ảo giác là ADR đặc trưng của voriconazole; do dược động học biến thiên lớn qua CYP2C19 nên cần rà soát tương tác và thực hiện TDM."
        },
        {
          "id": "duocly-02-q10",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nam 63 tuổi có tiền sử suy tim phân suất tống máu giảm và trào ngược dạ dày thực quản đang dùng omeprazole liều cao, được kê đơn viên nang itraconazole điều trị nấm. Hai vấn đề dược lý lâm sàng nào cần cảnh báo ngay trên đơn thuốc này?",
          "options": [
            "Omeprazole làm giảm hấp thu viên nang itraconazole (do giảm acid) và itraconazole có nguy cơ làm nặng suy tim",
            "Omeprazole làm tăng vọt hấp thu viên nang itraconazole và thuốc gây rút ngắn khoảng QT",
            "Itraconazole bị thải hoàn toàn qua thận nên gây kết tinh sỏi niệu khi dùng chung với omeprazole",
            "Itraconazole cảm ứng mạnh CYP3A4 làm mất hoàn toàn tác dụng của mọi thuốc điều trị suy tim"
          ],
          "answerIndex": 0,
          "explanation": "Dạng viên nang itraconazole cần thức ăn và môi trường pH acid dạ dày để hòa tan hấp thu, nên PPI (omeprazole) làm giảm hấp thu đáng kể. Ngoài ra, itraconazole ức chế mạnh CYP3A4 và có nguy cơ gây phù, làm nặng tình trạng suy tim."
        },
        {
          "id": "duocly-02-q11",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nữ 60 tuổi nằm khoa Hồi sức tích cực (ICU) vì sốc nhiễm khuẩn từ catheter tĩnh mạch trung tâm, kết quả cấy máu mọc nấm Candida (chưa có định danh loài và kháng nấm đồ). Chiến lược điều trị kháng nấm ban đầu nào phù hợp nhất?",
          "options": [
            "Khởi trị bằng terbinafine đường uống phối hợp griseofulvin để bao phủ toàn diện nấm men trong máu",
            "Cho uống hỗn dịch nystatin liều cao qua ống thông dạ dày và giữ nguyên catheter tĩnh mạch",
            "Khởi trị bằng một thuốc nhóm echinocandin đường tĩnh mạch kết hợp kiểm soát nguồn nhiễm và cấy máu theo dõi",
            "Trì hoãn mọi thuốc kháng nấm cho đến khi có đầy đủ kết quả kháng nấm đồ sau 5 ngày"
          ],
          "answerIndex": 2,
          "explanation": "Ở bệnh nhân ICU sốc nhiễm khuẩn có candidemia, nhóm echinocandin (caspofungin, micafungin, anidulafungin) đường tĩnh mạch là lựa chọn ban đầu ưu tiên vì hoạt tính diệt Candida rộng (kể cả chủng kháng azole), đi kèm kiểm soát ổ nhiễm và cấy máu theo dõi theo IDSA."
        },
        {
          "id": "duocly-02-q12",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân đái tháo đường kiểm soát kém vào viện vì viêm xoang hàm - hốc mắt hoại tử đen tiến triển nhanh, soi tươi sinh thiết mô thấy sợi nấm rộng không vách ngăn nghi ngờ Mucormycosis (nấm bộ Mucorales). Phác đồ kháng nấm nào có hiệu lực trên tác nhân này?",
          "options": [
            "Voriconazole đường tĩnh mạch đơn trị liệu liều cao",
            "Caspofungin đơn trị liệu đường tĩnh mạch kéo dài",
            "Fluconazole truyền tĩnh mạch kết hợp nystatin tại chỗ",
            "Amphotericin B dạng lipid hoặc isavuconazole toàn thân"
          ],
          "answerIndex": 3,
          "explanation": "Cảnh báo quan trọng trong bài giảng: fluconazole và kể cả voriconazole đều KHÔNG bao phủ được Mucorales. Khi nghi ngờ mucormycosis (rất hay gặp ở vùng mũi xoang - hàm mặt - hốc mắt trên cơ địa ĐTĐ/suy giảm miễn dịch), phải dùng Amphotericin B dạng lipid hoặc Isavuconazole kết hợp cắt lọc ngoại khoa và kiểm soát bệnh nền."
        }
      ]
    },
    {
      "id": "duocly-03",
      "title": "Thuốc tác dụng lên hệ thần kinh thực vật",
      "sourceFiles": [
        {
          "name": "Dược lý thuốc thần kinh thực vật 2026.pdf",
          "driveId": "1_swMM_m1EBu1jDnudKnfNHQ5EC-4EIhq"
        }
      ],
      "objectives": [
        "Mô tả được tổ chức dẫn truyền, chất trung gian hóa học (ACh, NA) và ngoại lệ giải phẫu kinh điển của hệ thần kinh tự chủ.",
        "Phân biệt được vị trí, protein G bắt cặp và đáp ứng cơ quan đích của các receptor cholinergic (Nn, Nm, M1–M3) và adrenergic (α1, α2, β1–β3).",
        "Phân tích được cơ chế, chỉ định, chống chỉ định và độc tính của thuốc cường/kháng muscarinic và thuốc ức chế acetylcholinesterase (AChE).",
        "So sánh được dược lý lâm sàng của các thuốc chủ vận và đối kháng α, β-adrenergic.",
        "Vận dụng được nguyên tắc xử trí dược lý trong sốc phản vệ, ngộ độc phospho hữu cơ, hen phế quản, bí tiểu và tăng huyết áp."
      ],
      "overview": "Hệ thần kinh thực vật (thần kinh tự chủ) gồm nhánh giao cảm và phó giao cảm phối hợp điều hòa nội môi tự động của tim mạch, hô hấp, tiêu hóa, tiết niệu và tuyến ngoại tiết. Nắm vững bản đồ receptor (M1–M3, Nn, Nm, α1, α2, β1–β3) và cơ chế kết thúc tín hiệu tại khe synap (AChE đối với acetylcholine; tái thu hồi qua NET đối với noradrenaline) cho phép dự đoán chính xác cả tác dụng điều trị lẫn tác dụng không mong muốn của thuốc, đặc biệt trong các cấp cứu sinh tử như sốc phản vệ hay ngộ độc thuốc trừ sâu phospho hữu cơ.",
      "sections": [
        {
          "heading": "1. Nền tảng dẫn truyền và bản đồ Receptor hệ thần kinh tự chủ",
          "bullets": [
            "Cấu trúc đường ly tâm tự chủ: Mọi sợi tiền hạch (cả giao cảm lẫn phó giao cảm) đều giải phóng acetylcholine (ACh) kích thích receptor nicotinic Nn (kênh ion khử cực nhanh) tại hạch tự chủ và tủy thượng thận (tủy thượng thận là hạch giao cảm biến đổi tiết chủ yếu adrenaline vào máu). Lưu ý: Receptor Nm nằm ở bản vận động cơ vân, không phải ở hạch tự chủ.",
            "Sợi hậu hạch: Phó giao cảm giải phóng ACh lên receptor muscarinic (M). Giao cảm đa số giải phóng noradrenaline (NA) lên receptor α, β; NGOẠI LỆ KINH ĐIỂN là sợi giao cảm hậu hạch chi phối tuyến mồ hôi giải phóng ACh lên receptor muscarinic.",
            "Sinh tổng hợp & kết thúc tín hiệu: ACh tổng hợp từ choline + acetyl-CoA, bị thủy phân cực nhanh tại khe synap bởi enzym acetylcholinesterase (AChE). NA tổng hợp theo chuỗi Tyrosine → L-DOPA → Dopamine → NA, kết thúc tín hiệu chủ yếu nhờ bơm tái thu hồi tiền synap (NET), phần còn lại chuyển hóa qua MAO và COMT.",
            "Hệ receptor Muscarinic: M1 (Gq — TKTW, hạch, dạ dày); M2 (Gi — tim: giảm nhịp xoang, giảm dẫn truyền nhĩ - thất); M3 (Gq — co cơ trơn phế quản/tiêu hóa/detrusor bàng quang, co cơ vòng đồng tử + điều tiết nhìn gần, tăng tiết tuyến nước bọt/mồ hôi/phế quản; trên nội mô mạch máu giải phóng NO gây giãn mạch).",
            "Hệ receptor Adrenergic: α1 (Gq — co mạch tăng sức cản ngoại vi, giãn đồng tử do co cơ tia mống mắt, co cơ thắt bàng quang); α2 (Gi — tiền synap giảm phóng thích NA; tại TKTW làm giảm xung giao cảm ly tâm gây hạ huyết áp); β1 (Gs — tim: tăng nhịp, tăng sức co bóp, tăng dẫn truyền; thận: tăng tiết renin); β2 (Gs — giãn phế quản, giãn mạch cơ vân, giãn tử cung, tăng phân giải glycogen, gây run cơ và đưa K⁺ vào trong tế bào gây hạ K⁺ máu); β3 (Gs — giãn cơ detrusor bàng quang, phân giải mô mỡ). Lưu ý: Tính chọn lọc receptor chỉ mang tính tương đối và giảm dần khi tăng liều."
          ],
          "table": {
            "headers": [
              "Receptor (Protein G)",
              "Vị trí chủ yếu",
              "Đáp ứng sinh lý / dược lý cốt lõi"
            ],
            "rows": [
              [
                "M2 (Gi) & M3 (Gq)",
                "M2: Tim; M3: Cơ trơn, tuyến ngoại tiết, mắt, nội mô",
                "M2: chậm nhịp, giảm dẫn truyền AV. M3: co phế quản, tăng nhu động ruột, co detrusor, co đồng tử, tăng tiết nước bọt/đờm"
              ],
              [
                "Nn & Nm (Kênh ion)",
                "Nn: Hạch tự chủ, tủy thượng thận; Nm: Bản vận động cơ vân",
                "Khử cực nhanh màng sau synap; kích thích kéo dài tại Nm có thể gây block khử cực"
              ],
              [
                "α1 (Gq) & α2 (Gi)",
                "α1: Cơ trơn mạch, cơ tia mống mắt, cổ bàng quang; α2: Tiền synap, TKTW",
                "α1: co mạch tăng HA, giãn đồng tử, co cơ thắt niệu đạo. α2: giảm giải phóng NA, giảm trương lực giao cảm trung ương"
              ],
              [
                "β1 (Gs), β2 (Gs), β3 (Gs)",
                "β1: Tim, tế bào cận cầu thận; β2: Phế quản, tử cung, cơ vân; β3: Detrusor, mô mỡ",
                "β1: tăng nhịp/co bóp, tăng renin. β2: giãn phế quản, giãn tử cung, run tay, hạ K⁺ máu. β3: giãn bàng quang"
              ]
            ]
          }
        },
        {
          "heading": "2. Thuốc tác động lên hệ Cholinergic và xử trí ngộ độc Phospho hữu cơ",
          "bullets": [
            "Chủ vận muscarinic trực tiếp: Bethanechol kích thích cơ detrusor trị bí tiểu cơ năng KHÔNG do tắc nghẽn cơ học (chống chỉ định tuyệt đối khi tắc nghẽn đường tiểu/tiêu hóa cơ học, thận trọng ở hen/COPD, loét dạ dày, nhịp chậm); Pilocarpine và Cevimeline kích thích tăng tiết nước bọt/nước mắt điều trị khô miệng (xerostomia) và dùng trong nhãn khoa. Hội chứng cường cholinergic nhớ bằng 3 chữ: 'Ướt – Co thắt – Chậm' (tăng tiết đờm dãi/nước mắt/mồ hôi, co đồng tử, co thắt phế quản, đau quặn tiêu chảy, nhịp chậm).",
            "Đối kháng muscarinic (hủy phó giao cảm): Atropine (tăng nhịp tim trong nhịp chậm xoang có triệu chứng, giảm tiết, giải độc muscarinic); Scopolamine (qua hàng rào máu não, dự phòng say tàu xe); Ipratropium, Tiotropium (dạng hít giãn phế quản trong COPD/hen); Oxybutynin, Tolterodine (trị bàng quang tăng hoạt); Tropicamide (nhỏ mắt giãn đồng tử tác dụng ngắn). ADR kiểu kháng cholinergic: khô miệng, nhìn mờ/giãn đồng tử, táo bón, bí tiểu, nhịp nhanh và lú lẫn/mê sảng ở người cao tuổi (cẩn trọng cộng gộp 'gánh nặng kháng cholinergic' với kháng histamin H1 thế hệ 1, TCA, thuốc chống loạn thần; chống chỉ định/thận trọng trong glaucoma góc đóng và phì đại tiền liệt tuyến).",
            "Thuốc ức chế AChE có hồi phục: Neostigmine và Pyridostigmine (amin bậc 4 không qua hàng rào máu não; pyridostigmine tác dụng dài hơn dùng duy trì bệnh nhược cơ, neostigmine dùng trị nhược cơ và hóa giải giãn cơ không khử cực); Physostigmine (amin bậc 3 qua được hàng rào máu não, chỉ dùng chọn lọc chuyên khoa trong ngộ độc kháng muscarinic nặng); Donepezil, Rivastigmine, Galantamine (điều trị triệu chứng nhận thức trong bệnh Alzheimer, không làm khỏi bệnh).",
            "Ngộ độc phospho hữu cơ (ức chế AChE không hồi phục): Tích lũy ACh ồ ạt gây cả hội chứng muscarinic (co đồng tử, tăng tiết phế quản, co thắt phế quản, nhịp chậm, tiêu chảy), hội chứng nicotinic (rung giật cơ, yếu liệt cơ hô hấp) và TKTW (co giật, hôn mê). Nguyên tắc cấp cứu: (1) Bảo hộ nhân viên, cởi bỏ quần áo và khử nhiễm da, đảm bảo đường thở/hô hấp trước tiên; (2) Atropine tĩnh mạch chuẩn độ liều theo đáp ứng lâm sàng (mục tiêu làm khô dịch tiết phế quản, cải thiện thông khí — lưu ý atropine chỉ chặn receptor M, không phục hồi yếu cơ nicotinic); (3) Pralidoxime (oxime) dùng sớm để tái hoạt hóa AChE trước khi xảy ra hiện tượng 'aging' (lão hóa liên kết); (4) Benzodiazepine kiểm soát co giật."
          ]
        },
        {
          "heading": "3. Thuốc cường Adrenergic và thuốc vận mạch cấp cứu",
          "bullets": [
            "Adrenaline (epinephrine — kích thích α1, β1, β2): Thuốc đầu tay cứu mạng trong SỐC PHẢN VỆ (tiêm bắp mặt trước - bên đùi ngay lập tức; α1 co mạch nâng huyết áp và giảm phù nề niêm mạc đường thở, β1 hỗ trợ tim, β2 giãn phế quản và ổn định dưỡng bào; kháng histamin và corticoid KHÔNG bao giờ thay thế được adrenaline!). Cũng dùng trong ngừng tuần hoàn và phối hợp thuốc tê.",
            "Noradrenaline (α1 mạnh, β1 vừa; ít β2): Co mạch nâng sức cản ngoại vi mạnh, là thuốc vận mạch hàng đầu trong sốc nhiễm khuẩn dưới theo dõi huyết động (lưu ý nguy cơ thiếu máu chi/hoại tử nếu thoát mạch). Dobutamine (ưu thế β1): Tăng sức co bóp cơ tim trong suy tim/sốc tim cung lượng thấp. Dopamine: Tác dụng phụ thuộc liều nhưng biến thiên và dễ gây loạn nhịp; hiện KHÔNG khuyến cáo dùng 'dopamine liều thấp' thường quy để bảo vệ thận.",
            "Chủ vận chọn lọc: α1 (Phenylephrine chống ngạt mũi/nâng áp; Midodrine trị hạ huyết áp tư thế); α2 trung ương (Clonidine, Guanfacine, Methyldopa giảm xung giao cảm — methyldopa có vai trò an toàn trong THA thai kỳ); β2 (Salbutamol tác dụng ngắn cắt cơn hen, ADR gây run tay, nhịp nhanh, hạ K⁺ máu; Salmeterol, Formoterol tác dụng dài — tuyệt đối KHÔNG dùng salmeterol đơn độc không kèm ICS trong hen phế quản!); β3 (Mirabegron trị bàng quang tăng hoạt).",
            "Cường giao cảm gián tiếp: Ephedrine (tăng giải phóng NA + chủ vận trực tiếp), Amphetamine (nguy cơ lạm dụng), Cocaine (ức chế tái thu hồi NA qua NET gây co mạch vành, tăng huyết áp, loạn nhịp, co giật). Tương tác cực kỳ nguy hiểm gây cơn tăng huyết áp kịch phát khi gặp thuốc ức chế MAO (MAOI)."
          ]
        },
        {
          "heading": "4. Thuốc chẹn α-adrenergic và chẹn β-adrenergic",
          "bullets": [
            "Chẹn α-adrenergic: Prazosin, Doxazosin, Terazosin chẹn chọn lọc α1 gây giãn mạch và giãn cổ bàng quang/tuyến tiền liệt, nhưng không phải thuốc hạ áp đầu tay thường quy và dễ gây hạ huyết áp tư thế / ngất liều đầu (dặn bệnh nhân đứng dậy từ từ). Tamsulosin, Alfuzosin chọn lọc tương đối α1A ở đường tiểu dưới (trị triệu chứng BPH, ít hạ áp hơn). Phentolamine chẹn không chọn lọc α1/α2, dùng xử trí thoát mạch catecholamine (như thoát mạch noradrenaline) hoặc cơn tăng huyết áp do u tủy thượng thận (pheochromocytoma).",
            "Chẹn β-adrenergic: Giảm nhịp tim, giảm sức co bóp, giảm tiết renin và giảm nhu cầu oxy cơ tim. Gồm nhóm không chọn lọc β1/β2 (Propranolol — trị đau thắt ngực, loạn nhịp, triệu chứng cường giáp, run vô căn, dự phòng migraine), nhóm ưu tiên chọn lọc β1 tương đối (Metoprolol, Bisoprolol — an toàn hơn cho phổi nhưng mất tính chọn lọc khi dùng liều cao) và nhóm chẹn cả β lẫn α1 (Carvedilol, Labetalol — carvedilol có bằng chứng giảm tử vong trong suy tim phân suất tống máu giảm).",
            "Nguyên tắc an toàn sống còn khi dùng chẹn β: (1) Chẹn β2 gây co thắt phế quản nặng ở bệnh nhân hen (tránh propranolol); (2) Chống chỉ định khi nhịp chậm nặng, block nhĩ - thất chưa đặt máy tạo nhịp, sốc tim hoặc suy tim mất bù cấp; (3) Có thể che lấp triệu chứng giao cảm (nhịp nhanh, run tay) của cơn hạ đường huyết ở người đái tháo đường; (4) KHÔNG ngừng thuốc đột ngột sau thời gian dùng dài vì hiện tượng điều hòa lên receptor gây nhịp nhanh bật lại, cơn đau thắt ngực hoặc nhồi máu cơ tim; (5) Tránh phối hợp tùy tiện với verapamil/diltiazem vì nguy cơ vô tâm thu/block AV nặng."
          ],
          "table": {
            "headers": [
              "Nhóm thuốc",
              "Hoạt chất tiêu biểu",
              "Chỉ định nổi bật",
              "Chống chỉ định & Cảnh báo an toàn"
            ],
            "rows": [
              [
                "Cường Muscarinic & Kháng AChE",
                "Pilocarpine, Bethanechol, Neostigmine, Pyridostigmine",
                "Khô miệng (Pilocarpine); bí tiểu cơ năng (Bethanechol); nhược cơ (Pyridostigmine)",
                "Cấm dùng khi tắc ruột/tắc đường tiểu cơ học; thận trọng hen, loét tiêu hóa, nhịp chậm"
              ],
              [
                "Kháng Muscarinic",
                "Atropine, Ipratropium, Tiotropium, Oxybutynin",
                "Nhịp chậm, ngộ độc phospho hữu cơ (Atropine); COPD (Tiotropium); Bàng quang tăng hoạt",
                "Khô miệng, bí tiểu, táo bón, mê sảng người già; tránh ở glaucoma góc đóng, BPH"
              ],
              [
                "Chẹn α-adrenergic",
                "Prazosin, Tamsulosin (α1A), Phentolamine (α1+α2)",
                "Triệu chứng đường tiểu dưới do BPH (Tamsulosin); thoát mạch vận mạch, u tủy thượng thận (Phentolamine)",
                "Hạ huyết áp tư thế liều đầu (Prazosin/Doxazosin) → nguy cơ té ngã"
              ],
              [
                "Chẹn β-adrenergic",
                "Propranolol (β1+β2), Bisoprolol/Metoprolol (β1), Carvedilol (α1+β)",
                "Đau thắt ngực, sau NMCT, suy tim HFrEF ổn định, loạn nhịp, cường giáp",
                "Co thắt phế quản (hen), block AV, suy tim mất bù cấp, che dấu hạ đường huyết, cấm ngừng đột ngột"
              ]
            ]
          }
        }
      ],
      "clinicalPearls": [
        "Liên hệ Răng Hàm Mặt: Khô miệng (xerostomia) làm tăng mạnh nguy cơ sâu răng cổ răng và nhiễm nấm Candida miệng — đây là tác dụng phụ kinh điển của các thuốc có hoạt tính kháng muscarinic (atropine, oxybutynin, kháng histamin H1 thế hệ 1, chống trầm cảm 3 vòng). Ngược lại, Pilocarpine hoặc Cevimeline (chủ vận muscarinic M3) được dùng để kích thích tiết nước bọt ở bệnh nhân khô miệng sau xạ trị vùng đầu cổ hoặc hội chứng Sjögren.",
        "Trong sốc phản vệ xảy ra trên ghế nha khoa (do kháng sinh hoặc thuốc tê), Adrenaline tiêm bắp mặt trước - bên đùi là thuốc duy nhất cứu mạng hàng đầu; tuyệt đối không trì hoãn tiêm adrenaline để chờ tiêm corticoid hay kháng histamin.",
        "Ngoại lệ giải phẫu cực kỳ hay bẫy trong đề thi: Tuyến mồ hôi được chi phối bởi hệ thần kinh GIAO CẢM nhưng sợi hậu hạch lại tiết ACETYLCHOLINE tác động lên receptor muscarinic (vì vậy ngộ độc kháng muscarinic làm da khô nóng, còn ngộ độc phospho hữu cơ gây vã mồ hôi đầm đìa).",
        "Trong ngộ độc phospho hữu cơ, Atropine chỉ đối kháng cạnh tranh tại receptor Muscarinic (giúp khô phổi, hết co thắt phế quản, tăng nhịp tim) chứ KHÔNG giải quyết được liệt cơ hô hấp do kích thích quá mức receptor Nicotinic Nm — vai trò tái hoạt hóa enzym AChE ở cả synap nicotinic thuộc về Pralidoxime (dùng sớm trước hiện tượng aging).",
        "Bệnh nhân đái tháo đường dùng thuốc chẹn β (đặc biệt propranolol) khi bị hạ đường huyết sẽ bị che lấp dấu hiệu nhịp tim nhanh và run tay, nhưng dấu hiệu VÃ MỒ HÔI vẫn còn nguyên vẹn (vì tuyến mồ hôi tiết ACh qua receptor M, không bị chẹn β ngăn cản!)."
      ],
      "flashcards": [
        {
          "id": "duocly-03-fc01",
          "front": "Ngoại lệ kinh điển về chất dẫn truyền thần kinh của sợi hậu hạch giao cảm tại tuyến mồ hôi là gì?",
          "back": "Đa số sợi hậu hạch giao cảm tiết Noradrenaline, nhưng sợi hậu hạch giao cảm chi phối tuyến mồ hôi lại tiết Acetylcholine (ACh) tác động lên receptor Muscarinic.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-03-fc02",
          "front": "Phân biệt vị trí giải phẫu của receptor Nicotinic Nn và Nicotinic Nm?",
          "back": "Nn nằm tại hạch tự chủ (cả giao cảm và phó giao cảm) và tủy thượng thận; Nm nằm tại bản vận động cơ vân (khớp thần kinh - cơ).",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-03-fc03",
          "front": "Vì sao chủ vận receptor α2 trung ương (như Clonidine, Methyldopa) lại gây HẠ huyết áp thay vì tăng huyết áp?",
          "back": "Kích thích α2 (bắt cặp Gi) ở trung tâm vận mạch hành não làm giảm luồng xung giao cảm ly tâm ra ngoại vi và giảm phóng thích noradrenaline tiền synap.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-03-fc04",
          "front": "Trong sốc phản vệ, Adrenaline tiêm bắp phát huy tác dụng cứu mạng qua những receptor nào?",
          "back": "α1: co mạch nâng huyết áp, giảm phù nề niêm mạc thanh quản.\nβ1: tăng nhịp và sức co bóp cơ tim.\nβ2: giãn cơ trơn phế quản và giảm giải phóng chất trung gian từ dưỡng bào.",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-03-fc05",
          "front": "Vai trò bổ trợ nhau của Atropine và Pralidoxime trong cấp cứu ngộ độc thuốc trừ sâu phospho hữu cơ là gì?",
          "back": "Atropine đối kháng cạnh tranh tại receptor Muscarinic (giảm tiết dịch phế quản, chống co thắt phế quản, chống nhịp chậm). Pralidoxime tái hoạt hóa enzym AChE trước khi 'aging', giúp phục hồi cả dẫn truyền thần kinh - cơ Nicotinic.",
          "tag": "Chất giải độc"
        },
        {
          "id": "duocly-03-fc06",
          "front": "Ba tác dụng không mong muốn điển hình khi dùng thuốc chủ vận β2 (như Salbutamol) liều cao là gì?",
          "back": "Run cơ vân (run đầu ngón tay), nhịp tim nhanh và hạ kali máu (do kích thích β2 thúc đẩy đưa K⁺ từ máu vào trong tế bào).",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-03-fc07",
          "front": "Vì sao không được dùng Salmeterol (LABA) đơn độc trong điều trị bệnh hen phế quản?",
          "back": "Dùng LABA đơn độc không kiểm soát được nền viêm đường thở và làm tăng nguy cơ cơn hen nặng/tử vong; trong hen bắt buộc phải phối hợp với corticosteroid dạng hít (ICS).",
          "tag": "Chống chỉ định"
        },
        {
          "id": "duocly-03-fc08",
          "front": "Ưu điểm lâm sàng của Tamsulosin so với Prazosin trong điều trị triệu chứng đường tiểu dưới do phì đại lành tính tuyến tiền liệt (BPH) là gì?",
          "back": "Tamsulosin chọn lọc tương đối trên phân nhóm α1A ở cơ trơn cổ bàng quang và tiền liệt tuyến nên ít gây hạ huyết áp tư thế đứng hơn Prazosin.",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-03-fc09",
          "front": "Thuốc chẹn α không chọn lọc nào được dùng để xử trí hoại tử mô do thoát mạch Noradrenaline hoặc cơn tăng huyết áp do u tủy thượng thận?",
          "back": "Phentolamine (đối kháng thuận nghịch cả α1 và α2).",
          "tag": "Chất giải độc"
        },
        {
          "id": "duocly-03-fc10",
          "front": "Vì sao tuyệt đối không được ngừng đột ngột thuốc chẹn β-adrenergic sau thời gian điều trị kéo dài?",
          "back": "Vì dùng kéo dài gây tăng mật độ (up-regulation) receptor β; ngừng đột ngột làm hệ giao cảm kích thích quá mức gây nhịp nhanh bật lại, cơn đau thắt ngực nặng hoặc nhồi máu cơ tim.",
          "tag": "Độc tính & ADR"
        }
      ],
      "questions": [
        {
          "id": "duocly-03-q01",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Trong cấu trúc giải phẫu – chức năng của hệ thần kinh tự chủ, chất dẫn truyền thần kinh và loại receptor nào đảm nhận truyền tín hiệu tại TẤT CẢ các hạch giao cảm và hạch phó giao cảm?",
          "options": [
            "Acetylcholine tác động lên receptor nicotinic Nn",
            "Acetylcholine tác động lên receptor nicotinic Nm",
            "Noradrenaline tác động lên receptor adrenergic α1",
            "Acetylcholine tác động lên receptor muscarinic M2"
          ],
          "answerIndex": 0,
          "explanation": "Mọi sợi tiền hạch của cả hai nhánh giao cảm và phó giao cảm đều giải phóng acetylcholine tác động lên receptor kênh ion nicotinic Nn tại hạch tự chủ (còn Nm nằm ở bản vận động cơ vân)."
        },
        {
          "id": "duocly-03-q02",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Kích thích receptor muscarinic M3 (bắt cặp protein Gq) tại các cơ quan đích sẽ tạo ra tập hợp đáp ứng sinh lý nào sau đây?",
          "options": [
            "Co đồng tử, co cơ trơn phế quản, tăng tiết tuyến ngoại tiết và co cơ detrusor",
            "Tăng nhịp tim, tăng tốc độ dẫn truyền nút nhĩ - thất và tăng tiết renin",
            "Co mạch ngoại vi mạnh, co cơ thắt cổ bàng quang và giảm tiết nước bọt",
            "Giãn đồng tử, giãn cơ trơn phế quản và giảm nhu động đường tiêu hóa"
          ],
          "answerIndex": 0,
          "explanation": "Receptor M3 (Gq) khi hoạt hóa gây co cơ vòng đồng tử (co đồng tử) và cơ thể mi (nhìn gần), co cơ trơn phế quản, tăng tiết nước bọt/mồ hôi/dịch tiêu hóa, tăng nhu động ruột và co cơ detrusor bàng quang hỗ trợ tiểu tiện."
        },
        {
          "id": "duocly-03-q03",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Tín hiệu dẫn truyền của noradrenaline (NA) tại khe synap giao cảm được chấm dứt chủ yếu nhờ cơ chế sinh lý nào?",
          "options": [
            "Khuếch tán thụ động toàn bộ qua màng sau synap vào nhân tế bào cơ trơn",
            "Gắn kết bất hoạt không hồi phục với albumin lưu hành trong huyết tương",
            "Thủy phân cực nhanh ngay tại khe synap bởi enzym acetylcholinesterase",
            "Tái thu hồi chủ động quay trở lại đầu tận neuron tiền synap qua bơm NET"
          ],
          "answerIndex": 3,
          "explanation": "Khác với ACh bị thủy phân tức thì bởi AChE tại khe synap, noradrenaline kết thúc tín hiệu chủ yếu nhờ quá trình tái thu hồi tiền synap qua chất vận chuyển NET (cocaine ức chế bơm này gây cường giao cảm mạnh)."
        },
        {
          "id": "duocly-03-q04",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Thuốc nào sau đây là chất chủ vận chọn lọc trên receptor β3-adrenergic giúp làm giãn cơ trơn detrusor để điều trị hội chứng bàng quang tăng hoạt?",
          "options": [
            "Dobutamine truyền tĩnh mạch",
            "Bethanechol đường uống",
            "Mirabegron đường uống",
            "Midodrine đường uống"
          ],
          "answerIndex": 2,
          "explanation": "Mirabegron là thuốc chủ vận β3-adrenergic làm giãn cơ detrusor bàng quang dùng trong bàng quang tăng hoạt; ngược lại bethanechol (chủ vận M) làm co detrusor, dobutamine chủ vận β1 và midodrine chủ vận α1."
        },
        {
          "id": "duocly-03-q05",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Trong các thuốc ức chế enzym acetylcholinesterase (AChE) sau đây, hoạt chất nào là amin bậc ba có khả năng vượt qua hàng rào máu – não để dùng chọn lọc trong một số ca ngộ độc kháng muscarinic trung ương?",
          "options": [
            "Physostigmine dùng dưới giám sát chuyên khoa",
            "Neostigmine dùng hóa giải thuốc giãn cơ",
            "Ipratropium dạng khí dung đường hô hấp",
            "Pyridostigmine dùng duy trì bệnh nhược cơ"
          ],
          "answerIndex": 0,
          "explanation": "Physostigmine qua được hàng rào máu – não nên tác động được lên cả triệu chứng kháng muscarinic trung ương (như mê sảng nặng), trong khi neostigmine và pyridostigmine không qua hàng rào máu – não (còn ipratropium là thuốc kháng muscarinic)."
        },
        {
          "id": "duocly-03-q06",
          "type": "concept",
          "difficulty": "hard",
          "stem": "Phát biểu nào sau đây giải thích đúng cơ chế khiến thuốc chủ vận β2-adrenergic (như salbutamol liều cao khí dung) gây biến đổi nồng độ kali huyết thanh?",
          "options": [
            "Thuốc gây tiêu hủy màng hồng cầu ngoại vi giải phóng K⁺ gây tăng kali máu giả tạo",
            "Thuốc tạo phức hợp chelat không tan với K⁺ trong lòng ruột gây giảm hấp thu kali",
            "Thuốc kích thích receptor β2 thúc đẩy vận chuyển ion K⁺ vào trong tế bào gây hạ kali máu",
            "Thuốc ức chế aldosteron tại ống góp thận gây tăng kali máu cấp tính"
          ],
          "answerIndex": 2,
          "explanation": "Kích thích receptor β2-adrenergic (Gs) hoạt hóa bơm Na⁺/K⁺-ATPase ở cơ vân làm dịch chuyển K⁺ từ dịch ngoại bào vào trong tế bào, dẫn đến tác dụng không mong muốn là hạ kali máu (kèm run cơ và nhịp nhanh)."
        },
        {
          "id": "duocly-03-q07",
          "type": "clinical",
          "difficulty": "easy",
          "stem": "Ngay sau khi tiêm kháng sinh dự phòng trước phẫu thuật nhổ răng khôn, bệnh nhân nữ 26 tuổi xuất hiện mẩn đỏ toàn thân, khò khè, khó thở rít thanh quản và huyết áp tụt còn 75/45 mmHg. Xử trí thuốc ưu tiên hàng đầu ngay lập tức là gì?",
          "options": [
            "Tiêm tĩnh mạch chậm diphenhydramine và theo dõi sát huyết áp trong 30 phút",
            "Tiêm tĩnh mạch methylprednisolone liều cao để cắt phản ứng viêm tức thì",
            "Tiêm bắp adrenaline vào mặt trước – bên đùi ngay lập tức theo phác đồ phản vệ",
            "Cho bệnh nhân xịt salbutamol đơn thuần và nằm đầu cao 45 độ chờ hồi phục"
          ],
          "answerIndex": 2,
          "explanation": "Trong phản vệ, adrenaline tiêm bắp mặt trước - bên đùi là thuốc cứu mạng hàng đầu (nhờ α1 co mạch nâng HA và giảm phù thanh quản, β1 trợ tim, β2 giãn phế quản). Kháng histamin và corticoid không bao giờ thay thế hay làm trì hoãn adrenaline."
        },
        {
          "id": "duocly-03-q08",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Một nông dân 42 tuổi nhập cấp cứu sau phun thuốc trừ sâu với biểu hiện vã mồ hôi, tăng tiết đờm dãi ồ ạt, co đồng tử nhỏ như đầu đinh, khò khè, nhịp tim 46 lần/phút và rung giật cơ yếu cơ tứ chi. Sau bảo hộ, khử nhiễm và đảm bảo đường thở, phối hợp thuốc giải độc đặc hiệu nào đúng cơ chế?",
          "options": [
            "Naloxone lặp lại theo nhịp thở kết hợp atropine liều cố định một ống duy nhất",
            "Atropine chuẩn độ theo đáp ứng thông khí/giảm tiết phế quản kết hợp sớm pralidoxime",
            "Pilocarpine để bảo vệ đồng tử kết hợp neostigmine để phục hồi sức cơ hô hấp",
            "Flumazenil tĩnh mạch để hồi phục ý thức và propranolol để ổn định màng cơ"
          ],
          "answerIndex": 1,
          "explanation": "Ngộ độc phospho hữu cơ ức chế AChE làm ứ đọng ACh. Cần chuẩn độ atropine để kiểm soát hội chứng muscarinic (giảm tăng tiết và co thắt phế quản) và dùng sớm pralidoxime (oxime) trước hiện tượng 'aging' để tái hoạt hóa AChE, phục hồi yếu liệt cơ nicotinic."
        },
        {
          "id": "duocly-03-q09",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 50 tuổi có tiền sử hen phế quản, tự ý uống viên propranolol của người nhà để giảm hồi hộp, sau 1 giờ xuất hiện khó thở và khò khè dữ dội. Cơ chế dược lý nào giải thích biến cố này?",
          "options": [
            "Propranolol kích thích trực tiếp receptor muscarinic M3 làm co thắt khí phế quản",
            "Propranolol hoạt hóa receptor α1 tại phổi gây tăng tiết chất nhầy bít tắc phế nang",
            "Propranolol ức chế enzym phân hủy bradykinin gây phù nề niêm mạc phế quản cấp",
            "Propranolol chẹn không chọn lọc cả receptor β2 làm mất trương lực giãn cơ trơn phế quản"
          ],
          "answerIndex": 3,
          "explanation": "Propranolol là thuốc chẹn β không chọn lọc (chẹn cả β1 và β2); việc phong bế receptor β2 trên cơ trơn đường thở gây co thắt phế quản cấp ở bệnh nhân hen."
        },
        {
          "id": "duocly-03-q10",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 61 tuổi sau xạ trị ung thư vùng đầu cổ bị khô miệng nặng (xerostomia) gây khó nuốt và sâu nhiều cổ răng, không có tiền sử hen phế quản hay tắc nghẽn đường tiểu. Thuốc nào sau đây tác động lên hệ thần kinh tự chủ có chỉ định kích thích tăng tiết nước bọt cho bệnh nhân?",
          "options": [
            "Tiotropium dạng hít định liều mỗi sáng",
            "Pilocarpine (hoặc cevimeline) đường uống",
            "Oxybutynin đường uống mỗi ngày",
            "Scopolamine dạng miếng dán sau tai"
          ],
          "answerIndex": 1,
          "explanation": "Pilocarpine và cevimeline là thuốc chủ vận receptor muscarinic (M3) làm tăng tiết tuyến nước bọt và tuyến lệ, được chỉ định điều trị khô miệng; ba thuốc còn lại đều là kháng muscarinic càng làm khô miệng nặng hơn."
        },
        {
          "id": "duocly-03-q11",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nữ 78 tuổi đang dùng đồng thời oxybutynin (trị bàng quang tăng hoạt), diphenhydramine (kháng histamin thế hệ 1 để ngủ) và amitriptyline. Gia đình đưa bà đi khám vì khô miệng rát lưỡi, táo bón nặng, bí tiểu cầu bàng quang căng và lú lẫn mê sảng về đêm. Tình trạng này phản ánh cơ chế nào?",
          "options": [
            "Hội chứng serotonin cấp tính do tăng giải phóng monoamine quá mức ở thân não",
            "Gánh nặng kháng cholinergic (kháng muscarinic) cộng gộp cả ở ngoại biên và trung ương",
            "Phong bế toàn bộ hạch giao cảm làm mất trương lực vận mạch và suy thận trước thận",
            "Tích lũy độc tính cường cholinergic ngoại biên do ức chế cạnh tranh enzym AChE"
          ],
          "answerIndex": 1,
          "explanation": "Cả 3 nhóm thuốc (thuốc bàng quang oxybutynin, kháng histamin H1 thế hệ 1 diphenhydramine và chống trầm cảm 3 vòng amitriptyline) đều có tác dụng kháng muscarinic mạnh, cộng gộp gây khô miệng, táo bón, bí tiểu và lú lẫn/mê sảng ở người cao tuổi."
        },
        {
          "id": "duocly-03-q12",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 69 tuổi bị sốc nhiễm khuẩn đang truyền noradrenaline qua tĩnh mạch ngoại vi thì bị thoát mạch thuốc ra mô dưới da cẳng tay, làm vùng da trắng bệch, lạnh và nguy cơ hoại tử thiếu máu cục bộ. Thuốc đối kháng adrenergic nào có vai trò phong bế tại chỗ để đảo ngược co mạch trong tình huống này?",
          "options": [
            "Dobutamine pha loãng đắp ẩm liên tục lên bề mặt da",
            "Bisoprolol đường uống liều nạp ngay khi phát hiện",
            "Phenylephrine tiêm thấm trực tiếp quanh vùng thoát mạch",
            "Phentolamine phong bế thụ thể α theo chỉ định chuyên khoa"
          ],
          "answerIndex": 3,
          "explanation": "Noradrenaline gây co mạch dữ dội qua receptor α1 khi thoát mạch ra mô dưới da; phentolamine (thuốc chẹn α không chọn lọc) đối kháng trực tiếp tác dụng co mạch của catecholamine giúp phục hồi tưới máu mô và ngăn hoại tử."
        }
      ]
    },
    {
      "id": "duocly-04",
      "title": "Thuốc điều trị tăng huyết áp",
      "sourceFiles": [
        {
          "name": "Dược lý thuốc điều trị tăng huyết áp 2026.pdf",
          "driveId": "1ysY5_q5FQJc8CIfOVjbIuqMYYiwAq3VW"
        }
      ],
      "objectives": [
        "Giải thích được phương trình huyết động (HA ≈ CO × SVR) và 4 hệ thống điều hòa huyết áp cùng vị trí tác động của các nhóm lợi tiểu trên nephron.",
        "Phân loại và trình bày cơ chế, chỉ định, ADR đặc trưng của 3 nhóm thuốc hạ áp đầu tay (thiazide/thiazide-like, ACEi/ARB, CCB DHP kéo dài) và các nhóm bổ sung.",
        "So sánh được sự khác biệt dược lý lâm sàng giữa ACEi với ARB, và giữa chẹn kênh calci nhóm DHP với non-DHP.",
        "Vận dụng được nguyên tắc phối hợp thuốc, cá thể hóa lựa chọn thuốc theo bệnh kèm (CKD có albumin niệu, suy tim, bệnh mạch vành, BPH, thai kỳ) và tiếp cận tăng huyết áp kháng trị.",
        "Nhận diện được các tương tác thuốc làm mất kiểm soát huyết áp (đặc biệt NSAID) và phân biệt tăng huyết áp cấp cứu với tăng huyết áp nặng không kèm tổn thương cơ quan đích cấp."
      ],
      "overview": "Huyết áp động mạch được quyết định bởi cung lượng tim (CO) và sức cản mạch hệ thống (SVR) dưới sự điều hòa của hệ giao cảm, trục RAAS, thận – thể tích dịch và trương lực Ca²⁺ cơ trơn thành mạch. Ba trụ cột đầu tay trong điều trị tăng huyết áp hiện đại gồm lợi tiểu thiazide/thiazide-like, thuốc ức chế hệ RAAS (ACEi hoặc ARB) và thuốc chẹn kênh calci nhóm dihydropyridine (CCB DHP) tác dụng kéo dài. Hiểu rõ cơ chế giúp cá thể hóa thuốc theo bệnh đồng mắc, tránh các phối hợp nguy hiểm (như ACEi + ARB) và phòng ngừa tương tác thuốc thường gặp trong kê đơn giảm đau nha khoa như NSAID.",
      "sections": [
        {
          "heading": "1. Đích huyết động, các nhóm thuốc lợi tiểu trên nephron và nhóm Thiazide",
          "bullets": [
            "Phương trình nền tảng: Huyết áp ≈ Cung lượng tim (nhịp tim × thể tích nhát bóp, phụ thuộc thể tích tuần hoàn) × Sức cản mạch hệ thống (trương lực tiểu động mạch, giao cảm, tái cấu trúc mạch). Bốn hệ điều hòa đích gồm: hệ giao cảm, hệ RAAS (angiotensin II co mạch, aldosterone giữ Na⁺/nước), thận – thể tích và dòng Ca²⁺ nội bào cơ trơn mạch.",
            "Bản đồ thuốc lợi niệu theo vị trí nephron: (1) Nhánh lên dày quai Henle: lợi tiểu quai ức chế đồng vận chuyển Na⁺-K⁺-2Cl⁻ (NKCC2) — lợi niệu mạnh dùng khi phù/suy thận, ADR gây hạ K⁺, hạ Mg²⁺, kiềm chuyển hóa, độc tai, tăng acid uric; (2) Đoạn đầu ống lượn xa: nhóm Thiazide (hydrochlorothiazide) và Thiazide-like (indapamide, chlorthalidone) ức chế kênh đồng vận chuyển Na⁺-Cl⁻ (NCC) — giai đoạn đầu hạ áp nhờ giảm thể tích tuần hoàn, dùng lâu dài hạ áp chủ yếu nhờ giảm sức cản mạch ngoại vi; (3) Ống góp (tế bào chính): lợi tiểu giữ kali gồm nhóm đối kháng thụ thể mineralocorticoid (spironolactone, eplerenone) và nhóm chẹn trực tiếp kênh Na⁺ biểu mô ENaC (amiloride, triamterene) — ADR gây tăng K⁺ máu, toan chuyển hóa, riêng spironolactone gây vú to ở nam (gynecomastia); (4) Ống góp (thụ thể V2 của ADH): nhóm Vaptan (tolvaptan, conivaptan) đối kháng V2 giảm gắn kênh nước AQP2 gây lợi niệu nước tự do (aquaresis) trong SIADH.",
            "ADR chuyển hóa – điện giải cần theo dõi của Thiazide / Thiazide-like: Hạ Na⁺ máu, hạ K⁺ máu (yếu cơ, tăng nguy cơ loạn nhịp), tăng acid uric máu (có thể khởi phát cơn gout cấp) và tăng nhẹ glucose máu/rối loạn lipid phụ thuộc liều."
          ],
          "table": {
            "headers": [
              "Nhóm thuốc lợi tiểu",
              "Vị trí & Đích phân tử trên Nephron",
              "Vai trò lâm sàng & ADR đặc trưng"
            ],
            "rows": [
              [
                "Thiazide / Thiazide-like (HCTZ, Indapamide, Chlorthalidone)",
                "Đoạn đầu ống lượn xa: ức chế đồng vận chuyển Na⁺-Cl⁻ (NCC)",
                "Thuốc hạ áp đầu tay; ADR: hạ Na⁺, hạ K⁺, tăng acid uric (khởi phát gout), tăng nhẹ glucose"
              ],
              [
                "Lợi tiểu quai (Furosemide)",
                "Nhánh lên dày quai Henle: ức chế Na⁺-K⁺-2Cl⁻ (NKCC2)",
                "Ưu tiên khi phù, suy tim sung huyết, suy thận nặng; ADR: hạ K⁺/Mg²⁺, kiềm chuyển hóa, độc tai"
              ],
              [
                "Đối kháng Aldosterone / MRA (Spironolactone, Eplerenone)",
                "Ống góp: đối kháng thụ thể mineralocorticoid (MR)",
                "Vai trò nổi bật trong THA kháng trị và suy tim HFrEF; ADR: tăng K⁺ máu, gynecomastia (spironolactone)"
              ],
              [
                "Đối kháng V2 (Tolvaptan, Conivaptan)",
                "Ống góp: đối kháng thụ thể V2 của ADH → giảm kênh AQP2",
                "Lợi niệu nước tự do điều trị hạ Na⁺ máu do SIADH; ADR: tăng Na⁺ quá nhanh, độc gan (tolvaptan)"
              ]
            ]
          }
        },
        {
          "heading": "2. Các thuốc tác động lên hệ Renin – Angiotensin – Aldosterone (RAAS)",
          "bullets": [
            "Thuốc ức chế men chuyển — ACEi (enalapril, lisinopril, ramipril, perindopril): ức chế chuyển angiotensin I thành angiotensin II → giảm co mạch, giảm tiết aldosterone và TĂNG bradykinin (góp phần giãn mạch nhưng cũng chính là nguyên nhân gây ho khan và biến chứng hiếm nhưng nguy hiểm là phù mạch — angioedema). Lợi ích bảo vệ cơ quan đích vượt trội ở bệnh thận mạn (CKD) có albumin niệu, suy tim và sau nhồi máu cơ tim.",
            "Thuốc chẹn thụ thể angiotensin II — ARB (losartan, valsartan, candesartan, telmisartan): chẹn chọn lọc thụ thể AT1 nên đạt hiệu quả giãn mạch/giảm aldosterone tương tự ACEi nhưng KHÔNG ức chế phân hủy bradykinin → tỷ lệ ho khan thấp hơn hẳn (thường dùng thay thế khi bệnh nhân ho khan do ACEi; nếu từng bị phù mạch phải đánh giá chuyên khoa rất thận trọng).",
            "Các thuốc RAAS khác: Aliskiren (ức chế trực tiếp renin — không dùng đầu tay thường quy, cấm phối hợp ACEi/ARB ở người ĐTĐ hoặc CKD); Spironolactone/Eplerenone (MRA — thuốc hàng thứ 4 chủ lực trong THA kháng trị); Sacubitril/valsartan (ARNI: ức chế neprilysin + chẹn AT1 — chủ yếu chỉ định trong suy tim, bắt buộc có khoảng nghỉ washout khi chuyển từ ACEi sang để tránh phù mạch).",
            "Nguyên tắc an toàn bắt buộc của nhóm RAAS (ACEi, ARB, Aliskiren): (1) CHỐNG CHỈ ĐỊNH tuyệt đối trong thai kỳ (gây độc tính thận và dị tật thai nhi); (2) KHÔNG phối hợp đồng thời ACEi + ARB (hoặc với aliskiren) vì làm tăng mạnh nguy cơ tăng kali máu, tụt huyết áp và suy thận cấp mà không thêm lợi ích lâm sàng; (3) Theo dõi K⁺ và creatinine/eGFR sau khởi trị hoặc tăng liều, lưu ý nguy cơ hẹp động mạch thận hai bên."
          ]
        },
        {
          "heading": "3. Thuốc chẹn kênh Calci (CCB), Chẹn β và các nhóm hạ áp bổ sung",
          "bullets": [
            "Chẹn kênh calci (CCB) khóa kênh Ca²⁺ týp L phụ thuộc điện thế, chia thành 2 phân nhóm rất khác nhau: (1) Nhóm Dihydropyridine — DHP tác dụng kéo dài (amlodipine, nifedipine giải phóng kéo dài/ER): chọn lọc cao trên cơ trơn tiểu động mạch gây giãn mạch mạnh; ADR điển hình là phù hai mắt cá chân (do giãn ưu thế tiểu động mạch tiền mao mạch làm tăng áp lực thủy tĩnh mao mạch, KHÔNG đáp ứng tốt với lợi tiểu thông thường!), đỏ bừng mặt, đau đầu và có thể gây nhịp nhanh phản xạ (đặc biệt loại tác dụng nhanh — TUYỆT ĐỐI KHÔNG dùng nifedipine giải phóng nhanh nhỏ/ngậm dưới lưỡi để hạ áp cấp vì nguy cơ tụt áp đột ngột gây thiếu máu não và cơ tim!); (2) Nhóm Non-DHP (verapamil, diltiazem): tác động rõ trên cả cơ tim và nút xoang/nút nhĩ - thất → làm giảm nhịp tim, chậm dẫn truyền AV và giảm co bóp; ADR gồm nhịp chậm, block AV, táo bón (điển hình ở verapamil); tránh dùng ở suy tim phân suất tống máu giảm (HFrEF) và tránh phối hợp tùy tiện với chẹn β.",
            "Thuốc chẹn β-adrenergic (bisoprolol, metoprolol ưu tiên β1; propranolol không chọn lọc; carvedilol, labetalol chẹn cả α/β): hạ áp nhờ giảm cung lượng tim và giảm tiết renin qua β1 thận. Không phải thuốc đầu tay cho mọi ca THA đơn thuần, nhưng được ưu tiên khi có chỉ định bắt buộc như bệnh mạch vành/đau thắt ngực, sau NMCT, suy tim HFrEF hoặc loạn nhịp nhanh. Không ngừng thuốc đột ngột.",
            "Các nhóm bổ sung: Chẹn α1 (prazosin, doxazosin, terazosin — hữu ích khi THA kèm triệu chứng đường tiểu dưới do BPH, cảnh giác hạ huyết áp tư thế liều đầu); Tác động trung ương (methyldopa an toàn trong thai kỳ; clonidine gây an thần và tăng huyết áp bật lại dữ dội nếu ngừng đột ngột); Giãn mạch trực tiếp tiểu động mạch (hydralazine gây nhịp nhanh phản xạ, giữ dịch và hội chứng giống lupus khi dùng kéo dài; minoxidil dùng trong THA kháng trị nặng, gây giữ dịch và rậm lông; sodium nitroprusside truyền tĩnh mạch trong cấp cứu THA tại ICU, nguy cơ ngộ độc cyanide/thiocyanate)."
          ],
          "table": {
            "headers": [
              "Tình huống / Bệnh đồng mắc",
              "Nhóm thuốc hạ áp ưu tiên cân nhắc",
              "Chống chỉ định & Lưu ý theo dõi cốt lõi"
            ],
            "rows": [
              [
                "Bệnh thận mạn (CKD) có albumin niệu / ĐTĐ",
                "ACEi hoặc ARB",
                "Theo dõi K⁺ và creatinine/eGFR; tuyệt đối không phối hợp ACEi + ARB"
              ],
              [
                "Đau thắt ngực / Sau NMCT / Suy tim HFrEF",
                "Chẹn β (và ACEi/ARB/ARNI, MRA trong HFrEF; hoặc CCB trong đau thắt ngực)",
                "Tránh non-DHP CCB (verapamil, diltiazem) ở suy tim HFrEF hoặc phối hợp với chẹn β"
              ],
              [
                "Tăng huyết áp trong Thai kỳ",
                "Labetalol, Nifedipine giải phóng kéo dài (ER) hoặc Methyldopa",
                "CHỐNG CHỈ ĐỊNH tuyệt đối ACEi, ARB và Aliskiren trong suốt thai kỳ"
              ],
              [
                "THA kháng trị thật sự (sau tối ưu 3 thuốc)",
                "Bổ sung Spironolactone (MRA) ở bệnh nhân phù hợp",
                "Kiểm tra tuân thủ, đo HA chuẩn, thuốc gây tăng HA (NSAID) trước; theo dõi sát K⁺ và eGFR"
              ]
            ]
          }
        },
        {
          "heading": "4. Chiến lược phối hợp thuốc, THA kháng trị, tương tác thuốc và THA cấp cứu",
          "bullets": [
            "Phối hợp thuốc chuẩn mực: Khởi trị phối hợp 2 thuốc (ưu tiên viên phối hợp liều cố định FDC): ACEi/ARB + CCB DHP hoặc ACEi/ARB + Thiazide-like; nếu chưa đạt mục tiêu nâng lên phối hợp 3 nhóm: ACEi/ARB + CCB DHP + Thiazide-like.",
            "Năm bước kiểm tra trước khi kết luận THA kháng trị: (1) Kỹ thuật đo và loại trừ hiệu ứng áo choàng trắng (dùng đo HA tại nhà/ABPM); (2) Tuân thủ dùng thuốc; (3) Các thuốc/chất làm tăng huyết áp (NSAID như ibuprofen/diclofenac, thuốc co mạch chống ngạt mũi, corticoid, ăn mặn, rượu); (4) Tìm nguyên nhân THA thứ phát (bệnh chủ mô thận/hẹp ĐM thận, cường aldosterone nguyên phát, ngưng thở khi ngủ OSA); (5) Đảm bảo đã tối ưu liều 3 nhóm nền tảng — nếu vẫn kháng trị mới cân nhắc thêm spironolactone.",
            "Tương tác thuốc trọng yếu: NSAID gây giữ muối nước (làm tăng HA), làm giảm hiệu quả hạ áp của ACEi/ARB/lợi tiểu và làm tăng vọt nguy cơ tổn thương thận cấp (đặc biệt khi bệnh nhân mất nước). Bổ sung kali hoặc dùng muối ăn thay thế giàu K⁺ cùng ACEi/ARB/MRA gây tăng K⁺ máu nguy hiểm.",
            "Phân biệt THA cấp cứu: THA cấp cứu là huyết áp rất cao KÈM TỔN THƯƠNG CƠ QUAN ĐÍCH CẤP TÍNH (bệnh não THA, phù phổi cấp, bóc tách động mạch chủ, tiền sản giật nặng/sản giật) cần nhập viện điều chỉnh bằng thuốc tĩnh mạch theo đích từng cơ quan. Ngược lại, nếu chỉ số HA rất cao nhưng KHÔNG có tổn thương cơ quan đích cấp, không được cố hạ HA quá nhanh (vì gây thiếu máu tưới máu não, tim, thận) mà điều chỉnh bằng thuốc uống và theo dõi sát."
          ]
        }
      ],
      "clinicalPearls": [
        "Liên hệ Răng Hàm Mặt: Bác sĩ nha khoa rất hay kê NSAID (ibuprofen, diclofenac, meloxicam) giảm đau sau nhổ răng/phẫu thuật nha chu. Ở bệnh nhân cao tuổi đang dùng phối hợp ACEi/ARB + lợi tiểu thiazide, một đợt NSAID kéo dài có thể làm mất kiểm soát huyết áp và thúc đẩy suy thận cấp huyết động ('triple whammy'). Ngoài ra cần lưu ý Amlodipine/Nifedipine là nguyên nhân thuốc hàng đầu gây phì đại lợi (gingival hyperplasia) trên lâm sàng RHM.",
        "Cơ chế phù mắt cá chân do Amlodipine là do giãn chọn lọc tiểu động mạch tiền mao mạch (chứ không phải do ứ muối nước toàn thân), vì vậy cho lợi tiểu quai để 'rút phù' thường ít hiệu quả; hướng xử trí hợp lý là giảm liều CCB hoặc phối hợp thêm ACEi/ARB (giúp giãn cả hậu mao mạch, giảm phù).",
        "Tuyệt đối không dùng viên Nifedipine giải phóng nhanh chích nhỏ/ngậm dưới lưỡi khi thấy bệnh nhân trên ghế nha khoa có chỉ số huyết áp tăng cao: thuốc gây tụt áp không kiểm soát và nhịp nhanh phản xạ dễ dẫn tới nhồi máu cơ tim hoặc đột quỵ thiếu máu não.",
        "Ho khan dai dẳng do Enalapril/Perindopril là do ứ đọng bradykinin tại phế quản; chuyển sang ARB (như Losartan, Valsartan) giải quyết được ho khan vì ARB chẹn trực tiếp thụ thể AT1 mà không cản trở giáng hóa bradykinin.",
        "Trước khi ngừng Clonidine hoặc thuốc chẹn β ở người đang dùng dài ngày, bắt buộc phải giảm liều từ từ; ngừng đột ngột Clonidine gây cơn tăng huyết áp bật lại (rebound hypertension) rất nguy hiểm."
      ],
      "flashcards": [
        {
          "id": "duocly-04-fc01",
          "front": "Ba nhóm thuốc hạ huyết áp đầu tay thường dùng nhất hiện nay theo các hướng dẫn quốc tế là gì?",
          "back": "1) Lợi tiểu thiazide hoặc thiazide-like (indapamide, chlorthalidone).\n2) Thuốc ức chế men chuyển (ACEi) hoặc chẹn thụ thể AT1 (ARB).\n3) Thuốc chẹn kênh calci nhóm dihydropyridine (CCB DHP) tác dụng kéo dài (amlodipine).",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-04-fc02",
          "front": "Vì sao ACEi thường gây ho khan và có nguy cơ phù mạch cao hơn rõ rệt so với ARB?",
          "back": "Men chuyển (ACE) đồng thời là kininase II phân hủy bradykinin; ức chế ACE làm tích lũy bradykinin kích thích phản xạ ho và tăng tính thấm mạch, trong khi ARB chỉ chẹn chọn lọc thụ thể AT1.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-04-fc03",
          "front": "Bốn rối loạn điện giải và chuyển hóa điển hình cần nhớ của lợi tiểu nhóm Thiazide/Thiazide-like là gì?",
          "back": "Hạ natri máu (Na⁺), hạ kali máu (K⁺), tăng acid uric máu (dễ khởi phát cơn gout) và tăng nhẹ glucose máu.",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-04-fc04",
          "front": "Vì sao tuyệt đối không phối hợp đồng thời ACEi với ARB (hoặc với Aliskiren)?",
          "back": "Phối hợp phong bế kép hệ RAAS không làm giảm thêm biến cố tim mạch nhưng làm tăng đáng kể nguy cơ tăng kali máu, hạ huyết áp quá mức và tổn thương thận cấp.",
          "tag": "Chống chỉ định"
        },
        {
          "id": "duocly-04-fc05",
          "front": "So sánh sự khác biệt về đích tác dụng và ADR điển hình giữa CCB nhóm DHP (amlodipine) và Non-DHP (verapamil, diltiazem)?",
          "back": "DHP ưu tiên cơ trơn mạch máu → gây phù mắt cá chân, đỏ bừng, đau đầu. Non-DHP tác động rõ trên cả nút xoang/nút AV và cơ tim → gây nhịp chậm, block nhĩ - thất và táo bón (verapamil).",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-04-fc06",
          "front": "Những thuốc hạ huyết áp nào được xem xét an toàn trong thai kỳ và những nhóm nào chống chỉ định tuyệt đối?",
          "back": "Thường cân nhắc: Labetalol, Nifedipine giải phóng kéo dài (ER), Methyldopa.\nChống chỉ định tuyệt đối trong thai kỳ: ACEi, ARB và Aliskiren.",
          "tag": "Chống chỉ định"
        },
        {
          "id": "duocly-04-fc07",
          "front": "Khi bệnh nhân tăng huyết áp kháng trị thật sự dù đã dùng tối ưu ACEi/ARB + CCB DHP + Thiazide-like, nhóm thuốc thứ 4 nào thường được ưu tiên bổ sung?",
          "back": "Thuốc đối kháng thụ thể mineralocorticoid (MRA) như Spironolactone (với điều kiện chức năng thận và K⁺ máu cho phép, theo dõi sát K⁺ và eGFR).",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-04-fc08",
          "front": "Thuốc giảm đau chống viêm NSAID tương tác bất lợi như thế nào trên bệnh nhân đang điều trị tăng huyết áp bằng ACEi/ARB và lợi tiểu?",
          "back": "NSAID gây giữ muối nước làm tăng huyết áp, đối kháng làm giảm hiệu lực hạ áp của ACEi/ARB/lợi tiểu và làm co tiểu động mạch đến cầu thận gây tăng nguy cơ suy thận cấp.",
          "tag": "Tương tác thuốc"
        },
        {
          "id": "duocly-04-fc09",
          "front": "Các tác dụng không mong muốn đặc trưng riêng biệt của 3 thuốc giãn mạch trực tiếp Hydralazine, Minoxidil và Sodium nitroprusside là gì?",
          "back": "Hydralazine: hội chứng giống lupus ban đỏ khi dùng kéo dài.\nMinoxidil: chứng rậm lông (hypertrichosis) và giữ dịch.\nSodium nitroprusside: nguy cơ ngộ độc cyanide / thiocyanate.",
          "tag": "Độc tính & ADR"
        }
      ],
      "questions": [
        {
          "id": "duocly-04-q01",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Thuốc lợi tiểu nhóm thiazide và thiazide-like (như hydrochlorothiazide, indapamide) phát huy tác dụng lợi niệu thông qua cơ chế phân tử nào trên ống thận?",
          "options": [
            "Đối kháng cạnh tranh với aldosterone tại thụ thể MR ở tế bào ống góp",
            "Đối kháng thụ thể V2 của hormon ADH làm giảm gắn kênh nước AQP2",
            "Ức chế đồng vận chuyển Na⁺/Cl⁻ (NCC) tại đoạn đầu ống lượn xa",
            "Ức chế đồng vận chuyển Na⁺-K⁺-2Cl⁻ (NKCC2) tại nhánh lên quai Henle"
          ],
          "answerIndex": 2,
          "explanation": "Thiazide và thiazide-like ức chế chất đồng vận chuyển Na⁺/Cl⁻ (NCC) ở đoạn đầu ống lượn xa; NKCC2 là đích của lợi tiểu quai, thụ thể MR là đích của spironolactone/eplerenone và thụ thể V2 là đích của nhóm vaptan."
        },
        {
          "id": "duocly-04-q02",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Vì sao nhóm thuốc chẹn thụ thể angiotensin II (ARB như losartan, valsartan) ít gây tác dụng không mong muốn ho khan hơn hẳn so với nhóm ức chế men chuyển (ACEi)?",
          "options": [
            "Vì ARB không đi vào hệ tuần hoàn phổi mà chỉ phân bố chọn lọc tại mô thận",
            "Vì ARB chẹn chọn lọc thụ thể AT1 mà không ức chế sự phân hủy bradykinin",
            "Vì ARB ức chế trung tâm ho ở hành não thông qua hoạt hóa thụ thể α2",
            "Vì ARB làm tăng tổng hợp aldosterone giúp giảm phù nề niêm mạc phế quản"
          ],
          "answerIndex": 1,
          "explanation": "ACEi ức chế men chuyển (cũng là enzym phân hủy bradykinin) làm tăng bradykinin gây kích ứng ho khan và phù mạch; ARB chỉ chẹn trực tiếp thụ thể AT1 nên không làm tích tụ bradykinin."
        },
        {
          "id": "duocly-04-q03",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Khi so sánh hai phân nhóm thuốc chẹn kênh calci (CCB), đặc điểm dược lý nào sau đây là của verapamil (nhóm non-DHP) so với amlodipine (nhóm DHP)?",
          "options": [
            "Chỉ dùng đường truyền tĩnh mạch liên tục tại ICU và gây ngộ độc thiocyanate khi kéo dài",
            "Là lựa chọn ưu tiên hàng đầu để cải thiện sức co bóp ở suy tim phân suất tống máu giảm",
            "Làm giảm nhịp xoang, chậm dẫn truyền nút nhĩ - thất và thường gây tác dụng phụ táo bón",
            "Chọn lọc hoàn toàn trên cơ trơn mạch máu và thường gây nhịp tim nhanh phản xạ"
          ],
          "answerIndex": 2,
          "explanation": "Verapamil (non-DHP) tác động rõ lên cả cơ tim và hệ dẫn truyền (giảm nhịp tim, chậm dẫn truyền AV, giảm co bóp — tránh dùng ở HFrEF và tránh phối hợp tùy tiện với chẹn β) cùng ADR tiêu hóa rất điển hình là táo bón."
        },
        {
          "id": "duocly-04-q04",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Tác dụng không mong muốn đặc hiệu nào sau đây gắn liền với việc sử dụng kéo dài thuốc giãn tiểu động mạch trực tiếp hydralazine?",
          "options": [
            "Hội chứng giống bệnh lupus ban đỏ do thuốc",
            "Phì đại tuyến vú hai bên do kháng androgen",
            "Ngộ độc cyanide gây toan chuyển hóa cấp",
            "Chứng rậm lông toàn thân mức độ nặng"
          ],
          "answerIndex": 0,
          "explanation": "Hydralazine giãn tiểu động mạch trực tiếp, ngoài gây nhịp nhanh phản xạ và giữ muối nước còn có nguy cơ đặc trưng là gây hội chứng giống lupus khi dùng kéo dài (rậm lông là của minoxidil; ngộ độc cyanide là của nitroprusside; vú to là của spironolactone)."
        },
        {
          "id": "duocly-04-q05",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Vì sao không được sử dụng viên nifedipine giải phóng nhanh bằng đường ngậm dưới lưỡi để hạ huyết áp cấp thời?",
          "options": [
            "Do gây tụt huyết áp quá nhanh không kiểm soát kèm thiếu máu tưới máu não và cơ tim",
            "Do thuốc kích hoạt giải phóng histamin ồ ạt ở niêm mạc lưỡi gây phù mạch thanh quản",
            "Do thuốc gây co thắt nút nhĩ - thất đột ngột dẫn tới ngừng xoang và vô tâm thu tức thì",
            "Do thuốc bị enzym amylase trong nước bọt phân hủy hoàn toàn làm mất hiệu lực hạ áp"
          ],
          "answerIndex": 0,
          "explanation": "Nifedipine giải phóng nhanh ngậm dưới lưỡi làm huyết áp tụt đột ngột kèm nhịp nhanh phản xạ mạnh, dẫn đến giảm tưới máu mạch vành và mạch não gây nhồi máu cơ tim hoặc đột quỵ thiếu máu cục bộ."
        },
        {
          "id": "duocly-04-q06",
          "type": "concept",
          "difficulty": "hard",
          "stem": "Yếu tố quyết định để phân biệt một tình trạng 'tăng huyết áp cấp cứu' (hypertensive emergency) với tình trạng chỉ số huyết áp tăng rất cao nhưng không cấp cứu là gì?",
          "options": [
            "Người bệnh có cảm giác nóng bừng mặt kèm lo lắng khi nhìn thấy nhân viên y tế đo huyết áp",
            "Huyết áp tâm thu đo tại phòng khám vượt quá ngưỡng cố định 200 mmHg ở một lần đo",
            "Người bệnh đã quên uống liều thuốc hạ áp buổi sáng trước khi đến khám chuyên khoa Răng Hàm Mặt",
            "Sự hiện diện của tổn thương cơ quan đích cấp tính (như phù phổi cấp, bệnh não THA, bóc tách ĐMC)"
          ],
          "answerIndex": 3,
          "explanation": "Tăng huyết áp cấp cứu được định nghĩa bởi huyết áp tăng rất cao KÈM tổn thương cơ quan đích cấp tính (bệnh não THA, phù phổi cấp, bóc tách ĐMC, tiền sản giật nặng). Nếu không có tổn thương cơ quan đích cấp, không được hạ HA quá nhanh chỉ vì con số cao."
        },
        {
          "id": "duocly-04-q07",
          "type": "clinical",
          "difficulty": "easy",
          "stem": "Thai phụ 29 tuổi mang thai tuần thứ 14 được chẩn đoán tăng huyết áp mạn tính cần dùng thuốc kiểm soát huyết áp. Nhóm thuốc nào sau đây CHỐNG CHỈ ĐỊNH tuyệt đối ở bệnh nhân này?",
          "options": [
            "Labetalol đường uống theo chỉ định sản khoa",
            "Enalapril hoặc losartan (nhóm ức chế hệ RAAS)",
            "Methyldopa tác động chủ vận α2 trung ương",
            "Nifedipine dạng viên giải phóng kéo dài (ER)"
          ],
          "answerIndex": 1,
          "explanation": "Mọi thuốc ức chế trực tiếp hệ RAAS gồm ACEi (enalapril), ARB (losartan) và aliskiren đều chống chỉ định trong thai kỳ do độc tính trên thai nhi; các thuốc thường được cân nhắc cho thai phụ là labetalol, nifedipine ER và methyldopa."
        },
        {
          "id": "duocly-04-q08",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 58 tuổi có tăng huyết áp kèm đái tháo đường týp 2 và xét nghiệm nước tiểu có albumin niệu tăng cao; eGFR là 65 mL/phút/1,73 m² và K⁺ máu 4,2 mmol/L. Chiến lược chọn thuốc và theo dõi nào đúng hướng dẫn bài giảng?",
          "options": [
            "Phối hợp ngay lập tức enalapril cùng losartan để tối đa hóa hiệu quả giảm đạm niệu",
            "Ưu tiên dùng một thuốc ACEi hoặc ARB và kiểm tra lại K⁺ cùng creatinine/eGFR sau khởi trị",
            "Khởi trị bằng furosemide liều cao kết hợp viên bổ sung kali mỗi ngày để bảo vệ cầu thận",
            "Tránh tuyệt đối mọi thuốc tác động lên hệ RAAS và chỉ dùng đơn trị bằng prazosin"
          ],
          "answerIndex": 1,
          "explanation": "Ở bệnh nhân tăng huyết áp kèm ĐTĐ và bệnh thận mạn có albumin niệu, ACEi hoặc ARB (chỉ chọn MỘT trong hai, tuyệt đối không phối hợp cả hai) mang lại lợi ích bảo vệ thận rõ rệt, và cần theo dõi K⁺ máu cùng creatinine/eGFR sau khi khởi trị hoặc tăng liều."
        },
        {
          "id": "duocly-04-q09",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nữ 67 tuổi dùng amlodipine 10 mg/ngày kiểm soát tốt huyết áp nhưng xuất hiện phù nhẹ đối xứng hai mắt cá chân vào cuối ngày; bệnh nhân không khó thở, tim phổi bình thường, cân nặng ổn định. Nhận định dược lý nào đúng về hiện tượng này?",
          "options": [
            "Đây là ADR thường gặp của CCB DHP do giãn tiểu động mạch tiền mao mạch, không mặc định xử trí bằng lợi tiểu",
            "Đây là biểu hiện giữ muối nước tại ống góp do tăng tiết aldosterone thứ phát bắt buộc dùng furosemide",
            "Đây là dấu hiệu suy tim mất bù cấp do amlodipine ức chế trực tiếp sức co bóp cơ thất trái",
            "Đây là biến chứng phù mạch qua trung gian bradykinin đòi hỏi phải tiêm bắp adrenaline cấp cứu"
          ],
          "answerIndex": 0,
          "explanation": "Phù ngoại vi (mắt cá chân) là ADR điển hình phụ thuộc liều của CCB DHP (amlodipine) do giãn ưu thế tiểu động mạch tiền mao mạch làm tăng áp lực mao mạch tại chỗ chứ không phải thừa dịch toàn thân; không mặc định kê lợi tiểu mà nên đánh giá giảm liều hoặc đổi/phối hợp phác đồ (như phối hợp ACEi/ARB)."
        },
        {
          "id": "duocly-04-q10",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 54 tuổi có tiền sử gout tái phát nhiều đợt, nay phát hiện tăng huyết áp độ 1 cần khởi trị thuốc. Nhóm thuốc hạ áp nào sau đây dễ làm tăng nồng độ acid uric máu và khởi phát cơn gout cấp nên cần thận trọng hoặc tránh ưu tiên ở bệnh nhân này?",
          "options": [
            "Thuốc chẹn kênh calci nifedipine ER",
            "Thuốc chẹn thụ thể AT1 losartan",
            "Thuốc chẹn kênh calci amlodipine",
            "Lợi tiểu nhóm thiazide (hydrochlorothiazide)"
          ],
          "answerIndex": 3,
          "explanation": "Lợi tiểu nhóm thiazide và thiazide-like làm giảm đào thải urat qua thận gây tăng acid uric máu và có thể thúc đẩy cơn gout cấp tái phát, do đó cần thận trọng ở người có tiền sử gout."
        },
        {
          "id": "duocly-04-q11",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nam 70 tuổi đang kiểm soát ổn định huyết áp bằng perindopril (ACEi) phối hợp indapamide. Sau nhổ răng hàm có biến chứng đau nhiều, bệnh nhân tự mua ibuprofen (NSAID) liều cao uống liên tục 10 ngày, sau đó thấy huyết áp tăng vọt lên 165/98 mmHg kèm creatinine máu tăng. Cơ chế nào giải thích tương tác này?",
          "options": [
            "Ibuprofen cảm ứng enzym CYP2C9 làm tăng tốc độ phân hủy perindopril tại microsom gan",
            "Ibuprofen kích thích trực tiếp tủy thượng thận bài tiết adrenaline gây cơn tăng huyết áp kịch phát",
            "Ibuprofen ức chế prostaglandin thận gây giữ muối nước, giảm hiệu quả ACEi/lợi tiểu và giảm lọc cầu thận",
            "Ibuprofen tạo kết tủa hóa học với perindopril trong lòng dạ dày làm mất hấp thu thuốc hạ áp"
          ],
          "answerIndex": 2,
          "explanation": "NSAID (ibuprofen, diclofenac...) ức chế tổng hợp prostaglandin giãn mạch tại thận, gây giữ Na⁺/nước làm tăng huyết áp, làm suy giảm tác dụng hạ áp của ACEi/ARB và lợi tiểu, đồng thời tăng nguy cơ tổn thương thận cấp."
        },
        {
          "id": "duocly-04-q12",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nữ 62 tuổi đã tuân thủ đúng phác đồ tối ưu 3 thuốc gồm perindopril + amlodipine + indapamide ở liều dung nạp tối đa, đã loại trừ tăng huyết áp áo choàng trắng, thuốc gây tăng HA và nguyên nhân thứ phát nhưng HA tại nhà vẫn 152/94 mmHg (eGFR 68 mL/phút, K⁺ 4,0 mmol/L). Thuốc nào hợp lý nhất để bổ sung?",
          "options": [
            "Thêm valsartan (ARB) để khóa hoàn toàn hệ thống renin - angiotensin",
            "Thêm aliskiren (ức chế trực tiếp renin) để triệt tiêu nguồn angiotensin I",
            "Thêm furosemide truyền tĩnh mạch hằng tuần kết hợp muối ăn giàu kali",
            "Thêm spironolactone (đối kháng mineralocorticoid) và theo dõi sát K⁺, chức năng thận"
          ],
          "answerIndex": 3,
          "explanation": "Khi tăng huyết áp kháng trị thật sự sau khi đã tối ưu phác đồ 3 thuốc chuẩn (ACEi/ARB + CCB DHP + thiazide-like) và loại trừ giả kháng trị, bổ sung MRA như spironolactone là bước tiếp theo được khuyến cáo, kèm theo dõi chặt K⁺ máu và creatinine/eGFR."
        }
      ]
    },
    {
      "id": "duocly-05",
      "title": "Thuốc giảm đau Opioid (Morphine và các dẫn chất)",
      "sourceFiles": [
        {
          "name": "Thuốc giảm đau Opioid - Morphine 2026.pdf",
          "driveId": "1uKUZmWaMk1gAi2MsBjfOaEuzA-uLrnWY"
        }
      ],
      "objectives": [
        "Phân biệt được đau cảm thụ với đau thần kinh, thuật ngữ opiate với opioid và phân loại dược lực học của các opioid trên receptor.",
        "Trình bày được phân bố các receptor µ, κ, δ và cơ chế tín hiệu phân tử qua protein Gi/o của morphine trước và sau synap.",
        "Phân tích được toàn diện tác dụng dược lý, dược động học (chuyển hóa bước một, M3G, M6G trong suy thận) và ADR của morphine.",
        "So sánh được đặc điểm lâm sàng và cảnh báo an toàn riêng biệt của fentanyl, methadone, buprenorphine, pethidine, tramadol và loperamide.",
        "Nhận diện được tam chứng ngộ độc opioid cấp và vận dụng đúng trình tự cấp cứu sống còn cùng nguyên tắc sử dụng chất đối kháng naloxone."
      ],
      "overview": "Opioid là nhóm thuốc giảm đau trung ương mạnh tác động qua các receptor opioid (µ, κ, δ) bắt cặp protein Gi/o, giữ vai trò thiết yếu trong kiểm soát đau cấp nặng, đau sau phẫu thuật và đau do ung thư trong chiến lược giảm đau đa mô thức. Morphine — alkaloid chính của nhựa thuốc phiện (Papaver somniferum) — là chất chủ vận receptor µ chuẩn mực nhưng tiềm ẩn nguy cơ ức chế hô hấp đe dọa tính mạng, tích lũy chất chuyển hóa có hoạt tính M6G khi suy thận, táo bón kéo dài và lệ thuộc thuốc. Sử dụng opioid an toàn đòi hỏi đánh giá sát nguy cơ hô hấp, tương tác thuốc an thần và nắm vững kỹ năng cấp cứu ngộ độc bằng thông khí hỗ trợ kết hợp naloxone.",
      "sections": [
        {
          "heading": "1. Phân loại đau, phân nhóm dược lực học Opioid và cơ chế phân tử",
          "bullets": [
            "Phân loại đau định hướng điều trị: Đau cảm thụ (nociceptive — do tổn thương mô như sau mổ, chấn thương, viêm tủy/áp-xe xương ổ răng; đáp ứng tốt với paracetamol, NSAID và/hoặc opioid tùy mức độ) và Đau thần kinh (neuropathic — do tổn thương hệ dẫn truyền cảm giác như đau sau zona, đau dây V, biến chứng ĐTĐ; opioid không phải lựa chọn đầu tay duy nhất mà cần thuốc điều biến đau thần kinh). Giảm đau đa mô thức giúp hiệp đồng giảm đau và giảm liều/độc tính opioid.",
            "Thuật ngữ & phân loại dược lực học: 'Opiate' chỉ các alkaloid tự nhiên từ cây thuốc phiện (morphine, codeine, thebaine; papaverine giãn cơ trơn không phải thuốc giảm đau opioid); 'Opioid' bao trùm mọi chất tự nhiên, bán tổng hợp, tổng hợp và peptide nội sinh gắn receptor opioid. Bốn nhóm dược lực học: (1) Chủ vận đầy đủ (morphine, fentanyl, methadone, oxycodone, hydromorphone); (2) Chủ vận một phần (buprenorphine — có hiệu ứng trần tương đối nhưng vẫn gây ức chế hô hấp khi phối hợp thuốc an thần, và có thể thúc đẩy hội chứng cai nếu tiêm cho người đang lệ thuộc chủ vận đầy đủ); (3) Chủ vận – đối kháng hỗn hợp (pentazocine — dễ gây loạn cảm và khởi phát cơn cai); (4) Chất đối kháng (naloxone giải độc cấp; naltrexone duy trì chống tái nghiện opioid/rượu — bắt buộc ngưng hết opioid đủ thời gian trước khi dùng naltrexone).",
            "Cơ chế phân tử tại receptor µ, κ, δ (Morphine chủ yếu là chủ vận receptor µ): Tất cả receptor opioid đều bắt cặp protein Gi/o → ức chế adenylate cyclase làm giảm cAMP nội bào; tại TIỀN SYNAP làm đóng kênh Ca²⁺ phụ thuộc điện thế → giảm phóng thích chất dẫn truyền cảm giác đau (glutamate, chất P); tại HẬU SYNAP làm mở kênh K⁺ đi ra ngoài → gây ưu phân cực màng, giảm tính kích thích neuron tủy sống và trên tủy."
          ],
          "table": {
            "headers": [
              "Phân nhóm dược lực học",
              "Hoạt chất tiêu biểu",
              "Đặc tính trên Receptor & Ý nghĩa thực hành"
            ],
            "rows": [
              [
                "Chủ vận đầy đủ (Full agonist)",
                "Morphine, Fentanyl, Methadone, Oxycodone",
                "Hoạt hóa mạnh receptor µ; hiệu lực giảm đau không có trần nhưng nguy cơ ức chế hô hấp tăng tuyến tính theo liều"
              ],
              [
                "Chủ vận một phần (Partial agonist)",
                "Buprenorphine",
                "Ái lực gắn µ rất cao, hoạt tính nội tại thấp hơn (hiệu ứng trần); dùng sai thời điểm ở người nghiện gây hội chứng cai cấp"
              ],
              [
                "Chủ vận – Đối kháng hỗn hợp",
                "Pentazocine",
                "Tác động κ và đối kháng/một phần trên µ; có thể gây ảo giác/loạn cảm (dysphoria) và khởi phát hội chứng cai"
              ],
              [
                "Đối kháng cạnh tranh (Antagonist)",
                "Naloxone, Naltrexone",
                "Naloxone (IV/IM/SC/xịt mũi): đảo ngược ngộ độc cấp (t1/2 ngắn); Naltrexone (uống/tiêm dài hạn): hỗ trợ điều trị OUD/nghiện rượu"
              ]
            ]
          }
        },
        {
          "heading": "2. Tác dụng dược lý, Dược động học (M3G/M6G) và ADR của Morphine",
          "bullets": [
            "Tác dụng trên TKTW của Morphine: (1) Giảm đau chọn lọc mạnh ở cả tủy sống và não (vừa giảm cường độ vừa giảm cảm giác khổ sở/lo âu do đau, ít ảnh hưởng xúc giác, nhiệt độ); (2) An thần, buồn ngủ và gây sảng khoái (euphoria — nguy cơ lạm dụng); (3) ỨC CHẾ HÔ HẤP phụ thuộc liều do làm giảm độ nhạy của trung tâm hô hấp hành não với nồng độ CO₂ máu (dấu hiệu báo động sớm là buồn ngủ tăng dần, khó đánh thức trước khi nhịp thở chậm/ngừng thở!); (4) Co đồng tử nhỏ như đầu đinh (pinpoint pupils); (5) Ức chế trung tâm ho ở hành não; kích thích vùng nhận cảm hóa học CTZ gây buồn nôn/nôn.",
            "Tác dụng ngoại biên: (1) Tiêu hóa & đường mật: giảm nhu động, giảm tiết dịch nhưng tăng trương lực cơ vòng → gây TÁO BÓN rất thường gặp và kéo dài (hầu như không có hiện tượng dung nạp với táo bón nên phải chủ động dự phòng nhuận tràng!), đồng thời làm co thắt cơ vòng Oddi tăng áp lực đường mật; (2) Tiết niệu: tăng trương lực cơ thắt bàng quang và giảm phản xạ tiểu tiện gây BÍ TIỂU; (3) Tim mạch & da: giãn mạch ngoại vi và kích thích giải phóng histamin gây đỏ da, ngứa, hạ huyết áp (nhất là người giảm thể tích tuần hoàn); (4) Nội tiết (dùng kéo dài): ức chế trục dưới đồi – tuyến yên – sinh dục làm giảm testosterone.",
            "Dược động học cực kỳ quan trọng của Morphine: Hấp thu qua ruột khá tốt nhưng chịu chuyển hóa bước một mạnh tại gan và thành ruột nên sinh khả dụng đường uống (F) chỉ đạt khoảng 20–40% (trung bình ~30%). Liên hợp glucuronid tại gan tạo 2 chất chuyển hóa chính thải qua thận (~90% liều bài xuất qua nước tiểu trong 24 giờ, ~10% dạng không đổi, t1/2 ~2–3 giờ): Morphine-3-glucuronide (M3G, chiếm 50–60%, KHÔNG có tác dụng giảm đau) và Morphine-6-glucuronide (M6G, chiếm 5–15%, CÓ HOẠT TÍNH GIẢM ĐAU MẠNH và tích lũy kéo dài ở bệnh nhân SUY THẬN gây hôn mê, suy hô hấp muộn!).",
            "Phân biệt thuật ngữ: Dung nạp (tolerance — cần tăng liều để đạt cùng hiệu quả), Lệ thuộc thể chất (physical dependence — xuất hiện hội chứng cai khi ngừng đột ngột hoặc tiêm chất đối kháng) và Rối loạn sử dụng opioid (Opioid Use Disorder / nghiện — hành vi tìm kiếm, sử dụng cưỡng bức mất kiểm soát bất chấp hậu quả)."
          ]
        },
        {
          "heading": "3. Ngộ độc Opioid cấp và nguyên tắc sử dụng Naloxone",
          "bullets": [
            "Nhận diện ngộ độc opioid cấp: Tam chứng kinh điển gồm (1) Giảm ý thức / hôn mê + (2) Ức chế hô hấp (thở chậm, thở nông hoặc ngừng thở, tím tái, giảm SpO₂) + (3) Co đồng tử kiểu đầu đinh. Lưu ý lâm sàng: Không phải mọi ca đều đủ cả 3 dấu hiệu (đồng tử có thể không co nếu ngộ độc đa chất hoặc thiếu oxy não nặng), nên tuyệt đối không loại trừ ngộ độc opioid chỉ vì không thấy co đồng tử.",
            "Trình tự cấp cứu ban đầu theo ABC: (1) Gọi hỗ trợ cấp cứu, mở thông đường thở và HỖ TRỢ THÔNG KHÍ NGAY (oxy, bóp bóng qua mask, hoặc CPR nếu ngừng tuần hoàn — KHÔNG BAO GIỜ đứng chờ có naloxone mới bóp bóng hỗ trợ hô hấp!); (2) Dùng Naloxone (đối kháng cạnh tranh tại receptor opioid) theo quy trình cấp cứu, chuẩn độ/lặp lại nếu thông khí chưa hồi phục đủ; (3) Tiếp tục theo dõi sát tại cơ sở y tế sau khi bệnh nhân tỉnh lại vì thời gian bán thải của naloxone NGẮN HƠN nhiều opioid (đặc biệt methadone hoặc viên morphine giải phóng kéo dài) → nguy cơ TÁI ỨC CHẾ HÔ HẤP rất cao, đồng thời theo dõi hội chứng cai cấp và tầm soát các chất uống kèm (rượu, benzodiazepine)."
          ]
        },
        {
          "heading": "4. So sánh các Opioid quan trọng khác trong thực hành lâm sàng",
          "bullets": [
            "Fentanyl: Chủ vận µ tổng hợp rất mạnh, khởi phát cực nhanh khi tiêm (dùng trong gây mê/hồi sức). Dạng miếng dán qua da (transdermal patch) CHỈ dành cho đau mạn tính nặng ở bệnh nhân ĐÃ DUNG NẠP opioid (chống chỉ định cho đau cấp sau mổ/nhổ răng hoặc người chưa từng dùng opioid!); tuyệt đối không cắt miếng dán và tránh chườm nóng/sốt cao tại vùng dán vì nhiệt làm tăng vọt hấp thu thuốc gây tử vong.",
            "Methadone & Buprenorphine: Methadone là chủ vận µ tác dụng kéo dài dùng giảm đau và điều trị duy trì nghiện chất dạng thuốc phiện (OUD), nhưng tích lũy phức tạp, nhiều tương tác CYP và có nguy cơ KÉO DÀI KHOẢNG QT (xoắn đỉnh). Không bao giờ quy đổi liều giữa morphine, methadone và buprenorphine bằng một tỷ lệ cố định đơn giản.",
            "Pethidine (Meperidine): Ít được ưu tiên hiện nay vì chuyển hóa tạo chất chuyển hóa trung gian normeperidine tích lũy (nhất là khi dùng lặp lại/suy thận) gây kích thích thần kinh trung ương, rung giật và CO GIẬT.",
            "Tramadol: Cơ chế kép vừa chủ vận opioid yếu vừa ức chế tái thu hồi serotonin và noradrenaline; nguy cơ đặc trưng là làm giảm ngưỡng CO GIẬT và gây HỘI CHỨNG SEROTONIN khi phối hợp với SSRI, SNRI, MAOI hoặc linezolid.",
            "Loperamide: Opioid tác động ưu thế ở đám rối thần kinh ruột ngoại biên làm giảm nhu động điều trị tiêu chảy không xâm lấn (không có tác dụng giảm đau trung ương ở liều thường dùng); chống chỉ định trong lỵ cấp/tiêu chảy nhiễm khuẩn xâm nhập (sốt cao, phân máu), và nếu lạm dụng quá liều cao có thể gây loạn nhịp thất nguy hiểm."
          ],
          "table": {
            "headers": [
              "Hoạt chất Opioid",
              "Đặc điểm dược lý nổi bật",
              "Độc tính đặc hiệu & Lưu ý an toàn bắt buộc"
            ],
            "rows": [
              [
                "Morphine",
                "Chủ vận µ chuẩn; F uống ~30%; tạo M3G và M6G (có hoạt tính)",
                "Tích lũy M6G gây suy hô hấp kéo dài khi suy thận; táo bón, co cơ vòng Oddi, giải phóng histamin"
              ],
              [
                "Fentanyl",
                "Mạnh gấp nhiều lần morphine; tiêm khởi phát nhanh; có dạng dán da",
                "Miếng dán CHỈ dùng cho đau mạn ở người đã dung nạp opioid; không cắt miếng dán, tránh nguồn nhiệt"
              ],
              [
                "Methadone",
                "Chủ vận µ t1/2 dài, dùng giảm đau và điều trị duy trì OUD",
                "Tích lũy chậm dễ quá liều, kéo dài khoảng QT gây loạn nhịp, quy đổi liều phi tuyến tính"
              ],
              [
                "Pethidine (Meperidine)",
                "Opioid tổng hợp cũ",
                "Tạo chất chuyển hóa normeperidine gây độc TKTW và co giật; tránh dùng kéo dài"
              ],
              [
                "Tramadol & Loperamide",
                "Tramadol: µ yếu + tăng 5-HT/NE; Loperamide: opioid ngoại biên trị tiêu chảy",
                "Tramadol: co giật, hội chứng serotonin. Loperamide: cấm dùng trong lỵ; quá liều gây loạn nhịp tim"
              ]
            ]
          }
        }
      ],
      "clinicalPearls": [
        "Liên hệ Răng Hàm Mặt: Trong đau cấp sau phẫu thuật răng miệng (như phẫu thuật nhổ răng khôn mọc lệch), NSAID phối hợp Paracetamol là nền tảng giảm đau đa mô thức hiệu quả hơn và an toàn hơn nhiều so với kê đơn opioid đầu tay. Nếu buộc phải dùng tramadol ngắn ngày ở bệnh nhân không dùng được NSAID, phải rà soát kỹ tiền sử động kinh và các thuốc chống trầm cảm (SSRI/SNRI/MAOI) để tránh co giật và hội chứng serotonin.",
        "Cảnh báo sinh tử về miếng dán Fentanyl: Tuyệt đối KHÔNG dán miếng dán fentanyl để giảm đau cấp sau mổ hay sau chấn thương hàm mặt ở người chưa dung nạp opioid, không cắt đôi miếng dán và không đắp chăn điện/túi chườm ấm lên vùng dán.",
        "Ở bệnh nhân dùng opioid, 'buồn ngủ tăng dần, gọi hỏi đáp ứng chậm' chính là dấu hiệu cảnh báo sớm của ức chế hô hấp sắp ngừng thở, chứ không được chủ quan coi là 'bệnh nhân hết đau nên ngủ ngon'.",
        "Phối hợp Opioid với Benzodiazepine (hoặc rượu, thuốc ngủ Z-drugs) tạo tác dụng hiệp đồng ức chế trung tâm hô hấp cực mạnh, là nguyên nhân hàng đầu gây tử vong do quá liều thuốc kê đơn.",
        "Khi bệnh nhân ngộ độc Methadone hoặc Morphine giải phóng kéo dài đã tỉnh và tự thở lại ngay sau tiêm Naloxone tĩnh mạch, tuyệt đối KHÔNG cho xuất viện sớm vì Naloxone hết tác dụng nhanh sẽ khiến bệnh nhân rơi trở lại vào hôn mê và ngừng thở (re-narcosis)."
      ],
      "flashcards": [
        {
          "id": "duocly-05-fc01",
          "front": "Cơ chế truyền tín hiệu phân tử ở mức tiền synap và hậu synap khi Morphine gắn vào receptor opioid (µ) là gì?",
          "back": "Receptor bắt cặp Gi/o làm giảm cAMP: ở tiền synap đóng kênh Ca²⁺ làm giảm giải phóng glutamate và chất P; ở hậu synap mở kênh K⁺ đi ra gây ưu phân cực màng neuron.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-05-fc02",
          "front": "Vì sao sinh khả dụng đường uống của Morphine chỉ đạt khoảng 20–40% (trung bình ~30%) và chất chuyển hóa nào gây nguy hiểm khi suy thận?",
          "back": "Do chịu chuyển hóa bước một mạnh tại gan/ruột (liên hợp glucuronid). Chất chuyển hóa Morphine-6-glucuronide (M6G, 5–15%) có hoạt tính giảm đau mạnh sẽ tích lũy khi suy thận gây ức chế hô hấp kéo dài.",
          "tag": "PK/PD"
        },
        {
          "id": "duocly-05-fc03",
          "front": "Tam chứng lâm sàng kinh điển của ngộ độc Opioid cấp là gì?",
          "back": "1) Giảm ý thức / hôn mê.\n2) Ức chế hô hấp (thở chậm, thở nông hoặc ngừng thở).\n3) Co đồng tử nhỏ kiểu đầu đinh (pinpoint pupils — lưu ý vắng mặt dấu hiệu này không loại trừ ngộ độc).",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-05-fc04",
          "front": "Vì sao sau khi tiêm Naloxone giúp bệnh nhân ngộ độc Opioid tỉnh lại, bắt buộc phải tiếp tục theo dõi sát hô hấp trong nhiều giờ?",
          "back": "Vì thời gian tác dụng của Naloxone ngắn hơn nhiều opioid (như methadone, morphine giải phóng kéo dài), người bệnh rất dễ bị tái ức chế hô hấp khi naloxone hết hiệu lực.",
          "tag": "Chất giải độc"
        },
        {
          "id": "duocly-05-fc05",
          "front": "Điều gì xảy ra nếu tiêm Buprenorphine hoặc Pentazocine cho một người đang lệ thuộc nặng vào Morphine/Heroin?",
          "back": "Có thể khởi phát hội chứng cai opioid cấp tính do buprenorphine (chủ vận một phần ái lực cao) hoặc pentazocine (chủ vận - đối kháng) đẩy chủ vận đầy đủ ra khỏi receptor µ.",
          "tag": "Tương tác thuốc"
        },
        {
          "id": "duocly-05-fc06",
          "front": "Những quy tắc an toàn bắt buộc khi sử dụng Fentanyl dạng miếng dán qua da là gì?",
          "back": "Chỉ dùng cho đau mạn tính nặng ở người ĐÃ dung nạp opioid (không dùng cho đau cấp hay opioid-naive), không cắt miếng dán và tránh tiếp xúc nhiệt độ cao (sốt cao, chườm nóng) làm tăng hấp thu quá liều.",
          "tag": "Chống chỉ định"
        },
        {
          "id": "duocly-05-fc07",
          "front": "Độc tính tim mạch đặc trưng cần cảnh giác của Methadone là gì?",
          "back": "Kéo dài khoảng QT trên điện tâm đồ làm tăng nguy cơ loạn nhịp thất (xoắn đỉnh), bên cạnh nguy cơ tích lũy gây ức chế hô hấp muộn do thời gian bán thải dài và biến thiên.",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-05-fc08",
          "front": "Vì sao Pethidine (Meperidine) không được khuyến cáo dùng kéo dài để giảm đau, đặc biệt ở bệnh nhân suy thận?",
          "back": "Do tích lũy chất chuyển hóa có độc tính thần kinh là normeperidine gây bồn chồn, rung giật cơ và co giật.",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-05-fc09",
          "front": "Hai nguy cơ thần kinh đặc trưng của Tramadol liên quan đến cơ chế ức chế tái thu hồi serotonin và noradrenaline là gì?",
          "back": "Làm giảm ngưỡng co giật (nguy cơ co giật) và khởi phát hội chứng serotonin khi phối hợp với các thuốc serotonergic (SSRI, SNRI, MAOI, linezolid).",
          "tag": "Tương tác thuốc"
        }
      ],
      "questions": [
        {
          "id": "duocly-05-q01",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Khi morphine gắn và hoạt hóa receptor opioid µ trên tế bào thần kinh dẫn truyền cảm giác đau, biến đổi ion nào sau đây xảy ra để ức chế dẫn truyền xung động đau?",
          "options": [
            "Hoạt hóa trực tiếp kênh Cl⁻ của phức hợp thụ thể GABA-A làm tăng tần suất mở kênh",
            "Đóng kênh Ca²⁺ tiền synap giảm tiết chất P/glutamate và mở kênh K⁺ hậu synap gây ưu phân cực",
            "Mở kênh Na⁺ phụ thuộc điện thế tiền synap và đóng kênh Cl⁻ hậu synap gây khử cực kéo dài",
            "Kích thích adenylate cyclase làm tăng vọt cAMP nội bào và giải phóng noradrenaline"
          ],
          "answerIndex": 1,
          "explanation": "Receptor opioid bắt cặp protein Gi/o làm giảm cAMP, đóng kênh Ca²⁺ phụ thuộc điện thế ở tiền synap (giảm phóng thích glutamate, substance P) và tăng dòng K⁺ đi ra ở hậu synap gây ưu phân cực màng neuron."
        },
        {
          "id": "duocly-05-q02",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Ở bệnh nhân suy thận mạn nặng, việc dùng morphine lặp lại dễ gây an thần sâu và ức chế hô hấp kéo dài chủ yếu do sự tích lũy của chất chuyển hóa nào sau đây?",
          "options": [
            "Normeperidine là sản phẩm khử methyl tại gan gây ức chế trực tiếp hành não",
            "Acid para-aminobenzoic (PABA) là sản phẩm thủy phân ester trong huyết tương",
            "Morphine-3-glucuronide (M3G) chiếm 55% liều có hoạt tính giảm đau gấp mười lần",
            "Morphine-6-glucuronide (M6G) là chất chuyển hóa có hoạt tính giảm đau thải trừ qua thận"
          ],
          "answerIndex": 3,
          "explanation": "Morphine liên hợp glucuronid tạo M3G (50–60%, không có tác dụng giảm đau đáng kể) và M6G (5–15%, có hoạt tính giảm đau mạnh trên receptor µ). Cả hai thải qua thận nên khi suy thận, M6G tích lũy gây độc tính quá liều kéo dài."
        },
        {
          "id": "duocly-05-q03",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Theo phân loại dược lực học trên receptor opioid, cặp thuốc nào sau đây lần lượt tương ứng với 'chất chủ vận một phần' và 'chất đối kháng cạnh tranh dùng cấp cứu ngộ độc cấp'?",
          "options": [
            "Morphine và Loperamide",
            "Methadone và Pentazocine",
            "Fentanyl và Naltrexone",
            "Buprenorphine và Naloxone"
          ],
          "answerIndex": 3,
          "explanation": "Buprenorphine là chất chủ vận một phần trên receptor µ (có hiệu ứng trần tương đối); Naloxone là chất đối kháng cạnh tranh tại receptor opioid dùng đảo ngược ức chế hô hấp trong ngộ độc opioid cấp."
        },
        {
          "id": "duocly-05-q04",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Cơ chế chính khiến morphine và các opioid chủ vận µ gây ức chế hô hấp nguy hiểm phụ thuộc liều là gì?",
          "options": [
            "Kích thích giải phóng bradykinin phế quản gây co thắt tắc nghẽn đường thở nhỏ",
            "Ức chế sản xuất chất hoạt diện surfactant làm xẹp toàn bộ phế nang hai đáy phổi",
            "Làm giảm độ nhạy cảm và đáp ứng của trung tâm hô hấp ở thân não đối với CO₂",
            "Gây phong bế cạnh tranh receptor nicotinic Nm làm liệt cơ hoành ngoại biên"
          ],
          "answerIndex": 2,
          "explanation": "Opioid ức chế trực tiếp trung tâm hô hấp ở hành não bằng cách làm giảm đáp ứng của trung tâm này với sự tăng phân áp CO₂ trong máu, dẫn tới giảm cả tần số thở và thể tích thông khí phút."
        },
        {
          "id": "duocly-05-q05",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Tác dụng dược lý nào sau đây của morphine trên cơ trơn ngoại biên giải thích việc người bệnh dùng morphine kéo dài luôn cần được chủ động dự phòng bằng thuốc nhuận tràng?",
          "options": [
            "Tăng hấp thu muối mật tại hồi tràng gây kết tủa phân cứng nhưng tự hết sau 3 ngày dùng",
            "Ức chế hệ vi khuẩn chí đường ruột tương tự kháng sinh phổ rộng gây viêm đại tràng giả mạc",
            "Giãn toàn bộ cơ vòng môn vị và cơ vòng hậu môn gây liệt ruột mất trương lực thoáng qua",
            "Giảm nhu động đẩy, giảm tiết dịch ruột và tăng trương lực cơ thắt gây táo bón bền vững"
          ],
          "answerIndex": 3,
          "explanation": "Morphine làm giảm nhu động tống đẩy, giảm tiết dịch ruột và tăng trương lực cơ trơn/cơ vòng tiêu hóa gây táo bón rất thường gặp và kéo dài (ít phát triển dung nạp), nên cần dự phòng nhuận tràng khi dùng dài ngày."
        },
        {
          "id": "duocly-05-q06",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Phát biểu nào sau đây là ĐÚNG về đặc điểm dược lý và an toàn của loperamide?",
          "options": [
            "Là opioid tác động chủ yếu ngoại biên trên nhu động ruột; quá liều cao có thể gây loạn nhịp tim nguy hiểm",
            "Là thuốc lựa chọn đầu tay cho tiêu chảy phân máu kèm sốt cao nghi ngờ lỵ trực khuẩn cấp",
            "Là chất đối kháng chọn lọc receptor µ tại não dùng để cắt cơn sảng khoái ở người nghiện heroin",
            "Là thuốc giảm đau trung ương mạnh dùng thay thế morphine cho đau sau phẫu thuật hàm mặt"
          ],
          "answerIndex": 0,
          "explanation": "Loperamide là opioid tác động chủ yếu ở ngoại biên làm giảm nhu động ruột trong một số tiêu chảy không xâm lấn (không dùng như thuốc giảm đau toàn thân, chống chỉ định khi nghi lỵ/tiêu chảy viêm nặng; dùng liều quá cao gây loạn nhịp tim nguy hiểm)."
        },
        {
          "id": "duocly-05-q07",
          "type": "concept",
          "difficulty": "hard",
          "stem": "Khi so sánh hồ sơ độc tính của các opioid tổng hợp, mối ghép cặp 'Hoạt chất – Độc tính đặc trưng cần cảnh giác' nào sau đây là chính xác theo bài giảng?",
          "options": [
            "Fentanyl – tích lũy chất chuyển hóa gây vàng da ứ mật tự miễn sau liều tiêm duy nhất",
            "Methadone – nguy cơ tích lũy và gây kéo dài khoảng QT; Pethidine – tích lũy normeperidine gây độc thần kinh",
            "Buprenorphine – luôn gây co cứng cơ vân kèm tăng thân nhiệt ác tính qua kênh RYR1",
            "Morphine – ức chế tái thu hồi serotonin mạnh gây hội chứng serotonin ngay ở liều thấp đơn trị"
          ],
          "answerIndex": 1,
          "explanation": "Methadone có thời gian bán thải dài, dễ tích lũy và có nguy cơ kéo dài khoảng QT; Pethidine (meperidine) tạo chất chuyển hóa normeperidine gây độc thần kinh trung ương (co giật) nên tránh dùng kéo dài; còn hội chứng serotonin điển hình ở tramadol/pethidine khi phối hợp thuốc serotonergic."
        },
        {
          "id": "duocly-05-q08",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 64 tuổi sau phẫu thuật kết hợp xương được tiêm tĩnh mạch morphine giảm đau. Hai giờ sau, điều dưỡng ghi nhận bệnh nhân ngủ gà tăng dần, rất khó đánh thức, tần số thở 7 lần/phút, thở nông và SpO₂ giảm còn 86%. Trình tự xử trí cấp cứu nào đúng nguyên tắc bài giảng?",
          "options": [
            "Gọi cấp cứu, mở đường thở hỗ trợ thông khí/oxy ngay, dùng naloxone theo quy trình và theo dõi tái ức chế",
            "Tiêm ngay flumazenil tĩnh mạch và giữ nguyên liều morphine truyền nền để tránh đau bật lại sau mổ",
            "Đợi kết quả khí máu động mạch xác nhận tăng CO₂ rồi mới quyết định có hỗ trợ hô hấp hay không",
            "Tiêm một liều naloxone duy nhất rồi chuyển ngay bệnh nhân về buồng thường không cần theo dõi thêm"
          ],
          "answerIndex": 0,
          "explanation": "Khi nghi ngộ độc opioid có suy hô hấp, ưu tiên sống còn là ABC: gọi hỗ trợ, mở đường thở và hỗ trợ thông khí (oxy/bóp bóng-mask) ngay lập tức không chờ naloxone, sau đó dùng naloxone theo quy trình và bắt buộc theo dõi sát nguy cơ tái ức chế hô hấp."
        },
        {
          "id": "duocly-05-q09",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nữ 28 tuổi chưa từng sử dụng opioid, vừa trải qua phẫu thuật nhổ 2 răng khôn hàm dưới mọc ngầm và than đau nhiều. Đề xuất kê đơn nào sau đây là SAI nguyên tắc an toàn và chống chỉ định của chế phẩm opioid?",
          "options": [
            "Dán miếng dán fentanyl qua da (và cắt nửa miếng dán để giảm liều) nhằm giảm đau cấp sau nhổ răng",
            "Áp dụng giảm đau đa mô thức ưu tiên phối hợp NSAID với paracetamol kèm chườm lạnh ngoài má",
            "Khai thác kỹ tiền sử bệnh lý hô hấp, thận, gan và các thuốc an thần dùng kèm trước khi kê thuốc giảm đau",
            "Đánh giá mức độ đau, nguyên nhân sưng đau tại ổ răng và hướng dẫn mục tiêu theo dõi rõ ràng"
          ],
          "answerIndex": 0,
          "explanation": "Miếng dán fentanyl qua da CHỈ chỉ định cho đau mạn tính nặng ở người bệnh ĐÃ dung nạp opioid; chống chỉ định dùng cho đau cấp sau mổ/nhổ răng hoặc người chưa dung nạp opioid, và tuyệt đối không được cắt miếng dán vì gây giải phóng thuốc ồ ạt gây ngừng thở tử vong."
        },
        {
          "id": "duocly-05-q10",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nam 41 tuổi có tiền sử động kinh và đang uống fluoxetine (SSRI) điều trị trầm cảm, đến khám vì đau cấp vùng khớp thái dương hàm và dị ứng với NSAID. Vì sao bác sĩ cần đặc biệt tránh hoặc hết sức thận trọng khi kê tramadol cho bệnh nhân này?",
          "options": [
            "Vì tramadol gây thủy phân men răng và loét hoại tử xương hàm ngay sau liều uống đầu tiên",
            "Vì tramadol đối kháng cạnh tranh tại receptor µ gây hội chứng cai cấp ở người dùng SSRI",
            "Vì tramadol làm giảm ngưỡng co giật và phối hợp với SSRI làm tăng nguy cơ hội chứng serotonin",
            "Vì tramadol bị fluoxetine cảm ứng phân hủy hoàn toàn ngay tại niêm mạc ruột non"
          ],
          "answerIndex": 2,
          "explanation": "Tramadol vừa tác động lên receptor opioid vừa ức chế tái thu hồi serotonin/noradrenaline; thuốc làm tăng nguy cơ khởi phát cơn co giật (đặc biệt ở người có tiền sử động kinh) và gây hội chứng serotonin nguy hiểm khi dùng chung với SSRI như fluoxetine (ngoài ra fluoxetine còn ức chế CYP2D6 làm giảm chuyển hóa tramadol)."
        },
        {
          "id": "duocly-05-q11",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Một bệnh nhân nam 52 tuổi đang điều trị ung thư giai đoạn cuối bằng morphine đường uống kéo dài, ban đêm lo âu mất ngủ nên tự uống thêm diazepam (benzodiazepine) và uống rượu. Nguy cơ nghiêm trọng nhất của sự phối hợp này là gì?",
          "options": [
            "Rượu cảm ứng glucuronid hóa tức thì làm tăng thải hết morphine gây cơn tăng huyết áp cấp",
            "Tạo phức kết tủa không tan tại ống thận gây vô niệu tắc nghẽn cơ học ngay trong đêm",
            "Hiệp đồng ức chế thần kinh trung ương dẫn tới an thần sâu, ức chế hô hấp, hôn mê và tử vong",
            "Diazepam đối kháng tại receptor µ làm mất hoàn toàn tác dụng giảm đau ung thư của morphine"
          ],
          "answerIndex": 2,
          "explanation": "Phối hợp opioid với benzodiazepine, rượu hoặc các thuốc ngủ/an thần khác gây hiệp đồng ức chế thần kinh trung ương làm tăng vọt nguy cơ an thần sâu, ức chế hô hấp, hôn mê và tử vong."
        },
        {
          "id": "duocly-05-q12",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân đang tham gia chương trình điều trị rối loạn sử dụng opioid dự kiến chuyển sang dùng naltrexone (chất đối kháng receptor opioid) để phòng tái phát. Điều kiện bắt buộc nào phải được đảm bảo trước khi cho liều naltrexone đầu tiên?",
          "options": [
            "Chỉ dùng naltrexone khi xét nghiệm nước tiểu vẫn còn dương tính mạnh với morphine tự do",
            "Phải đảm bảo người bệnh đã ngưng hoàn toàn opioid đủ thời gian quy định để tránh khởi phát hội chứng cai cấp",
            "Phải phối hợp đồng thời với lorazepam liều cao trong 4 tuần đầu để tăng hiệu lực gắn receptor",
            "Phải tiêm một liều nạp methadone buổi sáng cùng ngày để làm bão hòa trước các receptor κ"
          ],
          "answerIndex": 1,
          "explanation": "Naltrexone là chất đối kháng receptor opioid tác dụng kéo dài; nếu người bệnh vẫn còn opioid lưu hành trong cơ thể mà uống naltrexone sẽ bị đẩy opioid khỏi receptor đột ngột, khởi phát hội chứng cai cấp tính dữ dội."
        }
      ]
    },
    {
      "id": "duocly-06",
      "title": "Thuốc gây mê và Thuốc gây tê",
      "sourceFiles": [
        {
          "name": "Thuốc gây mê, gây tê.pdf",
          "driveId": "13V2PCWyC9trCa60G-YzRlVrMWnni-ptO"
        }
      ],
      "objectives": [
        "Trình bày được định nghĩa, tiêu chuẩn thuốc mê tốt, cơ chế phân tử (GABA-A, NMDA) và vai trò của phối hợp thuốc tiền mê trong gây mê cân bằng.",
        "Phân tích được mối quan hệ giữa hệ số phân bố máu/khí với tốc độ khởi mê – tỉnh mê, và giữa chỉ số MAC với hiệu lực của thuốc mê đường hô hấp.",
        "So sánh được đặc điểm dược lý, chỉ định và độc tính đặc hiệu của các thuốc mê hô hấp (halothan, isofluran, sevofluran, N2O), thuốc mê tĩnh mạch (propofol, thiopental, etomidat, ketamin) và cấp cứu tăng thân nhiệt ác tính bằng dantrolene.",
        "Phân biệt được cấu trúc, chuyển hóa và nguy cơ dị ứng giữa thuốc gây tê nhóm Ester (procain) và nhóm Amid (lidocain, bupivacain, mepivacain), cùng cơ chế phong bế kênh Na⁺ từ phía nội bào.",
        "Vận dụng được vào thực hành Răng Hàm Mặt: thứ tự mất cảm giác, thất bại gây tê ở ổ viêm mủ toan hóa, nguyên tắc phối hợp adrenalin và nhận diện Hội chứng ngộ độc toàn thân do thuốc tê (LAST)."
      ],
      "overview": "Thuốc gây mê ức chế có hồi phục hệ thần kinh trung ương làm mất ý thức, cảm giác, phản xạ và giãn cơ trong khi vẫn duy trì tuần hoàn – hô hấp; còn thuốc gây tê phong bế có hồi phục kênh Na⁺ phụ thuộc điện thế làm mất cảm giác cục bộ tại vùng can thiệp mà người bệnh vẫn tỉnh táo. Đây là bài học trọng tâm bậc nhất đối với bác sĩ Răng Hàm Mặt: từ việc hiểu vì sao thuốc tê nhóm amid (lidocain, mepivacain) an toàn ít dị ứng hơn nhóm ester (procain sinh PABA), vì sao gây tê thất bại trong ổ áp-xe răng có pH acid, vai trò và vùng cấm của thuốc co mạch adrenalin, cho tới nhận diện sớm dấu hiệu vị kim loại/ù tai của ngộ độc thuốc tê toàn thân (LAST).",
      "sections": [
        {
          "heading": "1. Đại cương Thuốc gây mê, Cơ chế phân tử và Cấp cứu Tăng thân nhiệt ác tính",
          "bullets": [
            "Định nghĩa & phối hợp gây mê cân bằng: Không có một thuốc mê đơn lẻ nào đạt đủ 5 tiêu chuẩn lý tưởng (mê đủ mạnh, khởi mê/tỉnh nhanh êm dịu, giãn cơ/mất phản xạ tốt, biên độ an toàn rộng, bền vững không cháy nổ), nên lâm sàng luôn phối hợp thuốc tiền mê/hỗ trợ: an thần giải lo âu (midazolam, diazepam), giảm đau opioid (fentanyl, morphin), hủy phó giao cảm giảm tiết/chống nhịp chậm phản xạ (atropin, scopolamin), kháng histamin chống nôn (promethazin) và giãn cơ vân (succinylcholine, tubocurarin — lưu ý thuốc giãn cơ KHÔNG làm mất ý thức hay giảm đau!).",
            "Hai cơ chế phân tử chính của thuốc mê: (1) Tăng dẫn truyền ỨC CHẾ qua thụ thể GABA-A (mở kênh Cl⁻ đi vào neuron gây ưu phân cực): điển hình là Propofol, Etomidat, Thiopental và các thuốc mê bốc hơi nhóm halogen (sevofluran, isofluran); (2) Giảm dẫn truyền KÍCH THÍCH do đối kháng thụ thể NMDA của glutamate (khóa dòng Na⁺/Ca²⁺ đi vào neuron): điển hình là Ketamin và N2O (gây mê phân ly kèm giảm đau mạnh).",
            "Bốn thời kỳ gây mê lịch sử theo Guedel (với ether): Thời kỳ I (Giảm đau — đến khi mất ý thức) → Thời kỳ II (Kích thích — vỏ não bị ức chế làm thoát ức chế dưới vỏ gây giãy giụa, nôn, co thắt thanh quản; nguy hiểm dễ tai biến nhất, nay được rút ngắn nhờ khởi mê tĩnh mạch bằng propofol/thiopental) → Thời kỳ III (Phẫu thuật — thở đều, mất phản xạ, độ 2–3 là đích phẫu thuật) → Thời kỳ IV (Liệt hành tủy do quá liều → ngừng thở, ngừng tim).",
            "Tăng thân nhiệt ác tính (Malignant Hyperthermia — MH): Cấp cứu tối khẩn khởi phát bởi THUỐC MÊ BAY HƠI hoặc SUCCINYLCHOLINE ở người nhạy cảm di truyền (đột biến kênh Ca²⁺ RYR1 của lưới cơ tương; lưu ý N2O và thuốc mê tĩnh mạch KHÔNG khởi phát cơn). Giải phóng Ca²⁺ ồ ạt gây co cơ kéo dài, cạn ATP, tăng sinh CO₂ và nhiệt, tiêu cơ vân. Dấu hiệu SỚM: CO₂ cuối thì thở ra (EtCO₂) tăng vọt bất thường, nhịp nhanh, cứng cơ (co cứng cơ cắn!), toan hỗn hợp; sốt rất cao và tăng K⁺ máu/myoglobin niệu xuất hiện MUỘN hơn (không chờ sốt cao mới xử trí!). Xử trí ngay: Ngừng thuốc khởi phát, thở O₂ 100% lưu lượng cao, tiêm tĩnh mạch nhanh DANTROLENE 2,5 mg/kg (ức chế giải phóng Ca²⁺ từ lưới cơ tương; tuyệt đối tránh phối hợp dantrolene với thuốc chẹn kênh Ca²⁺!), làm mát tích cực khi > 39°C (ngừng làm mát khi < 38°C), điều chỉnh tăng K⁺/toan máu và hồi sức ≥ 24 giờ."
          ]
        },
        {
          "heading": "2. Thuốc gây mê đường hô hấp (Hệ số máu/khí & MAC) và đường tĩnh mạch",
          "bullets": [
            "Hệ số phân bố máu/khí quyết định TỐC ĐỘ KHỞI MÊ VÀ TỈNH MÊ: Hệ số máu/khí càng THẤP (thuốc ít tan trong máu: Desfluran 0,42; N2O 0,47; Sevofluran 0,69) → máu nhanh bão hòa ('bình chứa nhỏ'), áp suất riêng phần trong phế nang và não tăng vọt → KHỞI MÊ CỰC NHANH, TỈNH NHANH. Ngược lại hệ số máu/khí CAO (tan nhiều trong máu: Halothan 2,30; Methoxyfluran 12) → máu giữ thuốc như 'bình chứa lớn' → KHỞI MÊ CHẬM, TỈNH CHẬM.",
            "Chỉ số MAC (Nồng độ phế nang tối thiểu ở 1 atm ngăn đáp ứng vận động khi rạch da ở 50% bệnh nhân) phản ánh HIỆU LỰC GÂY MÊ (nghịch đảo với MAC): MAC càng thấp hiệu lực càng mạnh (Methoxyfluran 0,16%; Halothan 0,75%; Isofluran 1,40%; Enfluran 1,7%; Sevofluran 2,0%; Desfluran 6–7%; Nitrogen oxyd N2O có MAC = 105% nên hiệu lực rất yếu, gây mê không hoàn toàn, bắt buộc phải phối hợp thuốc khác). MAC giảm dần ở người cao tuổi.",
            "Đặc điểm & độc tính riêng thuốc mê hô hấp: Halothan gây mê mạnh, không kích ứng đường thở (giãn phế quản) nhưng giảm đau/giãn cơ vân yếu, giãn cơ trơn tử cung mạnh (nguy cơ băng huyết sản khoa), tăng áp lực nội sọ, làm TĂNG NHẠY CẢM CƠ TIM VỚI CATECHOLAMINE (dễ rung thất/loạn nhịp khi gặp adrenalin!) và hiếm gặp viêm gan miễn dịch nặng (do protein gan bị trifluoroacetyl hóa, tăng khi tái phơi nhiễm). Isofluran/Enfluran giãn cơ tốt hơn, không độc gan nhưng kích ứng đường thở hơn, enfluran liều cao gây sóng động kinh trên EEG. Methoxyfluran bỏ dùng gây mê vì giải phóng ion fluor tự do gây độc thận. N2O giảm đau tốt, mê nhanh nhưng không giãn cơ, nguy cơ thiếu O₂ khuếch tán và ức chế tủy xương khi tiếp xúc kéo dài.",
            "Thuốc mê đường tĩnh mạch: (1) Propofol: thuốc mê tĩnh mạch quan trọng nhất hiện nay — khởi mê nhanh, tỉnh rất nhanh, êm dịu, ít nôn sau mổ, ít độc gan thận nhưng gây tụt huyết áp và ức chế hô hấp; (2) Ketamin (chẹn NMDA): gây mê phân ly, là thuốc mê tĩnh mạch DUY NHẤT vừa giảm đau mạnh vừa kích thích giao cảm làm tăng nhịp tim, tăng huyết áp và giãn phế quản → chỉ định tốt cho bệnh nhân hen phế quản hoặc sốc/trụy mạch, nhưng ADR gây ảo giác/mê sảng khi tỉnh; (3) Etomidat: ổn định huyết động và hô hấp nhất → ưu tiên cho bệnh nhân suy giảm tưới máu cơ tim/bệnh tim mạch nặng; (4) Thiopental (barbiturat): không làm tăng áp lực nội sọ → dùng được cho bệnh nhân phù não, nhưng ức chế tim mạch/hô hấp mạnh."
          ],
          "table": {
            "headers": [
              "Thuốc gây mê",
              "Thông số / Cơ chế chính",
              "Ưu điểm & Chỉ định nổi bật",
              "Nhược điểm / Độc tính đặc trưng"
            ],
            "rows": [
              [
                "Sevofluran & Desfluran",
                "Máu/khí thấp (0,69 & 0,42); MAC 2,0% & 6–7%",
                "Khởi mê và hồi tỉnh rất nhanh; ứng dụng chính hiện nay",
                "Có thể khởi phát tăng thân nhiệt ác tính ở cơ địa RYR1"
              ],
              [
                "Halothan",
                "Máu/khí 2,30; MAC 0,75% (hiệu lực rất mạnh)",
                "Không kích ứng niêm mạc hô hấp, giãn phế quản",
                "Nhạy cảm cơ tim với catecholamine (loạn nhịp), giãn tử cung, tăng ICP, viêm gan miễn dịch"
              ],
              [
                "Nitrogen oxyd (N2O)",
                "Máu/khí 0,47; MAC 105% (chuyển hóa 0%)",
                "Khởi mê nhanh, giảm đau tốt, phối hợp hỗ trợ mê",
                "Mê yếu không hoàn toàn, không giãn cơ, dễ thiếu O₂ mô, ức chế tủy xương"
              ],
              [
                "Propofol & Etomidat",
                "Tĩnh mạch; hoạt hóa GABA-A tăng dòng Cl⁻",
                "Propofol: tỉnh êm, ít nôn; Etomidat: giữ ổn định huyết động cho bệnh tim mạch",
                "Propofol gây tụt huyết áp, ngừng thở khi tiêm nhanh; ít giảm đau"
              ],
              [
                "Ketamin",
                "Tĩnh mạch; đối kháng thụ thể NMDA của glutamate",
                "Giảm đau mạnh, tăng HA/nhịp tim, giãn phế quản (hen, sốc)",
                "Gây mê phân ly, rối loạn tâm thần / ảo giác lúc hồi tỉnh"
              ]
            ]
          }
        },
        {
          "heading": "3. Thuốc gây tê: Cấu trúc Ester vs Amid, Cơ chế kênh Na⁺ và Môi trường ổ viêm",
          "bullets": [
            "Cấu trúc 3 phần (cực ưa mỡ + chuỗi trung gian + cực ưa nước amin) chia thuốc tê làm 2 nhóm quyết định dược động học và dị ứng: (1) Nhóm đường nối ESTER (-COO-: Procain, Cocain, Tetracain): bị thủy phân rất nhanh ngay trong máu bởi enzym pseudocholinesterase (t1/2 procain chỉ ~1 phút) tạo ra acid para-aminobenzoic (PABA) — chính gốc PABA là tác nhân gây tỷ lệ DỊ ỨNG / SỐC PHẢN VỆ CAO và đối kháng làm mất tác dụng kháng khuẩn của kháng sinh nhóm Sulfamid; (2) Nhóm đường nối AMID (-NH-CO-: Lidocain, Prilocain, Etidocain, Mepivacain, Bupivacain — mẹo nhớ: tên thuốc có chữ 'i' đứng trước '-cain'): bền vững không bị thủy phân trong máu, chuyển hóa chậm tại gan qua hệ CYP450 (tốc độ từ nhanh đến chậm: Prilocaine > Etidocaine > Lidocaine [t1/2 ~1,8 giờ] > Mepivacaine > Bupivacaine [chậm nhất]) và RẤT HIẾM KHI GÂY DỊ ỨNG.",
            "Cơ chế 'ổn định màng' qua 2 dạng cân bằng B / BH⁺: Trong mô, thuốc tê tồn tại ở dạng base tự do không ion hóa (B) và dạng cation ion hóa (BH⁺). Dạng KHÔNG ION HÓA (B) ưa lipid mới xuyên qua được màng tế bào sợi thần kinh vào nội bào; bên trong tế bào, B nhận H⁺ chuyển lại thành dạng ION HÓA (BH⁺) gắn vào receptor bên trong lòng kênh Na⁺ phụ thuộc điện thế TỪ PHÍA NỘI BÀO (ưu tiên kênh đang mở hoặc bất hoạt → phong bế tăng theo tần số xung động), chặn dòng Na⁺ đi vào làm ngừng khử cực và dẫn truyền cảm giác.",
            "Giải thích thất bại gây tê tại ổ viêm mủ (áp-xe nha chu / quanh chóp cấp): Vùng mô viêm nhiễm có mủ có pH ACID (nhiều H⁺), làm chuyển dịch cân bằng của thuốc tê ngay ở dịch ngoại bào sang dạng ion hóa BH⁺ không tan trong lipid → thuốc không thể xuyên qua màng tế bào thần kinh vào nội bào nên mất tác dụng gây tê (đồng thời tiêm vào ổ mủ còn làm lan rộng nhiễm trùng — chống chỉ định tiêm ngấm trực tiếp vào mô viêm mủ!).",
            "Thứ tự mất cảm giác theo kích thước/myelin sợi thần kinh: Mất cảm giác Đau trước tiên → Lạnh → Nóng → Xúc giác nông → Xúc giác sâu → Vận động mất sau cùng; khi hết thuốc sự hồi phục diễn ra theo chiều ngược lại."
          ],
          "table": {
            "headers": [
              "Tiêu chí so sánh",
              "Nhóm Ester (Procain, Tetracain, Cocain)",
              "Nhóm Amid (Lidocain, Mepivacain, Bupivacain, Prilocain)"
            ],
            "rows": [
              [
                "Chuyển hóa & Thời gian bán thải",
                "Thủy phân cực nhanh trong huyết tương bởi pseudocholinesterase (t1/2 procain ~1 phút)",
                "Chuyển hóa tại gan qua hệ CYP450 (t1/2 lidocain ~1,8 giờ; thận trọng khi suy gan nặng/dùng chất ức chế CYP)"
              ],
              [
                "Nguy cơ quá mẫn / dị ứng",
                "Tần suất dị ứng, phản vệ CAO do sinh sản phẩm chuyển hóa PABA",
                "Rất hiếm gặp dị ứng thật sự; an toàn vượt trội trong thực hành nha khoa"
              ],
              [
                "Tương tác đặc hiệu với kháng sinh",
                "Gốc PABA đối kháng cạnh tranh làm mất tác dụng kháng khuẩn của Sulfamid",
                "Không sinh PABA nên không đối kháng với nhóm Sulfamid"
              ],
              [
                "Khả năng gây tê bề mặt niêm mạc",
                "Procain KHÔNG thấm qua niêm mạc (chỉ tiêm); Cocain và Tetracain thấm tốt",
                "Lidocain thấm niêm mạc TỐT (xịt 10%, gel bôi và tiêm); Bupivacain dùng tiêm tủy sống/ngoài màng cứng"
              ]
            ]
          }
        },
        {
          "heading": "4. Phối hợp Adrenalin, Hội chứng ngộ độc thuốc tê (LAST) và các hoạt chất trọng tâm RHM",
          "bullets": [
            "Tác dụng mạch máu tại chỗ & vai trò phối hợp Adrenalin (Epinephrine): Hầu hết thuốc tê tổng hợp đều gây GIÃN MẠCH tại chỗ (ngoại trừ Cocain gây co mạch do ức chế tái thu hồi NA, và Mepivacain hầu như không gây giãn mạch). Phối hợp thêm Adrenalin đem lại 3 lợi ích vàng trong tiểu phẫu RHM: (1) Co mạch tại chỗ làm giảm hấp thu thuốc tê vào máu → KÉO DÀI thời gian gây tê; (2) Giảm nồng độ đỉnh thuốc tê trong huyết tương → HẠN CHẾ nguy cơ ngộ độc toàn thân (LAST); (3) Giảm chảy máu giúp phẫu trường khô rõ. CẢNH BÁO CẤM KỴ: Tuyệt đối KHÔNG tiêm thuốc tê có pha adrenalin vào các vùng tuần hoàn tận cùng (đầu ngón tay, ngón chân, chóp/cánh mũi, dái tai, dương vật) vì co mạch tận gây thiếu máu hoại tử mô!",
            "Hội chứng ngộ độc toàn thân do thuốc tê (LAST — khi tiêm nhầm vào lòng mạch hoặc quá liều): (1) Trên TKTW diễn biến 2 pha điển hình: Pha KÍCH THÍCH xuất hiện trước (do ức chế chọn lọc các neuron ức chế vỏ não trước) với bồn chồn, lo âu, Ù TAI, VỊ KIM LOẠI TRONG MIỆNG, rung giật cơ → CO GIẬT toàn thân; tiếp theo là Pha ỨC CHẾ với lơ mơ, hôn mê, ngừng thở; (2) Trên Tuần hoàn: giãn mạch tụt huyết áp nặng, giảm co bóp, chậm nhịp, block dẫn truyền → loạn nhịp thất và ngừng tim (BUPIVACAIN có ái lực gắn kênh Na⁺ cơ tim rất chặt và lâu nên có ĐỘC TÍNH TRÊN TIM MẠNH NHẤT và khó hồi sức nhất!); (3) Trên Máu (đặc hiệu): Prilocain và Benzocain oxy hóa Fe²⁺ của hemoglobin thành Methemoglobin (MetHb) gây xanh tím và thiếu oxy mô.",
            "Bốn hoạt chất thuốc tê kinh điển cần thuộc lòng: (1) Procain (Novocain): hiệu lực yếu, t1/2 ngắn (30–45 phút), KHÔNG thấm niêm mạc (tuyệt đối không dùng gây tê bề mặt), dễ dị ứng do PABA; (2) Lidocain (Xylocain): mạnh gấp 3–4 lần procain, kéo dài 1–2 giờ, đa năng (xịt bề mặt 10%, gel bôi, tiêm ngấm/dẫn truyền nha khoa) và còn dùng truyền tĩnh mạch toàn thân điều trị LOẠN NHỊP THẤT (nhất là sau nhồi máu cơ tim); (3) Bupivacain (Marcain): mạnh gấp 4 lần lidocain, tác dụng rất dài (3–6 giờ+), hàng đầu cho tê tủy sống/ngoài màng cứng và đẻ không đau, độc tính tim cao nhất; (4) Mepivacain: hiệu lực tương đương lidocain nhưng KHÔNG gây giãn mạch tại chỗ → lựa chọn rất ưu việt trong nha khoa cho bệnh nhân có chống chỉ định dùng kèm thuốc co mạch adrenalin."
          ]
        }
      ],
      "clinicalPearls": [
        "Trọng tâm lâm sàng Răng Hàm Mặt #1: Khi gây tê nhổ răng ở bệnh nhân có áp-xe quanh chóp cấp/viêm mô tế bào đang sưng mủ, tuyệt đối KHÔNG chọc kim tiêm ngấm trực tiếp vào ổ viêm mủ (vừa không ăn tê do pH acid ion hóa thuốc thành BH⁺ không qua được màng thần kinh, vừa đẩy vi khuẩn lan sâu); giải pháp đúng là gây tê dẫn truyền (phong bế thân thần kinh ở xa ổ viêm, ví dụ gai Spix) nơi mô có pH sinh lý bình thường.",
        "Trọng tâm lâm sàng Răng Hàm Mặt #2: Với bệnh nhân có bệnh tim mạch nặng không ổn định, cường giáp chưa kiểm soát hoặc chống chỉ định dùng thuốc co mạch Adrenalin trên ghế nha, Mepivacain nguyên chất (không pha co mạch) là thuốc tê lý tưởng vì tự bản thân Mepivacain không gây giãn mạch nên vẫn giữ được thời gian tê đủ cho thủ thuật.",
        "Luôn hút ngược pít-tông ống tiêm (aspiration) trước khi bơm thuốc tê nha khoa để tránh bơm trực tiếp vào lòng mạch; nếu vừa tiêm bệnh nhân than 'thấy vị kim loại trong miệng, ù tai, tê quanh môi bất thường, nói nhảm', phải ngừng tiêm ngay vì đó là triệu chứng báo động sớm pha kích thích TKTW của hội chứng LAST trước khi lên cơn co giật!",
        "Bôi/xịt thuốc tê bề mặt chứa Benzocain (hoặc tiêm Prilocain liều cao) trong thủ thuật miệng họng có thể gây biến chứng đặc hiệu là Methemoglobin máu: bệnh nhân tím tái, máu màu nâu sẫm dù thở oxy.",
        "Đừng nhầm lẫn 2 thông số của thuốc mê hô hấp: Hệ số phân bố máu/khí quyết định TỐC ĐỘ khởi mê (càng nhỏ mê càng nhanh: Desfluran 0,42; N2O 0,47; Sevofluran 0,69), còn MAC quyết định HIỆU LỰC gây mê (MAC càng nhỏ thuốc càng mạnh: Halothan 0,75% mạnh hơn nhiều so với N2O 105%)."
      ],
      "flashcards": [
        {
          "id": "duocly-06-fc01",
          "front": "Mối liên hệ giữa Hệ số phân bố máu/khí và Chỉ số MAC với đặc tính lâm sàng của thuốc gây mê đường hô hấp là gì?",
          "back": "Hệ số phân bố máu/khí càng THẤP (ít tan trong máu như N2O, Desfluran, Sevofluran) → khởi mê và tỉnh mê càng NHANH.\nMAC càng THẤP (như Halothan 0,75%) → hiệu lực gây mê càng MẠNH.",
          "tag": "PK/PD"
        },
        {
          "id": "duocly-06-fc02",
          "front": "Tác nhân khởi phát, dấu hiệu nhận biết sớm và thuốc điều trị đặc hiệu biến chứng Tăng thân nhiệt ác tính (MH) trong gây mê là gì?",
          "back": "Khởi phát: Thuốc mê bay hơi halogen hoặc Succinylcholine (ở người đột biến RYR1).\nDấu hiệu sớm: EtCO₂ tăng bất thường, nhịp nhanh, cứng cơ (co cứng cơ cắn), toan máu.\nThuốc đặc hiệu: Dantrolene 2,5 mg/kg tiêm tĩnh mạch nhanh (tránh phối hợp CCB).",
          "tag": "Chất giải độc"
        },
        {
          "id": "duocly-06-fc03",
          "front": "Thuốc gây mê tĩnh mạch nào đối kháng thụ thể NMDA, có tác dụng giảm đau mạnh, giãn phế quản và làm tăng huyết áp/nhịp tim?",
          "back": "Ketamin (gây mê phân ly; phù hợp cho bệnh nhân hen phế quản hoặc sốc/trụy tim mạch, nhưng có ADR gây ảo giác khi hồi tỉnh).",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-06-fc04",
          "front": "Trình bày vai trò của dạng không ion hóa (B) và dạng ion hóa (BH⁺) trong cơ chế phong bế kênh Na⁺ của thuốc gây tê?",
          "back": "Dạng không ion hóa (B) ưa lipid giúp thuốc xuyên qua màng sợi thần kinh vào trong tế bào; tại nội bào B nhận H⁺ thành dạng ion hóa (BH⁺) gắn vào mặt trong kênh Na⁺ phụ thuộc điện thế để chặn dòng Na⁺ khử cực.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-06-fc05",
          "front": "Vì sao tiêm thuốc gây tê trực tiếp vào vùng mô đang viêm nhiễm có mủ lại không đạt hiệu quả gây tê?",
          "back": "Môi trường ổ viêm mủ có pH acid làm phần lớn thuốc tê bị chuyển thành dạng ion hóa (BH⁺) ngay ở bên ngoài tế bào, không thể xuyên qua màng lipid của sợi thần kinh để tới mặt trong kênh Na⁺.",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-06-fc06",
          "front": "Vì sao thuốc tê nhóm Ester (như Procain) dễ gây dị ứng/phản vệ hơn nhóm Amid (như Lidocain) và không dùng chung với kháng sinh Sulfamid?",
          "back": "Nhóm Ester bị pseudocholinesterase trong máu thủy phân sinh ra acid para-aminobenzoic (PABA) — tác nhân chính gây dị ứng và đồng thời đối kháng cạnh tranh làm mất tác dụng kháng khuẩn của Sulfamid.",
          "tag": "Tương tác thuốc"
        },
        {
          "id": "duocly-06-fc07",
          "front": "Ba lợi ích lâm sàng của việc phối hợp Adrenalin với thuốc gây tê và chống chỉ định vị trí tiêm bắt buộc nhớ là gì?",
          "back": "Lợi ích: (1) Kéo dài thời gian tê tại chỗ; (2) Giảm nồng độ đỉnh trong máu → giảm nguy cơ ngộ độc LAST; (3) Giảm chảy máu phẫu trường.\nCấm tiêm vào vùng tuần hoàn tận cùng (ngón tay, ngón chân, cánh mũi, dương vật) vì gây hoại tử.",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-06-fc08",
          "front": "Diễn biến 2 pha trên hệ thần kinh trung ương của Hội chứng ngộ độc toàn thân do thuốc tê (LAST) và thuốc tê có độc tính tim cao nhất là gì?",
          "back": "Pha kích thích xuất hiện trước: bồn chồn, ù tai, vị kim loại trong miệng → co giật; tiếp theo là pha ức chế: hôn mê, ngừng thở.\nThuốc tê có độc tính trên tim (loạn nhịp thất, ngừng tim khó cấp cứu) mạnh nhất là Bupivacain.",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-06-fc09",
          "front": "Đặc điểm khác biệt nào khiến Mepivacain rất được ưa chuộng trong nha khoa cho bệnh nhân không dùng được Adrenalin?",
          "back": "Mepivacain có hiệu lực tương đương Lidocain nhưng KHÔNG gây giãn mạch tại chỗ như đa số thuốc tê khác, nên dùng đơn độc không cần pha Adrenalin vẫn duy trì được hiệu quả tê.",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-06-fc10",
          "front": "Độc tính huyết học đặc hiệu của Prilocain và Benzocain là gì, và chỉ định toàn thân ngoài gây tê của Lidocain đường tĩnh mạch là gì?",
          "back": "Prilocain và Benzocain oxy hóa hemoglobin gây Methemoglobin máu (xanh tím, thiếu oxy mô).\nLidocain đường tĩnh mạch được chỉ định điều trị cấp cứu loạn nhịp thất (ngoại tâm thu thất, nhịp nhanh thất sau NMCT).",
          "tag": "Độc tính & ADR"
        }
      ],
      "questions": [
        {
          "id": "duocly-06-q01",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Ở các thuốc gây mê đường hô hấp (như desfluran, sevofluran, nitrogen oxyd), hệ số phân bố máu/khí thấp dẫn đến đặc tính dược động học lâm sàng nào sau đây?",
          "options": [
            "Thuốc có giá trị MAC cực thấp dưới 0,2% nên chỉ dùng đơn độc ở nồng độ vết để phẫu thuật bụng",
            "Thuốc ít tan trong máu nên áp suất riêng phần ở não tăng nhanh giúp khởi mê nhanh và tỉnh nhanh",
            "Thuốc tan rất nhiều trong máu tạo bình chứa lớn giúp duy trì mê kéo dài nhiều ngày sau ngừng thở máy",
            "Thuốc bị chuyển hóa trên 70% tại gan giải phóng ion fluor tự do gây suy thận ống thận cấp tính"
          ],
          "answerIndex": 1,
          "explanation": "Thuốc mê hô hấp có hệ số phân bố máu/khí thấp (desfluran 0,42; N2O 0,47; sevofluran 0,69) rất ít tan trong máu nên máu bão hòa nhanh, áp suất riêng phần tại não đạt cân bằng nhanh → khởi mê cực nhanh và hồi tỉnh nhanh."
        },
        {
          "id": "duocly-06-q02",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Khi so sánh chỉ số MAC của halothan (MAC = 0,75%) với nitrogen oxyd (N2O, MAC = 105%), kết luận dược lý nào sau đây là chính xác?",
          "options": [
            "Halothan hoàn toàn không bị chuyển hóa ở gan còn N2O bị chuyển hóa hơn 40% tạo chất gây viêm gan",
            "Nitrogen oxyd có hiệu lực gây mê mạnh gấp hơn một trăm lần so với halothan",
            "Halothan có hiệu lực gây mê rất mạnh còn N2O có hiệu lực gây mê yếu không thể đạt mê phẫu thuật đơn độc",
            "Nitrogen oxyd gây giãn cơ vân hoàn toàn ở nồng độ thấp còn halothan kích thích trung tâm vận mạch"
          ],
          "answerIndex": 2,
          "explanation": "MAC tỉ lệ nghịch với hiệu lực gây mê: Halothan có MAC = 0,75% nên hiệu lực gây mê rất mạnh (nhưng chuyển hóa > 40% ở gan), trong khi N2O có MAC = 105% (vượt 100% ở áp suất khí quyển thường) nên gây mê yếu, không giãn cơ, phải phối hợp thuốc khác."
        },
        {
          "id": "duocly-06-q03",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Thuốc gây mê đường tĩnh mạch nào sau đây hoạt động qua cơ chế đối kháng thụ thể NMDA của acid glutamic, vừa có tác dụng giảm đau mạnh vừa kích thích tuần hoàn – hô hấp phù hợp cho bệnh nhân sốc hoặc hen phế quản?",
          "options": [
            "Etomidat tác dụng cực nhanh",
            "Propofol nhũ tương tiêm tĩnh mạch",
            "Ketamin gây mê phân ly",
            "Thiopental dẫn xuất barbiturat"
          ],
          "answerIndex": 2,
          "explanation": "Ketamin đối kháng cạnh tranh tại thụ thể NMDA (khóa dòng Ca²⁺/Na⁺), tạo trạng thái gây mê phân ly kèm giảm đau mạnh, giãn phế quản và kích thích giao cảm làm tăng nhịp tim, tăng huyết áp (ADR đặc trưng là gây ảo giác lúc tỉnh)."
        },
        {
          "id": "duocly-06-q04",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Cơ chế tác dụng làm 'ổn định màng' ngăn cản dẫn truyền cảm giác đau của các thuốc gây tê tổng hợp (như lidocain) diễn ra theo trình tự phân tử nào?",
          "options": [
            "Thuốc gắn trực tiếp vào mặt ngoài kênh Ca²⁺ týp L tại cúc tận cùng làm tăng giải phóng chất P",
            "Dạng không ion hóa B xuyên qua màng vào nội bào rồi chuyển thành BH⁺ phong bế kênh Na⁺ từ phía nội bào",
            "Thuốc thủy phân lớp myelin bao quanh sợi trục vận động trước khi tác động lên sợi cảm giác đau",
            "Dạng ion hóa BH⁺ xuyên qua màng lipid rồi mở kênh Cl⁻ của thụ thể GABA-A ở ngoại biên"
          ],
          "answerIndex": 1,
          "explanation": "Dạng không ion hóa (B) ưa mỡ giúp thuốc tê xuyên qua màng tế bào thần kinh; vào bên trong tế bào, B nhận H⁺ thành dạng cation ion hóa (BH⁺) gắn vào vị trí trong lòng kênh Na⁺ phụ thuộc điện thế từ phía nội bào, chặn khử cực."
        },
        {
          "id": "duocly-06-q05",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Khi phong bế một dây thần kinh ngoại biên bằng thuốc gây tê, các loại cảm giác và chức năng sẽ lần lượt biến mất theo thứ tự nào sau đây?",
          "options": [
            "Đau → Lạnh → Nóng → Xúc giác nông → Xúc giác sâu → Vận động mất sau cùng",
            "Vận động → Xúc giác sâu → Xúc giác nông → Nóng → Lạnh → Đau mất sau cùng",
            "Xúc giác nông → Vận động → Đau → Nóng → Lạnh → Xúc giác sâu mất sau cùng",
            "Lạnh → Nóng → Vận động → Đau → Xúc giác sâu → Xúc giác nông mất sau cùng"
          ],
          "answerIndex": 0,
          "explanation": "Thuốc tê ức chế dẫn truyền theo kích thước sợi thần kinh (sợi nhỏ mất trước, sợi lớn vận động mất cuối): Đau → Lạnh → Nóng → Xúc giác nông → Xúc giác sâu → Vận động; khi hồi phục diễn ra theo chiều ngược lại."
        },
        {
          "id": "duocly-06-q06",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Đặc điểm dược lý nào sau đây là ĐÚNG khi nói về procain (novocain — thuốc tê nhóm ester)?",
          "options": [
            "Chuyển hóa rất chậm qua CYP450 tại gan với thời gian bán thải kéo dài trên 4 giờ",
            "Có sẵn tác dụng co mạch mạnh tại chỗ nên tuyệt đối không bao giờ phối hợp thêm adrenalin",
            "Bị pseudocholinesterase thủy phân rất nhanh trong máu tạo PABA dễ gây dị ứng và đối kháng sulfamid",
            "Thấm rất mạnh qua niêm mạc nguyên vẹn nên là thuốc số một để xịt gây tê bề mặt họng"
          ],
          "answerIndex": 2,
          "explanation": "Procain có đường nối ester bị pseudocholinesterase trong máu thủy phân cực nhanh (t1/2 ~1 phút, thời gian tê 30–45 phút), không thấm qua niêm mạc (không gây tê bề mặt), và sinh ra gốc PABA dễ gây dị ứng/sốc phản vệ cũng như đối kháng tác dụng kháng khuẩn của sulfamid."
        },
        {
          "id": "duocly-06-q07",
          "type": "concept",
          "difficulty": "hard",
          "stem": "Trong các thuốc gây tê nhóm amid, hoạt chất nào chuyển hóa tại gan chậm nhất, thời gian gây tê kéo dài 3–6 giờ và có độc tính trên tim (gây loạn nhịp thất, ngừng tim khó cấp cứu khi tiêm nhầm mạch máu) cao nhất?",
          "options": [
            "Lidocain dùng tiêm ngấm tại chỗ",
            "Bupivacain dùng tê tủy sống/ngoài màng cứng",
            "Mepivacain không pha thuốc co mạch",
            "Prilocain dùng trong nha khoa"
          ],
          "answerIndex": 1,
          "explanation": "Tốc độ chuyển hóa nhóm amid tại gan từ nhanh đến chậm là: Prilocaine > Etidocaine > Lidocaine > Mepivacaine > Bupivacaine. Bupivacaine chuyển hóa chậm nhất, hiệu lực gấp 4 lần lidocain nhưng có ái lực cơ tim rất cao gây cardiotoxicity nguy hiểm nhất."
        },
        {
          "id": "duocly-06-q08",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 32 tuổi đến phòng khám Răng Hàm Mặt vì sưng nóng đỏ đau dữ dội kèm ổ mủ vùng ngách hành lang răng 46 (áp-xe quanh chóp cấp). Bác sĩ thấy nếu tiêm ngấm thuốc tê trực tiếp vào vùng mô viêm mủ này thì thuốc tê hầu như không có tác dụng (ngoài nguy cơ làm lan nhiễm trùng). Nguyên nhân hóa lý nào giải thích hiện tượng mất tác dụng đó?",
          "options": [
            "Nhiệt độ tại ổ viêm tăng cao làm bốc hơi toàn bộ thuốc tê trước khi tiếp xúc màng sợi trục",
            "Vi khuẩn kỵ khí tiết enzym β-lactamase cắt đứt hoàn toàn vòng thơm của phân tử lidocain",
            "Dịch mủ giàu ion canxi làm mở cưỡng bức kênh Na⁺ chống lại mọi phân tử thuốc tê nội bào",
            "Môi trường viêm có pH acid làm thuốc tê bị ion hóa thành BH⁺ nên không thể thấm qua màng sợi thần kinh"
          ],
          "answerIndex": 3,
          "explanation": "Vùng mô nhiễm trùng/viêm mủ có pH acid (dư H⁺) làm thuốc tê chuyển phần lớn sang dạng ion hóa ưa nước (BH⁺) ở ngoại bào, không thể xuyên qua lớp màng lipid của sợi thần kinh vào nội bào để gắn vào kênh Na⁺."
        },
        {
          "id": "duocly-06-q09",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nữ 66 tuổi có bệnh lý tim mạch chống chỉ định tuyệt đối sử dụng thuốc co mạch adrenalin, nay cần gây tê tại chỗ để nhổ chân răng hàm nhỏ. Thuốc gây tê nhóm amid nào phù hợp nhất cho bệnh nhân này nhờ đặc tính hầu như không gây giãn mạch tại chỗ?",
          "options": [
            "Cocain dung dịch đặc tiêm ngấm sâu vào màng xương",
            "Procain dạng dung dịch xịt trực tiếp lên niêm mạc lợi",
            "Tetracain nhóm ester liều cao tiêm tĩnh mạch ngoại vi",
            "Mepivacain dạng dung dịch tiêm không pha co mạch"
          ],
          "answerIndex": 3,
          "explanation": "Mepivacain có hiệu lực và độc tính tương đương lidocain nhưng không gây giãn mạch tại chỗ như các thuốc tê tổng hợp khác, nên rất phù hợp dùng trong nha khoa cho bệnh nhân không thể sử dụng kèm adrenalin."
        },
        {
          "id": "duocly-06-q10",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Trong khi đang gây mê toàn thân bằng sevofluran và giãn cơ bằng succinylcholine để phẫu thuật chấn thương hàm mặt, bệnh nhân nam 22 tuổi đột ngột có EtCO₂ tăng vọt bất thường, nhịp tim nhanh 145 lần/phút, co cứng cơ cắn và cứng cơ toàn thân, khí máu toan hỗn hợp. Bên cạnh ngừng ngay sevofluran và thở O₂ 100% lưu lượng cao, thuốc đặc hiệu nào phải tiêm tĩnh mạch ngay?",
          "options": [
            "Dantrolene 2,5 mg/kg tiêm tĩnh mạch nhanh (và tránh phối hợp thuốc chẹn kênh Ca²⁺)",
            "Neostigmine 0,05 mg/kg phối hợp atropine để hóa giải cứng cơ",
            "Naloxone tiêm tĩnh mạch lặp lại mỗi 2 phút cho đến khi EtCO₂ về bình thường",
            "Flumazenil tiêm tĩnh mạch chậm kết hợp truyền verapamil kiểm soát nhịp nhanh"
          ],
          "answerIndex": 0,
          "explanation": "Đây là bệnh cảnh kinh điển của Tăng thân nhiệt ác tính (khởi phát bởi thuốc mê bốc hơi sevofluran/succinylcholine trên cơ địa RYR1). Phải xử trí ngay không chờ sốt cao: ngừng tác nhân khởi phát, O₂ 100% lưu lượng cao và tiêm tĩnh mạch nhanh Dantrolene 2,5 mg/kg để ức chế giải phóng Ca²⁺ từ lưới cơ tương (tránh phối hợp dantrolene với CCB)."
        },
        {
          "id": "duocly-06-q11",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Trong lúc gây tê gai Spix bằng lidocain để nhổ răng khôn hàm dưới, bác sĩ không hút kiểm tra máu trước khi bơm thuốc. Vài chục giây sau, bệnh nhân đột ngột bồn chồn, nói lắp, than ù tai và có vị kim loại rõ rệt trong miệng kèm giật cơ mặt. Biểu hiện này tương ứng với tình trạng nào?",
          "options": [
            "Giai đoạn kích thích thần kinh trung ương sớm của Hội chứng ngộ độc toàn thân do thuốc tê (LAST)",
            "Phản ứng cường phó giao cảm thoáng qua do lo sợ kim tiêm nha khoa",
            "Cơn thiếu máu não thoáng qua do adrenalin làm giãn toàn bộ động mạch cảnh trong",
            "Phản ứng quá mẫn tức thì với gốc PABA sinh ra từ chuyển hóa lidocain"
          ],
          "answerIndex": 0,
          "explanation": "Khi nồng độ thuốc tê trong máu tăng cao đột ngột (do tiêm nhầm lòng mạch hoặc quá liều), LAST khởi phát trên TKTW bằng giai đoạn kích thích trước (do ức chế các neuron ức chế): bồn chồn, lo âu, ù tai, vị kim loại trong miệng → tiến triển nhanh tới co giật, sau đó mới sang giai đoạn ức chế (hôn mê, ngừng thở, trụy mạch)."
        },
        {
          "id": "duocly-06-q12",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Một bác sĩ trẻ định dùng dung dịch lidocain 2% có pha adrenalin 1:100.000 để gây tê gốc ngón tay khâu vết thương đứt đầu ngón trỏ (hoặc gây tê đầu cánh mũi). Vì sao chỉ định pha adrenalin tại các vị trí này bị chống chỉ định?",
          "options": [
            "Vì adrenalin làm tăng khuếch tán lidocain vào máu gây rút ngắn thời gian khâu vết thương",
            "Vì adrenalin bị bất hoạt hoàn toàn bởi nhiệt độ ngoại vi thấp ở đầu ngón tay",
            "Vì mô dưới da ngón tay có pH kiềm làm lidocain kết tủa khi gặp phân tử adrenalin",
            "Vì đây là các vùng mạch máu tận cùng, adrenalin gây co mạch mạnh dẫn đến thiếu máu và hoại tử mô"
          ],
          "answerIndex": 3,
          "explanation": "Không bao giờ tiêm thuốc tê có pha adrenalin vào các vùng tuần hoàn mạch máu tận cùng (đầu ngón tay, ngón chân, cánh mũi, dái tai, dương vật) vì không có tuần hoàn bàng hệ đủ, co mạch kéo dài sẽ gây thiếu máu cục bộ và hoại tử mô."
        }
      ]
    },
    {
      "id": "duocly-07",
      "title": "Thuốc ngủ và Thuốc điều trị rối loạn tâm thần",
      "sourceFiles": [
        {
          "name": "Thuốc ngủ và thuốc điều trị rối loạn tâm thần 2026.pdf",
          "driveId": "1UDAxwUjZjtxuC5pso636_1tUbKQGu3cf"
        }
      ],
      "objectives": [
        "Phân biệt được cơ chế phân tử trên phức hợp GABA-A, biên độ an toàn và đặc điểm lâm sàng giữa Barbiturat, Benzodiazepin (BZD) và thuốc ngủ Z-drugs, cùng vai trò giải độc của Flumazenil.",
        "Giải thích được 4 con đường dopamin trung ương để đối chiếu hiệu quả (triệu chứng dương tính/âm tính) và ADR (ngoại tháp, tăng prolactin, rối loạn chuyển hóa) giữa thuốc chống loạn thần thế hệ 1 (DRA) và thế hệ 2 (SDA).",
        "Trình bày được các cảnh báo dược động học và độc tính đặc biệt của Chlorpromazine, Haloperidol, Risperidone, Olanzapine và Clozapine.",
        "Phân loại và so sánh được cơ chế, chỉ định, ADR của các nhóm thuốc chống trầm cảm: SSRI, SNRI, TCA, IMAO và nhóm không điển hình (Bupropion, Mirtazapine).",
        "Vận dụng được nguyên tắc phòng ngừa hội chứng serotonin, quy tắc nghỉ thuốc (washout 14 ngày / 35 ngày với fluoxetine) và lưu ý tương tác trong lâm sàng."
      ],
      "overview": "Dược lý tâm thần bao gồm ba trụ cột lớn: thuốc an thần – gây ngủ tác động ưu thế trên hệ ức chế GABA-A, thuốc chống loạn thần điều biến hệ dopamin (D2) và serotonin (5-HT2A), và thuốc chống trầm cảm tăng cường dẫn truyền monoamine (5-HT, NE, DA). Sự tiến bộ từ barbiturat sang benzodiazepin/Z-drugs, từ chống loạn thần điển hình sang không điển hình, và từ TCA/IMAO sang SSRI/SNRI đều hướng tới mở rộng biên độ an toàn và giảm độc tính ngoài đích. Trong thực hành y khoa và Răng Hàm Mặt, nhóm thuốc này liên quan mật thiết đến tiền mê giải lo âu, khô miệng do kháng cholinergic, rối loạn vận động miệng – lưỡi muộn và tương tác hội chứng serotonin với thuốc giảm đau/kháng sinh.",
      "sections": [
        {
          "heading": "1. Thuốc an thần – gây ngủ: Barbiturat, Benzodiazepin, Z-drugs và Flumazenil",
          "bullets": [
            "Phổ tác dụng phụ thuộc liều trên TKTW: Liều thấp gây an thần, giải lo âu (sedation) → liều cao hơn gây ngủ (hypnosis) → mê → ức chế hành não, hôn mê (đặc biệt ở barbiturat hoặc khi phối hợp rượu/opioid). Nguyên tắc chung: chỉ dùng điều trị mất ngủ ngắn hạn (thường ≤ 2–4 tuần) ở liều thấp nhất có hiệu quả và giảm liều từ từ khi ngừng.",
            "Ba cơ chế khác biệt trên phức hợp thụ thể GABA-A / kênh Cl⁻: (1) Benzodiazepin — BZD (diazepam, lorazepam, midazolam, triazolam, temazepam): gắn vị trí BZD làm TĂNG TẦN SUẤT mở kênh Cl⁻ khi có GABA → biên độ an toàn rộng hơn barbiturat, có đủ 4 tác dụng: an thần - gây ngủ, giải lo âu, giãn cơ vân và chống co giật (kèm gây quên thuận chiều và ức chế giấc ngủ REM); (2) Barbiturat (phenobarbital, thiopental): KÉO DÀI THỜI GIAN mở kênh Cl⁻ → ức chế hô hấp/tuần hoàn mạnh, biên độ an toàn hẹp, dễ dung nạp (quen thuốc sau ~2 tuần) và lệ thuộc nặng (ngừng đột ngột gây ảo giác, sốt cao, co giật). Phenobarbital CẢM ỨNG MẠNH CYP450 microsom gan (làm giảm tác dụng warfarin, thuốc tránh thai, corticoid, doxycycline, lidocain...) và CHỐNG CHỈ ĐỊNH tuyệt đối trong rối loạn chuyển hóa porphyrin, suy hô hấp nặng và động kinh cơn vắng ý thức; (3) Non-benzodiazepin / Z-drugs (zolpidem, zaleplon, zopiclone, eszopiclone): gắn chọn lọc vào thụ thể BZ1 (ω1) trên tiểu đơn vị α1 của GABA-A → gây ngủ nhanh, ít tồn dư ban ngày, ÍT tác dụng giãn cơ, giải lo âu và chống co giật hơn BZD; ADR đặc trưng là mộng du/hành vi bất thường khi ngủ và té ngã ở người cao tuổi.",
            "Các thuốc hỗ trợ giấc ngủ khác: Chủ vận thụ thể melatonin MT1/MT2 (ramelteon — điều hòa nhịp thức ngủ), đối kháng thụ thể orexin (suvorexant, lemborexant — ức chế hệ thống thúc đẩy tỉnh táo), chống trầm cảm liều thấp gây ngủ (trazodone, mirtazapine) và kháng histamin H1 thế hệ 1 (diphenhydramine, doxylamine — dễ gây buồn ngủ tồn dư và kháng cholinergic).",
            "Dược động học Diazepam & Chất giải độc Flumazenil: Diazepam uống hoặc đặt trực tràng hấp thu nhanh (tiêm bắp hấp thu thất thường!), gắn protein 95–99%, chuyển hóa qua CYP2C19 tạo các chất chuyển hóa CÓ HOẠT TÍNH kéo dài là nordiazepam (t1/2 30–100 giờ), temazepam (10–20 giờ) và oxazepam (5–15 giờ); ở người cao tuổi t1/2 kéo dài gấp 2–4 lần. Khi ngộ độc cấp BZD hoặc quá liều tiền mê: hỗ trợ hô hấp và tiêm tĩnh mạch chậm FLUMAZENIL (đối kháng cạnh tranh tại vị trí BZD của GABA-A; lưu ý t1/2 ngắn và CÓ THỂ GÂY CO GIẬT ở người lệ thuộc BZD lâu ngày!)."
          ],
          "table": {
            "headers": [
              "Nhóm thuốc ngủ",
              "Cơ chế tại GABA-A & Tiểu đơn vị",
              "Đặc tính dược lý & Chỉ định",
              "ADR, Chống chỉ định & Giải độc"
            ],
            "rows": [
              [
                "Barbiturat (Phenobarbital)",
                "Kéo dài THỜI GIAN mở kênh Cl⁻",
                "Chống co giật/động kinh, gây mê (thiopental); hiếm dùng trị mất ngủ hiện nay",
                "Biên độ hẹp, cảm ứng mạnh CYP450; CCĐ: Porphyria, động kinh cơn vắng"
              ],
              [
                "Benzodiazepin (Diazepam, Lorazepam, Triazolam)",
                "Tăng TẦN SUẤT mở kênh Cl⁻ (gắn không chọn lọc BZ1, BZ2)",
                "Mất ngủ ngắn hạn (≤ 4 tuần), lo âu, tiền mê, cắt co giật, cai rượu; Diazepam tạo chất chuyển hóa t1/2 30–100h",
                "Quên thuận chiều, lú lẫn/té ngã người già, lệ thuộc; Giải độc: Flumazenil IV (coi chừng co giật ở người nghiện)"
              ],
              [
                "Z-drugs (Zolpidem, Zaleplon, Eszopiclone)",
                "Chọn lọc tiểu đơn vị α1 (thụ thể BZ1 / ω1) của GABA-A",
                "Ưu tiên cho mất ngủ ngắn hạn; ít giãn cơ, ít giải lo âu và ít chống co giật",
                "Nhức đầu, mộng du / hành vi bất thường khi ngủ, tăng nguy cơ té ngã ở người già"
              ],
              [
                "Nhóm mới (Ramelteon, Suvorexant)",
                "Ramelteon: chủ vận MT1/MT2; Suvorexant: đối kháng orexin",
                "Điều hòa nhịp sinh học thức – ngủ hoặc giảm hệ thống duy trì tỉnh táo",
                "Ít nguy cơ ức chế hô hấp và lệ thuộc kiểu BZD; vẫn gây buồn ngủ ban ngày"
              ]
            ]
          }
        },
        {
          "heading": "2. Thuốc chống loạn thần: Điển hình (Thế hệ 1) và Không điển hình (Thế hệ 2)",
          "bullets": [
            "Bốn con đường Dopamin giải thích toàn bộ hiệu quả và độc tính: (1) Mesolimbic (tăng hoạt gây triệu chứng dương tính: hoang tưởng, ảo giác → ức chế D2 giúp cắt triệu chứng dương tính); (2) Mesocortical (liên quan nhận thức, cảm xúc → ức chế D2 mạnh ở thế hệ 1 có thể làm nặng triệu chứng âm tính); (3) Nigrostriatal / Liềm đen – thể vân (điều hòa vận động → ức chế D2 gây hội chứng ngoại tháp EPS: run, cứng đờ kiểu Parkinson, bồn chồn akathisia, loạn trương lực cấp và LOẠN VẬN ĐỘNG MUỘN ở môi – lưỡi – mặt); (4) Tuberoinfundibular (dopamin vốn ức chế tiết prolactin → chẹn D2 làm TĂNG PROLACTIN gây vô kinh, tiết sữa, vú to nam giới, giảm ham muốn).",
            "Thế hệ 1 — Điển hình (DRA: đối kháng mạnh D2 ~60%+ ở cả 4 con đường): Phân nhóm hiệu lực cao như Haloperidol, Fluphenazine (liều thấp < 10 mg/ngày, ít an thần nhưng gây NGOẠI THÁP và TĂNG PROLACTIN rất mạnh) và phân nhóm hiệu lực thấp như Chlorpromazine (liều hàng trăm mg/ngày, chẹn thêm α1 gây hạ HA tư thế, chẹn M gây khô miệng/táo bón/bí tiểu — chính tính kháng cholinergic này làm giảm bớt ngoại tháp — và chẹn H1 gây an thần mạnh, tăng cân). Biến chứng hiếm nhưng tử vong cao: HỘI CHỨNG AN THẦN KINH ÁC TÍNH (NMS: sốt rất cao, cứng cơ nặng, rối loạn thần kinh tự chủ, lú lẫn).",
            "Thế hệ 2 — Không điển hình (SDA: đối kháng 5-HT2A + D2 chọn lọc hơn, hoặc chủ vận một phần D2/D3 như Aripiprazole, Cariprazine): Cải thiện triệu chứng dương tính tương đương thế hệ 1 nhưng hiệu quả hơn trên triệu chứng âm tính/nhận thức và rối loạn lưỡng cực, ÍT gây ngoại tháp hơn. Tuy nhiên mỗi thuốc có hồ sơ ADR riêng biệt cần nhớ: Olanzapine & Clozapine gây TĂNG CÂN, TĂNG ĐƯỜNG HUYẾT VÀ RỐI LOẠN LIPID cao nhất; Risperidone dễ gây tăng prolactin và ngoại tháp khi liều cao; Ziprasidone và Aripiprazole ít gây tăng cân nhất nhưng Ziprasidone kéo dài mạnh khoảng QTc.",
            "Cảnh báo sống còn về Clozapine & Tương tác CYP1A2: Clozapine dành cho tâm thần phân liệt kháng trị (hầu như không gây ngoại tháp/tăng prolactin), nhưng có nguy cơ đặc trưng gây GIẢM BẠCH CẦU HẠT (agranulocytosis — bắt buộc theo dõi công thức bạch cầu!), hạ ngưỡng co giật mạnh, hạ HA tư thế và kháng cholinergic. Clozapine và Olanzapine chuyển hóa chủ yếu qua CYP1A2: ciprofloxacin, fluvoxamine ức chế CYP1A2 làm tăng độc tính thuốc; ngược lại KHÓI THUỐC LÁ cảm ứng CYP1A2, nên khi bệnh nhân NGƯNG HÚT THUỐC LÁ đột ngột nồng độ clozapine huyết tương sẽ tăng vọt gây ngộ độc!"
          ],
          "table": {
            "headers": [
              "Thuốc / Phân nhóm chống loạn thần",
              "Cơ chế Receptor chính",
              "Đặc điểm lâm sàng nổi bật",
              "Hồ sơ ADR đặc trưng cần phân biệt"
            ],
            "rows": [
              [
                "Haloperidol (Thế hệ 1 - hiệu lực cao)",
                "Đối kháng mạnh D2 cả 4 đường",
                "Kiểm soát triệu chứng dương tính, kích động cấp; ít buồn ngủ",
                "Hội chứng ngoại tháp (EPS) và loạn vận động muộn CAO NHẤT, tăng prolactin, hội chứng ác tính NMS"
              ],
              [
                "Chlorpromazine (Thế hệ 1 - hiệu lực thấp)",
                "Đối kháng D2 + chẹn α1, M, H1",
                "An thần mạnh, chống nôn, hạ thân nhiệt",
                "Hạ huyết áp tư thế (α1), khô miệng/táo bón/bí tiểu (M), buồn ngủ/tăng cân (H1)"
              ],
              [
                "Olanzapine & Clozapine (Thế hệ 2)",
                "Đối kháng 5-HT2A + đa receptor (D2 thấp hơn)",
                "Clozapine: tâm thần phân liệt kháng trị (hầu như không gây EPS)",
                "Tăng cân, ĐTĐ, rối loạn lipid CAO NHẤT; Clozapine: GIẢM BẠCH CẦU HẠT, co giật (chuyển hóa CYP1A2 - lưu ý hút thuốc lá)"
              ],
              [
                "Risperidone, Ziprasidone, Aripiprazole (TH2)",
                "Risperidone/Ziprasidone: SDA; Aripiprazole: chủ vận một phần D2",
                "Ưu tiên đầu tay đa số bệnh nhân nhờ ít EPS hơn TH1",
                "Risperidone: tăng prolactin rõ; Ziprasidone: kéo dài QTc, ít tăng cân; Aripiprazole: ít an thần, ít tăng cân"
              ]
            ]
          }
        },
        {
          "heading": "3. Thuốc chống trầm cảm: SSRI, SNRI, TCA, IMAO và nhóm Không điển hình",
          "bullets": [
            "Cơ sở bệnh sinh: Trầm cảm gắn liền với thiếu hụt dẫn truyền monoamine (serotonin 5-HT, noradrenaline NE, dopamine DA) và biến đổi receptor sau synap.",
            "SSRI — Ức chế chọn lọc tái thu hồi serotonin qua SERT (fluoxetine, escitalopram, citalopram, paroxetine, fluvoxamine): Lựa chọn đầu tay vì ít tác dụng phụ kháng cholinergic và an toàn tim mạch hơn hẳn TCA. Lưu ý đặc biệt về Fluoxetine: chuyển hóa tại gan tạo chất chuyển hóa có hoạt tính là norfluoxetine có t1/2 cực dài (fluoxetine 4–6 ngày; norfluoxetine 10–30 ngày!) và ức chế mạnh CYP2D6.",
            "SNRI — Ức chế tái thu hồi cả 5-HT và NE (venlafaxine, desvenlafaxine, duloxetine, levomilnacipran): Thay thế khi không đáp ứng SSRI; Duloxetine còn hiệu quả điều trị ĐAU THẦN KINH. Cần theo dõi vì SNRI có thể làm TĂNG HUYẾT ÁP.",
            "TCA — Chống trầm cảm 3 vòng (amitriptyline, imipramine, clomipramine, nortriptyline, desipramine): Ức chế tái thu hồi NE và 5-HT nhưng chẹn luôn receptor Muscarinic (khô miệng, nhìn mờ, táo bón, bí tiểu, nhịp nhanh), α1 (hạ HA tư thế), H1 (buồn ngủ, tăng cân) và độc tim. Cửa sổ điều trị HẸP (quá liều gây co giật, tụt HA, loạn nhịp tử vong); khoảng 7% dân số mang biến thể chuyển hóa chậm CYP2D6 có thể có nồng độ TCA huyết tương chênh lệch gấp 30 lần ở cùng một liều!",
            "IMAO — Ức chế monoamine oxidase: Không chọn lọc MAO-A/MAO-B (phenelzine, tranylcypromine, isocarboxazid) hoặc chọn lọc/dạng dán selegiline an toàn hơn; chỉ dùng khi kháng trị do nhiều tương tác nguy hiểm. Nhóm Không điển hình (Atypical): Bupropion (tăng DA/NE, KHÔNG ảnh hưởng serotonin → ưu điểm vượt trội là KHÔNG gây rối loạn chức năng tình dục và KHÔNG gây tăng cân, hợp người mệt mỏi thiếu năng lượng nhưng có thể gây bồn chồn); Mirtazapine (đối kháng α2 tiền synap tăng tiết NE/5-HT + kháng H1 → gây ngủ, kích thích thèm ăn và TĂNG CÂN, ít ADR tình dục, hợp người trầm cảm mất ngủ gầy sút).",
            "Cảnh báo HỘI CHỨNG SEROTONIN & Quy tắc Washout bắt buộc: Tuyệt đối KHÔNG phối hợp SSRI/SNRI với IMAO (hoặc cần hết sức cảnh giác khi dùng kèm lithium, buspirone, tramadol, pethidine, dextromethorphan, ondansetron, linezolid) vì gây thừa serotonin quá mức. Quy tắc chuyển đổi thuốc: Ngừng IMAO đủ tối thiểu 14 NGÀY mới được dùng SSRI; ngược lại ngừng các SSRI thông thường đủ 14 NGÀY — riêng FLUOXETINE phải ngừng đủ 35 NGÀY (5 tuần) — mới được chuyển sang dùng IMAO!"
          ],
          "table": {
            "headers": [
              "Nhóm chống trầm cảm",
              "Cơ chế chính",
              "Ưu điểm / Chỉ định đặc biệt",
              "Nhược điểm, Độc tính & Tương tác cốt lõi"
            ],
            "rows": [
              [
                "SSRI (Fluoxetine, Escitalopram, Paroxetine)",
                "Ức chế chọn lọc bơm SERT (tăng 5-HT)",
                "Đầu tay; ít kháng cholinergic, an toàn tim mạch hơn TCA",
                "Rối loạn tình dục; Fluoxetine t1/2 rất dài (norfluoxetine 10–30 ngày), ức chế CYP2D6; cấm dùng chung IMAO"
              ],
              [
                "SNRI (Venlafaxine, Duloxetine)",
                "Ức chế cả SERT và NET (tăng 5-HT và NE)",
                "Hiệu quả khi kháng SSRI; Duloxetine giảm đau thần kinh",
                "Có thể làm TĂNG HUYẾT ÁP; nguy cơ hội chứng serotonin"
              ],
              [
                "TCA (Amitriptyline, Imipramine, Nortriptyline)",
                "Ức chế NET + SERT; chẹn thêm M, α1, H1",
                "Hiệu quả chống trầm cảm và một số đau mạn",
                "Cửa sổ điều trị hẹp (co giật, loạn nhịp tim); khô miệng, bí tiểu, táo bón, tăng cân; đa hình CYP2D6 (7% chuyển hóa chậm)"
              ],
              [
                "Không điển hình (Bupropion, Mirtazapine)",
                "Bupropion: tăng DA/NE; Mirtazapine: chẹn α2 + H1",
                "Ít gây rối loạn tình dục; Bupropion không tăng cân; Mirtazapine giúp ngủ & ăn ngon",
                "Bupropion gây bồn chồn; Mirtazapine gây buồn ngủ và tăng cân"
              ],
              [
                "IMAO (Phenelzine, Tranylcypromine, Selegiline)",
                "Ức chế enzym MAO-A / MAO-B giáng hóa monoamine",
                "Trầm cảm kháng trị hoặc không điển hình",
                "Tương tác tyramine/cường giao cảm và Hội chứng serotonin (cần washout 14 ngày; riêng từ Fluoxetine sang cần 35 ngày)"
              ]
            ]
          }
        }
      ],
      "clinicalPearls": [
        "Liên hệ Răng Hàm Mặt: Bệnh nhân dùng thuốc chống loạn thần thế hệ 1 kéo dài (như haloperidol, chlorpromazine) có thể xuất hiện 'loạn vận động muộn' (tardive dyskinesia) biểu hiện bằng các cử động nhai, chép môi, thè lưỡi, lệch hàm không chủ ý gây cắn rách niêm mạc má/lưỡi và rất khó lấy dấu làm hàm giả. Ngoài ra TCA (amitriptyline) và chlorpromazine/clozapine gây tác dụng kháng cholinergic làm biến đổi môi trường miệng (khô miệng nặng).",
        "Tiền mê giải lo âu trong nha khoa bằng Benzodiazepin (như midazolam, diazepam): nếu bệnh nhân quá liều gây ngủ sâu/ức chế hô hấp, thuốc giải độc đặc hiệu là Flumazenil tiêm tĩnh mạch chậm — nhưng trước khi tiêm flumazenil bắt buộc hỏi tiền sử xem bệnh nhân có đang dùng BZD dài ngày trị động kinh/lo âu hoặc ngộ độc kèm TCA không, vì flumazenil có thể kích phát cơn co giật dữ dội!",
        "Con số vàng hay ra thi trắc nghiệm: Khoảng nghỉ (washout) khi chuyển giữa IMAO và hầu hết SSRI là 14 ngày, nhưng khi chuyển từ FLUOXETINE sang IMAO bắt buộc phải chờ tối thiểu 35 NGÀY (5 tuần) vì chất chuyển hóa có hoạt tính norfluoxetine có t1/2 lên tới 10–30 ngày.",
        "Tương tác thuốc lá – Clozapine/Olanzapine: Khói thuốc lá cảm ứng mạnh CYP1A2. Một bệnh nhân tâm thần phân liệt đang hút thuốc nhiều khi nhập viện phải bỏ thuốc lá đột ngột sẽ mất hiện tượng cảm ứng CYP1A2, làm nồng độ Clozapine trong máu tăng vọt gây ngộ độc (an thần sâu, co giật, hạ huyết áp).",
        "Phenobarbital chống chỉ định tuyệt đối ở bệnh nhân rối loạn chuyển hóa porphyrin (vì cảm ứng mạnh enzym tổng hợp hem ở gan làm bùng phát cơn cấp) và động kinh cơn vắng ý thức (làm cơn vắng nặng thêm)."
      ],
      "flashcards": [
        {
          "id": "duocly-07-fc01",
          "front": "Phân biệt cơ chế tác động phân tử trên phức hợp thụ thể GABA-A giữa Benzodiazepin, Barbiturat và Z-drugs (Zolpidem)?",
          "back": "Benzodiazepin: tăng TẦN SUẤT mở kênh Cl⁻.\nBarbiturat: kéo dài THỜI GIAN mở kênh Cl⁻ (biên độ an toàn hẹp hơn).\nZ-drugs (Zolpidem, Zaleplon): gắn chọn lọc tiểu đơn vị α1 (thụ thể BZ1/ω1) nên gây ngủ mạnh nhưng ít giãn cơ, ít giải lo âu và ít chống co giật.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-07-fc02",
          "front": "Thuốc giải độc đặc hiệu cho ngộ độc cấp Benzodiazepin là gì và nguy cơ nghiêm trọng nào cần lưu ý ở người nghiện BZD lâu ngày?",
          "back": "Flumazenil (đối kháng cạnh tranh tại vị trí BZD trên thụ thể GABA-A, tiêm tĩnh mạch chậm, tác dụng ngắn). Nguy cơ: có thể khởi phát cơn CO GIẬT ở người lệ thuộc BZD lâu ngày.",
          "tag": "Chất giải độc"
        },
        {
          "id": "duocly-07-fc03",
          "front": "Các chống chỉ định quan trọng và tính chất tương tác enzym gan của Phenobarbital (nhóm Barbiturat) là gì?",
          "back": "Chống chỉ định: Rối loạn chuyển hóa porphyrin, suy hô hấp nặng, suy gan nặng và động kinh cơn vắng.\nTương tác: Cảm ứng mạnh CYP450 microsom gan làm giảm nồng độ/hiệu lực nhiều thuốc dùng kèm (warfarin, thuốc tránh thai, corticoid, doxycyclin...).",
          "tag": "Chống chỉ định"
        },
        {
          "id": "duocly-07-fc04",
          "front": "Sự ức chế thụ thể Dopamin D2 tại 4 con đường dopamin trong não tạo ra những hiệu quả và ADR tương ứng nào?",
          "back": "1) Mesolimbic: giảm triệu chứng dương tính (hoang tưởng, ảo giác).\n2) Mesocortical: có thể làm nặng triệu chứng âm tính.\n3) Nigrostriatal: gây hội chứng ngoại tháp (EPS) và loạn vận động muộn.\n4) Tuberoinfundibular: gây tăng prolactin máu (vô kinh, tiết sữa, vú to).",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-07-fc05",
          "front": "Chỉ định chuyên biệt, độc tính huyết học bắt buộc theo dõi và tương tác với việc ngừng hút thuốc lá của Clozapine là gì?",
          "back": "Chỉ định: Tâm thần phân liệt kháng trị (rất ít EPS). Độc tính bắt buộc theo dõi: Giảm bạch cầu hạt (agranulocytosis) và co giật.\nNgừng hút thuốc lá làm mất cảm ứng CYP1A2 → tăng nồng độ Clozapine gây nguy cơ ngộ độc.",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-07-fc06",
          "front": "So sánh hồ sơ ADR chuyển hóa, tăng prolactin và kéo dài QTc giữa Olanzapine, Risperidone, Ziprasidone và Aripiprazole?",
          "back": "Olanzapine (và Clozapine): tăng cân, tăng đường huyết, rối loạn lipid cao nhất.\nRisperidone: tăng prolactin rõ nhất trong thế hệ 2.\nZiprasidone: ít tăng cân nhưng kéo dài khoảng QTc rõ.\nAripiprazole: chủ vận một phần D2, ít an thần và ít tăng cân.",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-07-fc07",
          "front": "Quy tắc thời gian nghỉ thuốc (washout) bắt buộc khi chuyển đổi giữa nhóm IMAO và nhóm SSRI (đặc biệt là Fluoxetine) để tránh Hội chứng Serotonin?",
          "back": "Ngừng IMAO đủ 14 ngày mới chuyển sang SSRI.\nNgừng SSRI thông thường đủ 14 ngày — riêng FLUOXETINE phải ngừng đủ 35 NGÀY (do norfluoxetine có t1/2 10–30 ngày) — mới chuyển sang IMAO.",
          "tag": "Tương tác thuốc"
        },
        {
          "id": "duocly-07-fc08",
          "front": "Đặc điểm nổi bật giúp lựa chọn cá thể hóa giữa hai thuốc chống trầm cảm không điển hình Bupropion và Mirtazapine là gì?",
          "back": "Cả hai đều ít gây rối loạn chức năng tình dục. Bupropion (tăng DA/NE) KHÔNG gây tăng cân, hợp người mệt mỏi thiếu năng lượng. Mirtazapine (chẹn α2 + H1) gây buồn ngủ, kích thích thèm ăn và TĂNG CÂN, hợp người trầm cảm mất ngủ, chán ăn gầy sút.",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-07-fc09",
          "front": "Vì sao thuốc chống trầm cảm 3 vòng (TCA như Amitriptyline) có nhiều ADR ngoại biên và có sự chênh lệch nồng độ tới 30 lần ở một nhóm bệnh nhân?",
          "back": "Do TCA chẹn thêm thụ thể Muscarinic (khô miệng, táo bón, bí tiểu), α1 (hạ HA tư thế) và H1 (buồn ngủ, tăng cân); đồng thời khoảng 7% dân số là người chuyển hóa chậm do biến thể CYP2D6 làm tích lũy thuốc tới 30 lần (cửa sổ điều trị hẹp).",
          "tag": "PK/PD"
        }
      ],
      "questions": [
        {
          "id": "duocly-07-q01",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Đặc điểm cơ chế phân tử nào giúp thuốc ngủ nhóm Z-drugs (như zolpidem, zaleplon) gây ngủ nhanh nhưng ít có tác dụng giãn cơ, giải lo âu và chống co giật hơn so với benzodiazepin cổ điển?",
          "options": [
            "Đối kháng cạnh tranh với orexin tại vùng dưới đồi làm tắt hệ thống thúc đẩy tỉnh táo",
            "Gắn chọn lọc cao vào thụ thể BZ1 (tiểu đơn vị α1) của phức hợp thụ thể GABA-A",
            "Chủ vận chọn lọc trên thụ thể melatonin MT1 và MT2 tại nhân trên giao thoa thị giác",
            "Kéo dài trực tiếp thời gian mở kênh Cl⁻ không phụ thuộc sự hiện diện của GABA nội sinh"
          ],
          "answerIndex": 1,
          "explanation": "Khác với benzodiazepin gắn không chọn lọc lên nhiều dưới nhóm thụ thể BZ (BZ1, BZ2), zolpidem và zaleplon gắn chọn lọc cao lên BZ1 (tiểu đơn vị α1 của GABA-A) nên ưu thế tác dụng gây ngủ mà ít gây giãn cơ, giải lo âu hay chống co giật."
        },
        {
          "id": "duocly-07-q02",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Phenobarbital (nhóm barbiturat) bị chống chỉ định tuyệt đối ở bệnh nhân mắc bệnh lý chuyển hóa hoặc thể động kinh nào sau đây?",
          "options": [
            "Tăng bilirubin máu tự do ở trẻ sơ sinh và động kinh cục bộ vận động đơn giản",
            "Mất ngủ cấp tính kèm trạng thái co giật liên tục không đáp ứng với benzodiazepin",
            "Rối loạn chuyển hóa porphyrin và động kinh cơn vắng ý thức (kèm suy hô hấp/suy gan nặng)",
            "Động kinh cơn co giật toàn thể ở trẻ sơ sinh và hội chứng Gilbert tăng bilirubin nhẹ"
          ],
          "answerIndex": 2,
          "explanation": "Theo bài giảng, phenobarbital chống chỉ định ở người bị rối loạn chuyển hóa porphyrin (do cảm ứng mạnh enzym gan làm bùng phát cơn cấp), suy gan nặng, suy hô hấp nặng và động kinh cơn vắng ý thức."
        },
        {
          "id": "duocly-07-q03",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Trong não bộ, việc các thuốc chống loạn thần điển hình hiệu lực cao (như haloperidol) phong bế mạnh thụ thể dopamin D2 tại con đường liềm đen – thể vân (nigrostriatal) và con đường củ – phễu (tuberoinfundibular) lần lượt gây ra cặp tác dụng không mong muốn nào?",
          "options": [
            "Hạ huyết áp tư thế đứng và giảm bạch cầu hạt trung tính cấp tính",
            "Tăng cân béo phì trung tâm và kéo dài khoảng QTc gây xoắn đỉnh",
            "Mộng du ban đêm phức tạp và hội chứng serotonin kích thích thần kinh",
            "Hội chứng ngoại tháp (EPS/loạn vận động muộn) và tăng tiết prolactin máu"
          ],
          "answerIndex": 3,
          "explanation": "Ức chế D2 tại đường nigrostriatal gây rối loạn vận động ngoại tháp (run, cứng, loạn trương lực, loạn vận động muộn), còn ức chế D2 tại đường tuberoinfundibular làm mất ức chế prolactin gây tăng prolactin máu (vô kinh, chảy sữa, vú to nam giới)."
        },
        {
          "id": "duocly-07-q04",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Thuốc chống loạn thần không điển hình (thế hệ 2) nào sau đây được chỉ định chuyên biệt cho tâm thần phân liệt kháng trị, hầu như không gây hội chứng ngoại tháp nhưng bắt buộc phải theo dõi công thức máu vì nguy cơ gây giảm bạch cầu hạt nặng?",
          "options": [
            "Ziprasidone ít gây tăng cân",
            "Clozapine tác động đa thụ thể",
            "Aripiprazole chủ vận một phần D2",
            "Haloperidol nhóm butyrophenone"
          ],
          "answerIndex": 1,
          "explanation": "Clozapine có hiệu quả vượt trội trong tâm thần phân liệt kháng trị và hầu như không gây ngoại tháp/tăng prolactin, nhưng có nguy cơ đặc trưng gây giảm bạch cầu hạt (agranulocytosis), hạ ngưỡng co giật và tăng cân/rối loạn chuyển hóa mạnh."
        },
        {
          "id": "duocly-07-q05",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Khi chuyển đổi điều trị từ fluoxetine (nhóm SSRI) sang một thuốc chống trầm cảm nhóm ức chế MAO (IMAO), người bệnh bắt buộc phải ngừng fluoxetine tối thiểu bao lâu trước khi bắt đầu dùng IMAO để phòng ngừa hội chứng serotonin?",
          "options": [
            "Đúng 3 ngày tương đương với thời gian thay mới lớp tế bào biểu mô niêm mạc ruột",
            "Không cần thời gian nghỉ mà nên gối đầu hai thuốc trong tuần đầu để tránh tái trầm cảm",
            "Chỉ cần 24 giờ vì fluoxetine bị thủy phân hoàn toàn bởi esterase trong huyết tương",
            "Tối thiểu 35 ngày (5 tuần) do chất chuyển hóa hoạt tính norfluoxetine có t1/2 rất dài"
          ],
          "answerIndex": 3,
          "explanation": "Trong khi các SSRI khác cần nghỉ 14 ngày trước khi sang IMAO, riêng fluoxetine tạo chất chuyển hóa có hoạt tính norfluoxetine có thời gian bán thải lên tới 10–30 ngày nên bắt buộc phải ngừng đủ 35 ngày mới được dùng IMAO."
        },
        {
          "id": "duocly-07-q06",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Ưu điểm dược lý nào khiến thuốc chống trầm cảm nhóm SNRI như duloxetine có vị trí đặc biệt ngoài chỉ định trầm cảm, đồng thời cần lưu ý theo dõi chỉ số sinh tồn nào?",
          "options": [
            "Có tác dụng kích thích thèm ăn tăng cân mạnh nhất nhờ chẹn chọn lọc thụ thể H1",
            "Có tác dụng gây tê bề mặt niêm mạc miệng nhưng gây nhịp chậm xoang dưới 40 lần/phút",
            "Có tác dụng cắt cơn hưng cảm cấp tức thì nhưng thường gây hạ thân nhiệt nặng",
            "Có hiệu quả giảm đau do nguyên nhân thần kinh nhưng có thể làm tăng huyết áp"
          ],
          "answerIndex": 3,
          "explanation": "SNRI (duloxetine, venlafaxine) ức chế tái thu hồi cả serotonin và noradrenaline; duloxetine có hiệu quả giảm đau thần kinh, nhưng do tăng dẫn truyền noradrenergic nên nhóm SNRI có thể gây tăng huyết áp cần theo dõi."
        },
        {
          "id": "duocly-07-q07",
          "type": "concept",
          "difficulty": "hard",
          "stem": "Vì sao ở người cao tuổi, việc dùng diazepam lặp lại mỗi tối để trị mất ngủ rất dễ dẫn đến tích lũy gây lú lẫn, buồn ngủ ban ngày kéo dài và té ngã gãy xương?",
          "options": [
            "Vì diazepam ức chế không hồi phục enzym CYP2D6 làm tự nhân đôi nồng độ thuốc sau mỗi 4 giờ",
            "Vì diazepam tạo chất chuyển hóa còn hoạt tính nordiazepam có t1/2 tới 30–100 giờ và thải trừ kéo dài gấp 2–4 lần ở người già",
            "Vì diazepam chỉ thải trừ duy nhất qua mồ hôi nên bị ứ đọng hoàn toàn khi người cao tuổi giảm vận động",
            "Vì diazepam không gắn với protein huyết tương nên toàn bộ liều uống xâm nhập tức thì vào tiểu não"
          ],
          "answerIndex": 1,
          "explanation": "Diazepam chuyển hóa qua CYP2C19 tạo các chất chuyển hóa có hoạt tính dược lý là N-desmethyldiazepam (nordiazepam, t1/2 30–100 giờ), temazepam và oxazepam; ở người cao tuổi thời gian bán thải còn kéo dài gấp 2–4 lần gây tích lũy tồn dư nặng."
        },
        {
          "id": "duocly-07-q08",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 30 tuổi được tiêm tĩnh mạch midazolam tiền mê trước thủ thuật phẫu thuật miệng nhưng xuất hiện ngủ sâu không đánh thức được và thở chậm nông. Bệnh nhân khỏe mạnh, không có tiền sử dùng benzodiazepin mạn tính hay thuốc chống trầm cảm. Thuốc đối kháng đặc hiệu và lưu ý khi dùng là gì?",
          "options": [
            "Tiêm tĩnh mạch chậm flumazenil (cạnh tranh tại vị trí BZD của GABA-A) kết hợp hỗ trợ hô hấp và theo dõi vì t1/2 ngắn",
            "Truyền tĩnh mạch dantrolene 2,5 mg/kg để mở lại kênh Cl⁻ trên màng tế bào thần kinh vỏ não",
            "Tiêm tĩnh mạch atropine liều cao để kích thích trực tiếp phức hợp thụ thể GABA-A tại hành não",
            "Tiêm bắp adrenaline liều phản vệ vì midazolam chỉ gây suy hô hấp qua cơ chế co thắt phế quản"
          ],
          "answerIndex": 0,
          "explanation": "Flumazenil là thuốc giải độc đặc hiệu cạnh tranh tại receptor BZD của phức hợp GABA-A, chỉ định trong ngộ độc cấp BZD hoặc quá liều thuốc tiền mê; dùng đường tiêm tĩnh mạch chậm kèm hỗ trợ hô hấp và theo dõi sát vì tác dụng ngắn (lưu ý cẩn trọng co giật nếu người bệnh nghiện BZD lâu ngày)."
        },
        {
          "id": "duocly-07-q09",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nam 44 tuổi mắc tâm thần phân liệt kháng trị đang điều trị ổn định bằng clozapine, vốn hút 1,5 bao thuốc lá/ngày. Khi nhập viện điều trị nội trú và ngưng hút thuốc lá hoàn toàn, sau 1 tuần bệnh nhân xuất hiện ngủ gà sâu, chảy dãi, tụt huyết áp tư thế và giật cơ. Ngoài ra trước đó 3 ngày bệnh nhân còn được kê thêm ciprofloxacin trị nhiễm khuẩn tiết niệu. Cơ chế dược động học nào giải thích tình trạng ngộ độc clozapine này?",
          "options": [
            "Ngưng hút thuốc lá làm mất cảm ứng CYP1A2 đồng thời ciprofloxacin ức chế CYP1A2 làm nồng độ clozapine tăng vọt",
            "Nicotin trong thuốc lá vốn là chất đối kháng cạnh tranh trực tiếp với clozapine tại thụ thể dopamin D2",
            "Ciprofloxacin cảm ứng mạnh CYP3A4 làm chuyển toàn bộ clozapine thành chất chuyển hóa gây ngoại tháp",
            "Ngưng hút thuốc lá làm giảm pH nước tiểu khiến clozapine tái hấp thu 100% ở ống lượn xa"
          ],
          "answerIndex": 0,
          "explanation": "Clozapine (và olanzapine) chuyển hóa chủ yếu qua CYP1A2: khói thuốc lá là chất cảm ứng CYP1A2 nên khi ngưng hút thuốc đột ngột sẽ làm tăng nồng độ clozapine; cộng thêm ciprofloxacin là chất ức chế mạnh CYP1A2 càng làm nồng độ clozapine huyết tương tăng vọt gây ngộ độc."
        },
        {
          "id": "duocly-07-q10",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 36 tuổi bị trầm cảm chủ yếu biểu hiện mệt mỏi, thiếu năng lượng ban ngày, BMI 29 kg/m² và rất lo ngại tác dụng phụ gây tăng cân cũng như rối loạn chức năng tình dục từng gặp khi dùng SSRI trước đây. Thuốc chống trầm cảm không điển hình nào phù hợp nhất với hồ sơ của bệnh nhân này?",
          "options": [
            "Mirtazapine đối kháng α2 và kháng histamin H1",
            "Amitriptyline nhóm chống trầm cảm 3 vòng",
            "Bupropion tác động hệ dopamin/noradrenalin",
            "Chlorpromazine dẫn xuất phenothiazin"
          ],
          "answerIndex": 2,
          "explanation": "Bupropion là thuốc chống trầm cảm không điển hình làm tăng dẫn truyền dopamine/NE mà không ảnh hưởng serotonin: không có xu hướng gây rối loạn chức năng tình dục, không gây tăng cân và đặc biệt hữu ích cho người bệnh thiếu năng lượng, mệt mỏi (ngược với mirtazapine gây ngủ và tăng cân)."
        },
        {
          "id": "duocly-07-q11",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nữ 58 tuổi có tiền sử đái tháo đường týp 2, rối loạn lipid máu và béo phì (BMI 32 kg/m²), nay khởi phát tâm thần phân liệt cần chọn thuốc chống loạn thần thế hệ 2. Theo bảng phân tầng nguy cơ ADR trong bài giảng, cần TRÁNH ưu tiên cặp thuốc nào sau đây vì nguy cơ gây tăng cân và rối loạn chuyển hóa cao nhất?",
          "options": [
            "Amisulpiride và Cariprazine",
            "Aripiprazole và Ziprasidone",
            "Olanzapine và Clozapine",
            "Haloperidol và Fluphenazine"
          ],
          "answerIndex": 2,
          "explanation": "Trong nhóm chống loạn thần thế hệ 2, olanzapine và clozapine có nguy cơ gây tăng cân, tăng glucose máu/đái tháo đường và rối loạn lipid máu cao nhất; ở người đã có nguy cơ chuyển hóa cao nên tránh hai thuốc này và cân nhắc nhóm ít ảnh hưởng cân nặng như aripiprazole hoặc ziprasidone."
        },
        {
          "id": "duocly-07-q12",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nữ 49 tuổi đang dùng amitriptyline (nhóm TCA) đến khám Răng Hàm Mặt vì khô miệng nặng kèm nhìn mờ, táo bón, khó tiểu và nhịp tim nhanh 104 lần/phút; xét nghiệm gen dược lý ghi nhận bệnh nhân mang kiểu hình chuyển hóa chậm CYP2D6. Nhận định nào sau đây giải thích đúng bệnh cảnh và rủi ro dược động học của bệnh nhân?",
          "options": [
            "Do kháng cholinergic của TCA; người chuyển hóa chậm CYP2D6 dễ tích lũy nồng độ cao trên cửa sổ điều trị hẹp",
            "Do cường muscarinic ngoại biên và người chuyển hóa chậm CYP2D6 bắt buộc phải tăng gấp ba liều TCA",
            "Do phong bế thụ thể D2 củ – phễu tại tuyến yên và nhóm TCA thải trừ nguyên vẹn 100% qua cầu thận",
            "Do ức chế chọn lọc SERT đơn thuần và nhóm TCA có cửa sổ điều trị rất rộng nên không cần chỉnh liều"
          ],
          "answerIndex": 0,
          "explanation": "TCA (amitriptyline) kháng cholinergic mạnh gây khô miệng, mờ mắt, táo bón, bí tiểu, nhịp nhanh và có cửa sổ điều trị hẹp (nguy cơ co giật, hạ HA, loạn nhịp tim). Khoảng 7% bệnh nhân chuyển hóa chậm do biến thể CYP2D6 có thể có sự khác biệt tới 30 lần về nồng độ huyết tương nên cần theo dõi và giảm liều."
        }
      ]
    },
    {
      "id": "duocly-08",
      "title": "Thuốc điều trị rối loạn chuyển hóa (Đái tháo đường, Lipid máu, Gout)",
      "sourceFiles": [
        {
          "name": "Thuốc điều trị rối loạn chuyển hóa 2026.pdf",
          "driveId": "1Sm3IJqLMQ0Z6zLP3M6k_Krjz0nTJTJbv"
        }
      ],
      "objectives": [
        "Phân loại được các chế phẩm insulin theo động học (analog nhanh, regular, NPH, analog nền) và cơ chế hoạt hóa thụ thể tyrosine kinase – PI3K/Akt – GLUT4.",
        "So sánh được cơ chế, lợi ích tim mạch – thận, nguy cơ hạ đường huyết và ADR đặc hiệu (toan lactic, suy tim, nhiễm toan ceton đẳng đường...) của các nhóm thuốc điều trị đái tháo đường týp 2.",
        "Giải thích được cơ chế phân tử và chỉ định theo mục tiêu LDL-C hoặc triglycerid của statin, ezetimibe, ức chế PCSK9/inclisiran, fibrate, omega-3 (icosapent ethyl) và nhựa gắn acid mật.",
        "Phân biệt rạch ròi chiến lược thuốc cắt cơn viêm gout cấp (colchicine, NSAID, glucocorticoid) với thuốc hạ acid uric máu lâu dài (allopurinol, febuxostat, probenecid, pegloticase).",
        "Vận dụng được nguyên tắc cá thể hóa thuốc chuyển hóa theo eGFR, bệnh tim mạch xơ vữa, suy tim, thiếu men G6PD và dự phòng bùng phát cơn gout khi khởi trị ULT."
      ],
      "overview": "Rối loạn chuyển hóa glucose, lipid máu và acid uric thường đồng hành trên cùng một người bệnh và là nền tảng thúc đẩy biến cố tim mạch – thận cũng như viêm khớp tinh thể. Tư duy dược lý hiện đại đã vượt xa việc 'chỉ làm đẹp con số xét nghiệm': lựa chọn SGLT2i và GLP-1 RA ở đái tháo đường týp 2 dựa trên lợi ích bảo vệ suy tim, bệnh thận mạn và tim mạch xơ vữa; lấy statin làm trụ cột giảm LDL-C (phối hợp ezetimibe, PCSK9i) còn fibrate phòng viêm tụy cấp khi triglycerid ≥ 5,6 mmol/L; và tách bạch tuyệt đối thuốc chống viêm cơn gout cấp với liệu pháp hạ urat đạt đích (< 360 µmol/L).",
      "sections": [
        {
          "heading": "1. Insulin và các nhóm thuốc điều trị Đái tháo đường týp 2",
          "bullets": [
            "Cơ chế & phân nhóm Insulin: Gắn thụ thể tyrosine kinase → phosphoryl hóa IRS → hoạt hóa PI3K/Akt → đưa kênh vận chuyển GLUT4 ra màng tế bào cơ và mô mỡ tăng thu nhận glucose, đồng thời ức chế tân tạo glucose/phân giải glycogen ở gan và ức chế ly giải mỡ tạo thể ceton. Bốn nhóm chế phẩm: (1) Analog tác dụng rất nhanh (lispro, aspart, glulisine: khởi phát 10–15 phút, đỉnh 1–2h, kéo dài 3–5h — tiêm ngay trước ăn); (2) Tác dụng nhanh/ngắn (Insulin regular: khởi phát 30–60 phút, đỉnh 2–4h, kéo dài 6–8h — tiêm trước ăn 30 phút, là dạng dùng TRUYỀN TĨNH MẠCH cấp cứu DKA/tăng áp lực thẩm thấu); (3) Trung bình (NPH: đỉnh 4–12h, dễ hạ đường huyết ban đêm); (4) Analog nền kéo dài (glargine, detemir, degludec: ít/không đỉnh, ≥ 24h). Chỉ định bắt buộc suốt đời ở ĐTĐ týp 1; cân nhắc ở týp 2 khi HbA1c ≥ 10% hoặc glucose ≥ 16,7 mmol/L (≥ 300 mg/dL), có sụt cân/dị hóa/nhiễm toan ceton, thai kỳ hoặc phẫu thuật cấp. ADR: hạ đường huyết, tăng cân, loạn dưỡng mỡ chỗ tiêm và HẠ KALI MÁU.",
            "Thuốc hạ glucose không phải insulin: (1) Metformin (biguanide): giảm tân tạo glucose tại gan (qua AMPK), tăng nhạy cảm insulin; đầu tay, không gây hạ đường huyết khi đơn trị, không tăng cân; ADR rối loạn tiêu hóa, giảm vitamin B12 kéo dài, hiếm nhưng nặng là NHIỄM TOAN LACTIC — TRÁNH DÙNG KHI eGFR < 30 mL/phút/1,73 m² hoặc suy hô hấp/sốc thiếu oxy; (2) Sulfonylurea (glimepiride, gliclazide) & Meglitinide (repaglinide — ngắn quanh bữa ăn, bỏ bữa thì bỏ liều): gắn SUR1 đóng kênh K_ATP tế bào β → khử cực mở kênh Ca²⁺ tăng tiết insulin → nguy cơ HẠ ĐƯỜNG HUYẾT CAO và tăng cân; (3) Thiazolidinedione (pioglitazone): hoạt hóa PPAR-γ tăng nhạy cảm insulin; ADR giữ nước gây PHÙ, TĂNG NGUY CƠ SUY TIM (tránh ở suy tim có triệu chứng) và gãy xương; (4) Ức chế α-glucosidase (acarbose): uống cùng miếng ăn đầu tiên làm chậm tiêu hóa tinh bột ở ruột; gây đầy hơi, và NẾU HẠ ĐƯỜNG HUYẾT (khi phối hợp insulin/SU) BẮT BUỘC CẤP CỨU BẰNG GLUCOSE/DEXTROSE TINH KHIẾT (đường mía sucrose không kịp thủy phân!).",
            "Nhóm Incretin và SGLT2i — bước ngoặt bảo vệ tim – thận: (1) Ức chế DPP-4 (sitagliptin, linagliptin): kéo dài GLP-1/GIP nội sinh, trung tính cân nặng, ít hạ đường huyết; riêng LINAGLIPTIN không cần chỉnh liều theo chức năng thận. KHÔNG phối hợp DPP-4i với GLP-1 RA (trùng cơ chế)! (2) Chủ vận GLP-1 (liraglutide, dulaglutide, semaglutide) và đồng vận kép GIP/GLP-1 (tirzepatide): tăng tiết insulin và giảm glucagon phụ thuộc glucose, làm chậm rỗng dạ dày, tăng cảm giác no → GIẢM CÂN MẠNH và giảm biến cố tim mạch xơ vữa (ASCVD)/bệnh thận; ADR buồn nôn, sỏi mật, hiếm viêm tụy, lưu ý tiền sử MEN2/ung thư giáp thể tủy; (3) Ức chế SGLT2 (empagliflozin, dapagliflozin, canagliflozin): ức chế tái hấp thu glucose và Na⁺ tại ống lượn gần (đoạn S1–S2) tăng thải 60–80 g glucose/ngày → giảm cân nhẹ, hạ HA nhẹ, BẢO VỆ VƯỢT TRỘI SUY TIM (giảm nhập viện suy tim) VÀ BỆNH THẬN MẠN; ADR gồm nhiễm nấm sinh dục, mất dịch/tụt HA và hiếm nhưng nguy hiểm là NHIỄM TOAN CETON ĐẲNG ĐƯỜNG (glucose máu không quá cao, dễ khởi phát khi nhịn ăn kéo dài, phẫu thuật, stress cấp!)."
          ],
          "table": {
            "headers": [
              "Nhóm thuốc ĐTĐ týp 2",
              "Đích & Cơ chế chính",
              "Tác động Cân nặng / Hạ đường huyết",
              "Ưu tiên bệnh kèm & Cảnh báo ADR đặc hiệu"
            ],
            "rows": [
              [
                "Metformin (Biguanide)",
                "Giảm tân tạo glucose ở gan (AMPK)",
                "Trung tính/giảm nhẹ; Ít hạ ĐH",
                "Thuốc nền tảng; tránh khi eGFR < 30 (nguy cơ toan lactic), thiếu B12"
              ],
              [
                "Sulfonylurea & Meglitinide",
                "Đóng kênh K_ATP tế bào β → tăng tiết insulin",
                "Tăng cân; Nguy cơ hạ ĐH CAO",
                "Chi phí thấp; thận trọng người già, suy thận, bỏ bữa"
              ],
              [
                "Pioglitazone (TZD)",
                "Hoạt hóa thụ thể nhân PPAR-γ",
                "Tăng cân; Ít hạ ĐH đơn trị",
                "Cải thiện đề kháng insulin/NAFLD; giữ nước gây PHÙ, làm nặng SUY TIM, gãy xương"
              ],
              [
                "GLP-1 RA & Tirzepatide",
                "Hoạt hóa GLP-1R (± GIPR), chậm rỗng dạ dày",
                "Giảm cân mạnh; Ít hạ ĐH đơn trị",
                "Ưu tiên ASCVD, béo phì, CKD; ADR tiêu hóa, sỏi mật, không phối hợp DPP-4i"
              ],
              [
                "SGLT2i (Empa-, Dapagliflozin)",
                "Ức chế SGLT2 ống lượn gần → thải glucose niệu",
                "Giảm cân nhẹ; Ít hạ ĐH đơn trị",
                "Ưu tiên hàng đầu SUY TIM, CKD, ASCVD; ADR nấm sinh dục, toan ceton dù glucose không quá cao"
              ]
            ]
          }
        },
        {
          "heading": "2. Thuốc điều trị Rối loạn Lipid máu",
          "bullets": [
            "Định hướng mục tiêu theo lipoprotein: LDL-C là nguyên nhân nhân quả trực tiếp gây xơ vữa động mạch (nguy cơ tim mạch càng cao, đích LDL-C càng phải hạ thấp); ngược lại khi Triglycerid tăng rất cao ≥ 500 mg/dL (≥ 5,6 mmol/L), mục tiêu cấp thiết là hạ TG để ngăn ngừa VIÊM TỤY CẤP.",
            "Các thuốc hạ LDL-C chủ lực: (1) Statin (atorvastatin, rosuvastatin cường độ cao giảm 40–60% LDL-C, uống bất kỳ giờ nào; simvastatin, pravastatin uống buổi tối): ức chế cạnh tranh HMG-CoA reductase tại gan → giảm cholesterol nội bào gan → TĂNG BIỂU HIỆN THỤ THỂ LDL (LDL-R) trên bề mặt tế bào gan để thu nhận LDL-C từ máu; nền tảng số 1 dự phòng tiên phát và thứ phát ASCVD. ADR: đau cơ, tăng CK, hiếm gặp TIÊU CƠ VÂN (nguy cơ tăng vọt khi phối hợp gemfibrozil hoặc chất ức chế CYP3A4 như macrolid, azole, cyclosporin), tăng ALT/AST, tăng nhẹ ĐTĐ mới mắc; chống chỉ định bệnh gan tiến triển và phụ nữ mang thai/cho con bú; (2) Ezetimibe: ức chế protein vận chuyển NPC1L1 tại bờ bàn chải ruột non làm giảm hấp thu cholesterol (giảm thêm 15–25% LDL-C) — thuốc đầu tiên phối hợp thêm khi statin liều tối đa dung nạp chưa đạt đích; (3) Ức chế PCSK9 (kháng thể đơn dòng alirocumab, evolocumab hoặc siRNA tiêm ~6 tháng/lần inclisiran): ngăn PCSK9 phá hủy LDL-R giúp bảo tồn tái tuần hoàn LDL-R → hạ mạnh LDL-C thêm 50–60% ở nhóm nguy cơ rất cao/tăng cholesterol gia đình (ngoài ra còn có bempedoic acid ức chế ATP-citrate lyase tại gan); (4) Nhựa gắn acid mật (cholestyramine, colesevelam): không hấp thu vào máu (dùng được ở thai kỳ), gây táo bón, giảm hấp thu vitamin A, D, E, K/warfarin/digoxin và CÓ THỂ LÀM TĂNG TRIGLYCERID (không dùng khi TG cao!).",
            "Các thuốc hạ Triglycerid: (1) Fibrate (fenofibrate, gemfibrozil): hoạt hóa thụ thể nhân PPAR-α → tăng hoạt tính lipoprotein lipase (LPL) và oxy hóa acid béo → giảm TG 30–50%, tăng HDL-C 10–20%; chỉ định khi TG tăng cao (≥ 5,6 mmol/L) ngừa viêm tụy; ADR gây sỏi mật, tăng men gan và tăng nguy cơ tiêu cơ vân khi phối hợp statin (đặc biệt tránh gemfibrozil + statin!); (2) Acid béo Omega-3 liều dược lý & Icosapent ethyl: giảm tổng hợp VLDL/TG tại gan; chế phẩm EPA tinh khiết kê đơn (icosapent ethyl — không đánh đồng với viên thực phẩm chức năng dầu cá!) giảm biến cố tim mạch ở bệnh nhân nguy cơ cao đang dùng statin còn tăng TG (lưu ý tăng nhẹ nguy cơ rung nhĩ và chảy máu)."
          ],
          "table": {
            "headers": [
              "Nhóm thuốc hạ lipid",
              "Đích phân tử chính",
              "Tác động nổi bật trên Lipid",
              "Vai trò & Lưu ý an toàn quan trọng"
            ],
            "rows": [
              [
                "Statin (Atorvastatin, Rosuvastatin)",
                "Ức chế HMG-CoA reductase → tăng LDL-R gan",
                "Giảm LDL-C mạnh (20–60%)",
                "Nền tảng giảm biến cố ASCVD; theo dõi đau cơ/CK (tiêu cơ vân), men gan; tránh ở thai kỳ"
              ],
              [
                "Ezetimibe",
                "Ức chế kênh vận chuyển NPC1L1 ở ruột non",
                "Giảm LDL-C vừa (15–25%)",
                "Phối hợp đầu tiên với statin khi chưa đạt mục tiêu LDL-C hoặc khi không dung nạp statin"
              ],
              [
                "Ức chế PCSK9 & Inclisiran",
                "Kháng thể kháng PCSK9 hoặc siRNA giảm tổng hợp PCSK9",
                "Giảm LDL-C rất mạnh (50–60%)",
                "Dùng đường tiêm cho nguy cơ tim mạch rất cao / tăng cholesterol gia đình chưa đạt đích"
              ],
              [
                "Fibrate (Fenofibrate, Gemfibrozil)",
                "Hoạt hóa PPAR-α → tăng lipoprotein lipase",
                "Giảm TG mạnh (30–50%), tăng HDL-C",
                "Phòng viêm tụy cấp khi TG ≥ 5,6 mmol/L; gây sỏi mật, bệnh cơ (đặc biệt gemfibrozil + statin)"
              ],
              [
                "Nhựa gắn acid mật (Cholestyramine)",
                "Giữ acid mật trong ruột, cắt chu trình gan - ruột",
                "Giảm LDL-C (15–25%), CÓ THỂ TĂNG TG",
                "Không hấp thu toàn thân; gây táo bón, cản trở hấp thu warfarin, digoxin, vitamin A/D/E/K"
              ]
            ]
          }
        },
        {
          "heading": "3. Thuốc điều trị Bệnh Gout: Cắt cơn viêm cấp và Kiểm soát Acid uric lâu dài (ULT)",
          "bullets": [
            "Nguyên tắc sống còn tách biệt 2 chiến lược: Tinh thể monosodium urate (MSU) hoạt hóa inflammasome NLRP3 tiết IL-1β gây cơn viêm khớp cấp dữ dội. (1) TRONG CƠN GOUT CẤP: Mục tiêu là chống viêm giảm đau càng sớm càng tốt; TUYỆT ĐỐI KHÔNG khởi trị mới allopurinol/febuxostat nhằm mục đích 'cắt đau cấp' (nhưng nếu bệnh nhân vốn đang uống ULT ổn định từ trước thì TIẾP TỤC duy trì, không tự ngừng, đồng thời thêm thuốc chống viêm); (2) ĐIỀU TRỊ HẠ URAT LÂU DÀI (ULT): Điều trị theo đích (treat-to-target) đưa acid uric máu xuống < 360 µmol/L (< 6 mg/dL), hoặc < 300 µmol/L ở gout nặng/có hạt tophi. Khi bắt đầu hoặc tăng liều ULT, sự huy động tinh thể urat rất dễ kích phát cơn gout cấp → BẮT BUỘC DỰ PHÒNG CƠN BÙNG PHÁT bằng colchicine liều thấp (hoặc NSAID/corticoid liều thấp) kéo dài ít nhất 3–6 tháng!",
            "Ba nhóm thuốc cắt cơn gout cấp (lựa chọn theo bệnh đồng mắc): (1) Colchicine: gắn tubulin ức chế polymer hóa vi ống → ngăn bạch cầu trung tính di chuyển/thực bào tinh thể urat (không làm hạ acid uric máu!); dùng sớm hiệu quả cao, cửa sổ hẹp với ADR tiêu chảy, buồn nôn, tích lũy gây ức chế tủy và bệnh thần kinh - cơ — phải giảm liều ở suy thận/suy gan và TRÁNH phối hợp chất ức chế mạnh CYP3A4/P-gp (như clarithromycin); (2) NSAID (naproxen, indomethacin, ibuprofen): tránh ở CKD, loét tiêu hóa, suy tim, dùng chống đông; (3) Glucocorticoid (uống hoặc tiêm nội khớp): lựa chọn tốt khi chống chỉ định NSAID và colchicine (ví dụ suy thận nặng), lưu ý tăng đường huyết ở người ĐTĐ.",
            "Bốn thuốc hạ acid uric mạn tính (ULT): (1) Allopurinol: ức chế enzym xanthine oxidase (XO) làm giảm tạo acid uric từ hypoxanthine/xanthine; là lựa chọn NỀN TẢNG ĐẦU TAY, phải khởi đầu liều thấp tăng dần theo eGFR; cảnh giác biến chứng hiếm nhưng tử vong cao là HỘI CHỨNG QUÁ MẪN ALLOPURINOL (SJS/TEN, DRESS); (2) Febuxostat: ức chế XO cấu trúc không purine, thay thế khi không dung nạp/không đạt đích với allopurinol, lưu ý theo dõi men gan và cảnh báo an toàn tim mạch; (3) Probenecid: ức chế URAT1 ở ống thận làm tăng thải acid uric qua nước tiểu — KHÔNG hiệu quả khi suy thận và CHỐNG CHỈ ĐỊNH khi có tiền sử sỏi thận urat hoặc tăng sản xuất urat niệu; (4) Pegloticase: enzym uricase tái tổ hợp truyền tĩnh mạch chuyển urat thành allantoin tan mạnh trong nước cho gout tophi nặng kháng trị — nguy cơ phản vệ khi truyền và BẮT BUỘC SÀNG LỌC THIẾU MEN G6PD trước dùng (vì sinh H₂O₂ gây tan máu cấp và methemoglobin máu ở người thiếu G6PD!)."
          ]
        }
      ],
      "clinicalPearls": [
        "Liên hệ Răng Hàm Mặt: Trước phẫu thuật miệng kéo dài cần bệnh nhân nhịn ăn ở người đái tháo đường đang dùng thuốc ức chế SGLT2 (empagliflozin, dapagliflozin), bác sĩ phải cảnh giác biến chứng 'nhiễm toan ceton đái tháo đường đẳng đường' (euglycemic DKA): bệnh nhân thở nhanh sâu, buồn nôn, mệt lả, toan ceton nặng dù thử đường huyết mao mạch chỉ quanh 9–12 mmol/L!",
        "Nếu bệnh nhân đang uống Acarbose phối hợp với Sulfonylurea hoặc Insulin mà bị cơn hạ đường huyết trên ghế khám, cho uống nước đường mía (sucrose) sẽ KHÔNG cấp cứu kịp vì acarbose đang khóa enzym phân giải sucrose tại ruột; bắt buộc phải cho uống/truyền GLUCOSE (dextrose) nguyên chất!",
        "Cặp tương tác hủy cơ vân kinh điển cần tránh trong đơn thuốc nha khoa/nội khoa: Bệnh nhân đang uống Simvastatin hoặc Atorvastatin liều cao mà được kê kháng sinh Clarithromycin/Erythromycin hoặc thuốc kháng nấm Itraconazole (ức chế mạnh CYP3A4), hay phối hợp với Gemfibrozil sẽ làm nguy cơ tiêu cơ vân cấp tăng gấp nhiều lần.",
        "Trong điều trị rối loạn tiểu cầu/thận ở bệnh nhân ĐTĐ týp 2 suy thận nặng (eGFR < 30 mL/phút/1,73 m²): Metformin bị chống chỉ định do nguy cơ nhiễm toan lactic; nếu cần một thuốc nhóm ức chế DPP-4 tiện lợi không phải chỉnh liều theo eGFR, Linagliptin là hoạt chất nổi bật.",
        "Hai nguyên tắc vàng về Allopurinol trong bệnh Gout: (1) Không bắt đầu uống viên Allopurinol đầu tiên ngay giữa cơn gout cấp đang sưng đau dữ dội nếu trước đó chưa dùng, nhưng nếu đang uống duy trì hàng ngày thì KHÔNG ĐƯỢC NGỪNG khi lên cơn cấp; (2) Khi khởi trị Allopurinol phải kèm dự phòng Colchicine liều thấp trong ít nhất 3–6 tháng."
      ],
      "flashcards": [
        {
          "id": "duocly-08-fc01",
          "front": "Chế phẩm Insulin nào thường được dùng đường truyền tĩnh mạch trong cấp cứu nhiễm toan ceton (DKA), và rối loạn điện giải nào bắt buộc phải theo dõi?",
          "back": "Insulin người tác dụng ngắn (Insulin Regular).\nBắt buộc theo dõi HẠ KALI MÁU (do insulin thúc đẩy dịch chuyển K⁺ từ máu vào trong tế bào).",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-08-fc02",
          "front": "Ngưỡng chức năng thận (eGFR) chống chỉ định dùng Metformin là bao nhiêu và nhằm phòng ngừa biến chứng nguy hiểm nào?",
          "back": "Tránh dùng Metformin khi eGFR < 30 mL/phút/1,73 m² (cũng như trong suy hô hấp/sốc thiếu oxy mô cấp) để phòng ngừa biến chứng NHIỄM TOAN LACTIC.",
          "tag": "Chống chỉ định"
        },
        {
          "id": "duocly-08-fc03",
          "front": "Ở bệnh nhân đái tháo đường týp 2 có kèm Suy tim hoặc Bệnh thận mạn, nhóm thuốc hạ đường huyết uống nào được ưu tiên hàng đầu và ADR hiếm nhưng nguy hiểm của nhóm đó là gì?",
          "back": "Nhóm ức chế SGLT2 (empagliflozin, dapagliflozin).\nADR thường gặp: nhiễm nấm sinh dục; ADR hiếm nhưng nghiêm trọng: nhiễm toan ceton đái tháo đường ngay cả khi glucose máu không tăng quá cao (nhất là khi nhịn ăn, phẫu thuật, stress).",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-08-fc04",
          "front": "Vì sao khi bệnh nhân dùng Acarbose (phối hợp Sulfonylurea/Insulin) bị hạ đường huyết thì phải xử trí bằng Glucose (dextrose) thay vì đường ăn thông thường (sucrose)?",
          "back": "Vì Acarbose ức chế enzym α-glucosidase tại bờ bàn chải ruột non làm ngăn cản thủy phân đường đôi sucrose thành glucose, chỉ có glucose đơn chất mới hấp thu trực tiếp được ngay.",
          "tag": "Chất giải độc"
        },
        {
          "id": "duocly-08-fc05",
          "front": "Giải thích chuỗi cơ chế giúp nhóm Statin làm giảm mạnh nồng độ LDL-C trong huyết tương?",
          "back": "Statin ức chế cạnh tranh enzym HMG-CoA reductase làm giảm tổng hợp cholesterol trong tế bào gan → gan phản ứng bằng cách tăng biểu hiện thụ thể LDL (LDL-R) trên màng tế bào → tăng thu nhận và thanh thải LDL-C khỏi máu.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-08-fc06",
          "front": "Đích phân tử của Ezetimibe và của thuốc ức chế PCSK9 (evolocumab, alirocumab, inclisiran) trong hạ LDL-C khác nhau như thế nào?",
          "back": "Ezetimibe ức chế protein vận chuyển NPC1L1 tại bờ bàn chải ruột non làm giảm hấp thu cholesterol.\nThuốc ức chế PCSK9 (kháng thể đơn dòng hoặc siRNA inclisiran) ngăn PCSK9 thoái giáng thụ thể LDL tại gan, giúp bảo tồn LDL-R hạ thêm 50–60% LDL-C.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-08-fc07",
          "front": "Khi nồng độ Triglycerid máu tăng rất cao ≥ 500 mg/dL (≥ 5,6 mmol/L), biến chứng cấp tính nào đe dọa người bệnh và nhóm thuốc nào tác động qua PPAR-α để hạ Triglycerid?",
          "back": "Nguy cơ VIÊM TỤY CẤP.\nNhóm Fibrate (fenofibrate, gemfibrozil) hoạt hóa thụ thể nhân PPAR-α làm tăng hoạt tính lipoprotein lipase giảm 30–50% TG (lưu ý tránh phối hợp gemfibrozil với statin vì nguy cơ tiêu cơ vân).",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-08-fc08",
          "front": "Cơ chế chống viêm đặc hiệu của Colchicine trong cơn gout cấp là gì và tương tác thuốc nào rất nguy hiểm ở người suy thận?",
          "back": "Colchicine gắn vào tubulin, ức chế polymer hóa vi ống làm giảm di chuyển và hoạt hóa bạch cầu trung tính (không làm giảm acid uric). Tránh phối hợp với chất ức chế mạnh CYP3A4/P-gp (như clarithromycin) đặc biệt khi suy thận/suy gan vì gây ngộ độc tủy và cơ - thần kinh.",
          "tag": "Tương tác thuốc"
        },
        {
          "id": "duocly-08-fc09",
          "front": "Mục tiêu nồng độ acid uric máu khi điều trị hạ urat lâu dài (ULT) bằng Allopurinol/Febuxostat là bao nhiêu và dự phòng cơn bùng phát như thế nào?",
          "back": "Mục tiêu urat máu < 360 µmol/L (< 6 mg/dL), hoặc < 300 µmol/L ở gout nặng/có tophi.\nKhi bắt đầu hoặc chỉnh liều ULT, cần dự phòng cơn gout bùng phát bằng colchicine liều thấp (hoặc chống viêm phù hợp) trong ít nhất 3–6 tháng.",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-08-fc10",
          "front": "Cơ chế của Pegloticase trong gout mạn kháng trị là gì và xét nghiệm sàng lọc nào bắt buộc phải làm trước khi truyền?",
          "back": "Pegloticase là enzym uricase chuyển acid uric thành allantoin dễ tan trong nước thải qua thận.\nBắt buộc sàng lọc thiếu hụt men G6PD trước điều trị vì nguy cơ gây thiếu máu tan máu cấp và methemoglobin máu.",
          "tag": "Chống chỉ định"
        }
      ],
      "questions": [
        {
          "id": "duocly-08-q01",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Các thuốc hạ đường huyết nhóm sulfonylurea (như glimepiride, gliclazide) kích thích tế bào β đảo tụy bài tiết insulin thông qua cơ chế trực tiếp nào sau đây?",
          "options": [
            "Gắn vào tiểu đơn vị SUR1 làm đóng kênh K_ATP gây khử cực màng và mở kênh Ca²⁺",
            "Ức chế enzym α-glucosidase tại bờ bàn chải ruột non làm chậm hấp thu carbohydrate",
            "Ức chế đồng vận chuyển SGLT2 tại đoạn S1–S2 ống lượn gần làm tăng thải glucose niệu",
            "Hoạt hóa thụ thể nhân PPAR-γ làm tăng phiên mã các gen nhạy cảm insulin ở mô mỡ"
          ],
          "answerIndex": 0,
          "explanation": "Sulfonylurea (và meglitinide ở vị trí gắn khác) gắn lên SUR1 của kênh K_ATP trên màng tế bào β tụy làm đóng kênh K⁺ → khử cực màng → mở kênh Ca²⁺ phụ thuộc điện thế → giải phóng insulin (nên phụ thuộc tế bào β còn chức năng và có nguy cơ hạ đường huyết cao)."
        },
        {
          "id": "duocly-08-q02",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Cơ chế chính xác giúp các thuốc nhóm statin (atorvastatin, rosuvastatin) làm giảm nồng độ LDL-cholesterol trong máu từ 20% đến 60% là gì?",
          "options": [
            "Khóa hoàn toàn protein vận chuyển NPC1L1 ở tế bào biểu mô ruột non không cho hấp thu sterol",
            "Ức chế cạnh tranh HMG-CoA reductase tại gan làm giảm cholesterol nội bào và tăng biểu hiện thụ thể LDL",
            "Hoạt hóa thụ thể nhân PPAR-α tại mô cơ vân làm tăng thủy phân hạt chylomicron sau bữa ăn",
            "Gắn kết trực tiếp với muối mật trong lòng hồi tràng ngăn cản chu trình tái hấp thu gan - ruột"
          ],
          "answerIndex": 1,
          "explanation": "Statin ức chế cạnh tranh enzym giới hạn tốc độ tổng hợp cholesterol tại gan là HMG-CoA reductase → cholesterol nội bào gan giảm kích thích tế bào gan tăng biểu hiện thụ thể LDL (LDL-R) trên bề mặt → tăng bắt giữ và thanh thải LDL-C khỏi tuần hoàn."
        },
        {
          "id": "duocly-08-q03",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Trong điều trị đái tháo đường týp 2, vì sao các hướng dẫn thực hành KHÔNG khuyến cáo phối hợp đồng thời một thuốc ức chế DPP-4 (như sitagliptin) với một thuốc đồng vận thụ thể GLP-1 (như semaglutide)?",
          "options": [
            "Vì sự phối hợp này gây hạ đường huyết kịch phát không đáp ứng với truyền glucose ưu trương",
            "Vì sitagliptin cảm ứng enzym phân hủy peptide làm mất hoàn toàn hoạt tính của semaglutide sau 1 giờ",
            "Vì cả hai cùng tác động lên trục tín hiệu incretin nên không mang lại lợi ích bổ sung có ý nghĩa mà tăng chi phí/ADR",
            "Vì hai thuốc đối kháng hóa học trực tiếp tạo kết tủa gây tắc ống tụy ngoại tiết cấp tính"
          ],
          "answerIndex": 2,
          "explanation": "Theo nguyên tắc phối hợp thuốc ĐTĐ trong bài giảng, chỉ phối hợp các nhóm có cơ chế bổ sung nhau; DPP-4i và GLP-1 RA cùng tác động qua con đường thụ thể GLP-1 nên không phối hợp với nhau do không đem lại lợi ích lâm sàng cộng thêm đáng kể."
        },
        {
          "id": "duocly-08-q04",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Nhóm thuốc hạ lipid máu nào sau đây hoạt động tại lòng ruột không hấp thu toàn thân nhưng KHÔNG được dùng ở bệnh nhân có tăng triglycerid máu nặng vì thuốc có thể làm nồng độ triglycerid tăng cao hơn?",
          "options": [
            "Nhóm fibrate (fenofibrate)",
            "Acid béo omega-3 (icosapent ethyl)",
            "Nhựa gắn acid mật (cholestyramine)",
            "Thuốc ức chế PCSK9 (evolocumab)"
          ],
          "answerIndex": 2,
          "explanation": "Nhựa gắn acid mật (cholestyramine, colesevelam) giữ acid mật tại ruột giúp giảm LDL-C 15–25% và không hấp thu toàn thân, nhưng lại kích thích gan tăng tổng hợp VLDL làm TĂNG triglycerid (5–20% hoặc hơn), nên không dùng khi triglycerid máu cao."
        },
        {
          "id": "duocly-08-q05",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Xét nghiệm sàng lọc nào là bắt buộc trước khi chỉ định truyền tĩnh mạch pegloticase cho bệnh nhân gout mạn tính nặng kháng trị?",
          "options": [
            "Đo thời gian prothrombin và chỉ số INR để hiệu chỉnh liều khởi đầu theo đông máu",
            "Đo nồng độ peptide C lúc đói để loại trừ suy giảm chức năng tế bào β đảo tụy",
            "Định lượng hoạt độ men G6PD hồng cầu để phòng nguy cơ tan máu và methemoglobin máu",
            "Xét nghiệm đột biến kênh RYR1 cơ vân để phòng ngừa biến chứng tăng thân nhiệt ác tính"
          ],
          "answerIndex": 2,
          "explanation": "Pegloticase là enzym uricase chuyển acid uric thành allantoin (quá trình phản ứng giải phóng H₂O₂ gây stress oxy hóa mạnh lên hồng cầu), do đó bắt buộc sàng lọc thiếu hụt G6PD trước điều trị để tránh tan máu cấp và methemoglobin máu."
        },
        {
          "id": "duocly-08-q06",
          "type": "concept",
          "difficulty": "hard",
          "stem": "Phát biểu nào sau đây phân biệt đúng vai trò giữa probenecid và allopurinol trong điều trị kiểm soát acid uric lâu dài (ULT) ở bệnh nhân gout?",
          "options": [
            "Probenecid có hiệu quả mạnh nhất ở bệnh nhân suy thận giai đoạn cuối còn allopurinol không cần chỉnh liều theo thận",
            "Cả hai thuốc đều chỉ uống trong đúng 5 ngày khi khớp đang sưng đỏ rồi ngừng hẳn ngay khi hết đau",
            "Probenecid là thuốc cắt cơn đau gout cấp trong 2 giờ đầu còn allopurinol chỉ dùng tiêm nội khớp",
            "Allopurinol ức chế xanthine oxidase giảm tạo urat (lựa chọn nền tảng), còn probenecid ức chế URAT1 tăng thải urat và chống chỉ định khi có sỏi urat"
          ],
          "answerIndex": 3,
          "explanation": "Allopurinol ức chế XO làm giảm tổng hợp acid uric nên là thuốc nền tảng đầu tay (cần khởi liều thấp chỉnh theo chức năng thận, cảnh giác SJS/TEN); còn probenecid ức chế tái hấp thu urat qua URAT1 làm tăng thải urat qua nước tiểu, đòi hỏi chức năng thận còn đủ và chống chỉ định ở người có sỏi thận urat/tăng urat niệu."
        },
        {
          "id": "duocly-08-q07",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 58 tuổi mới được chẩn đoán đái tháo đường týp 2 (HbA1c 8,4%, BMI 31 kg/m², eGFR 72 mL/phút/1,73 m²), có tiền sử nhồi máu cơ tim đã đặt stent và suy tim phân suất tống máu giảm ổn định. Bên cạnh thay đổi lối sống, nhóm thuốc hạ đường huyết nào cần được ưu tiên hàng đầu nhờ bằng chứng bảo vệ suy tim và tim mạch vượt trội?",
          "options": [
            "Thuốc ức chế SGLT2 (như empagliflozin hoặc dapagliflozin)",
            "Pioglitazone (nhóm thiazolidinedione) đơn trị liều cao",
            "Acarbose (nhóm ức chế α-glucosidase) đơn trị liệu",
            "Glimepiride (nhóm sulfonylurea) phối hợp repaglinide"
          ],
          "answerIndex": 0,
          "explanation": "Ở bệnh nhân ĐTĐ týp 2 có bệnh tim mạch xơ vữa và đặc biệt là SUY TIM, nhóm ức chế SGLT2 (empagliflozin, dapagliflozin) được ưu tiên hàng đầu vì giảm rõ rệt nhập viện do suy tim và biến cố tim mạch lớn, đồng thời giúp giảm cân. Ngược lại, pioglitazone bị tránh dùng ở suy tim vì gây giữ nước/phù làm nặng suy tim."
        },
        {
          "id": "duocly-08-q08",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nữ 65 tuổi đái tháo đường týp 2 đang dùng phối hợp glimepiride và acarbose. Khi ngồi chờ khám Răng Hàm Mặt vì bỏ bữa sáng, bệnh nhân vã mồ hôi lạnh, run tay, đường huyết mao mạch 2,8 mmol/L (bệnh nhân vẫn tỉnh, nuốt tốt). Chất nào phải được chọn cho bệnh nhân uống ngay để nâng đường huyết kịp thời?",
          "options": [
            "Sữa tươi không đường giàu đạm casein và chất béo",
            "Bánh quy tinh bột ngô nhai kỹ để hấp thu từ từ",
            "Nước pha đường mía tinh luyện (sucrose) đặc ấm",
            "Dung dịch hoặc viên đường glucose (dextrose) nguyên chất"
          ],
          "answerIndex": 3,
          "explanation": "Vì bệnh nhân đang uống acarbose (ức chế α-glucosidase tại ruột non), quá trình thủy phân tinh bột và đường đôi sucrose bị phong bế nên uống đường mía hay ăn bánh sẽ không cấp cứu kịp cơn hạ đường huyết; bắt buộc phải dùng đường đơn glucose (dextrose)."
        },
        {
          "id": "duocly-08-q09",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nam 62 tuổi có tiền sử nhồi máu cơ tim 2 năm trước (phân tầng nguy cơ tim mạch rất cao), đang tuân thủ tốt atorvastatin 40–80 mg/ngày (liều tối đa dung nạp được, không đau cơ, men gan bình thường) nhưng xét nghiệm LDL-C vẫn còn 2,1 mmol/L (chưa đạt mục tiêu đích), triglycerid 1,6 mmol/L. Bước phối hợp thuốc đường uống hợp lý tiếp theo để hạ thêm LDL-C là gì?",
          "options": [
            "Phối hợp thêm gemfibrozil liều cao để tăng cường phân hủy LDL qua thụ thể PPAR-α",
            "Phối hợp thêm ezetimibe (và nếu vẫn chưa đạt đích có thể xét thêm thuốc ức chế PCSK9)",
            "Giữ nguyên phác đồ không can thiệp vì không được phép phối hợp bất kỳ thuốc nào với statin",
            "Ngừng atorvastatin và chuyển hẳn sang uống viên thực phẩm bổ sung dầu cá omega-3"
          ],
          "answerIndex": 1,
          "explanation": "Theo ca lâm sàng trong bài giảng, ở bệnh nhân ASCVD nguy cơ rất cao đã dùng statin liều tối đa dung nạp mà LDL-C chưa đạt mục tiêu, bước chuẩn mực tiếp theo là bổ sung ezetimibe (ức chế NPC1L1 ruột giảm thêm 15–25% LDL-C); nếu vẫn chưa đạt mới xét thêm thuốc ức chế PCSK9."
        },
        {
          "id": "duocly-08-q10",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 47 tuổi khám sức khỏe phát hiện huyết tương đục như sữa với nồng độ triglycerid máu 9,2 mmol/L (~815 mg/dL), LDL-C 2,4 mmol/L. Bên cạnh chế độ ăn kiêng mỡ/rượu nghiêm ngặt, nhóm thuốc nào được chỉ định ưu tiên để hạ nhanh triglycerid nhằm giảm nguy cơ viêm tụy cấp?",
          "options": [
            "Fenofibrate (nhóm fibrate)",
            "Cholestyramine (nhựa gắn acid mật)",
            "Colchicine liều thấp dự phòng",
            "Ezetimibe đơn trị liệu"
          ],
          "answerIndex": 0,
          "explanation": "Khi triglycerid tăng nặng ≥ 5,6 mmol/L (≥ 500 mg/dL), nguy cơ viêm tụy cấp tăng rõ rệt; nhóm fibrate (ưu tiên fenofibrate) hoạt hóa PPAR-α giúp hạ triglycerid 30–50% là chỉ định chính để giảm nguy cơ viêm tụy."
        },
        {
          "id": "duocly-08-q11",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nam 55 tuổi có hạt tophi vành tai, tiền sử 4 cơn gout trong năm qua, acid uric máu 560 µmol/L, eGFR 68 mL/phút/1,73 m², chưa từng điều trị hạ urat. Hôm nay bệnh nhân đến khám vì khớp bàn ngón chân cái sưng nóng đỏ đau cấp dữ dội giờ thứ 6 (không có bệnh dạ dày hay tim mạch). Chiến lược xử trí nào đúng nguyên tắc cho cả giai đoạn cấp và lâu dài?",
          "options": [
            "Tiêm tĩnh mạch pegloticase ngay tại phòng khám ngoại trú và dặn người bệnh ngừng toàn bộ thuốc khi khớp hết đau",
            "Cắt cơn viêm cấp sớm bằng NSAID/colchicine; kiểm soát lâu dài bằng allopurinol đạt đích kèm colchicine dự phòng 3–6 tháng",
            "Uống ngay allopurinol liều cao đơn độc để hạ nhanh acid uric giúp khớp bàn ngón hết sưng đau ngay trong ngày đầu",
            "Dùng probenecid liều nạp cao đơn độc để đẩy tinh thể urat ra khỏi bao hoạt dịch ngay trong giai đoạn viêm cấp"
          ],
          "answerIndex": 1,
          "explanation": "Trong cơn gout cấp phải ưu tiên kiểm soát viêm sớm bằng colchicine, NSAID hoặc corticoid (không dùng allopurinol để cắt đau cấp). Bệnh nhân có ≥ 2 cơn/năm và có hạt tophi nên có chỉ định tuyệt đối điều trị hạ urat lâu dài (ULT) đầu tay bằng allopurinol chỉnh liều đạt đích (< 360 µmol/L, hoặc < 300 µmol/L khi có tophi), kết hợp dự phòng bùng phát bằng colchicine liều thấp ít nhất 3–6 tháng."
        },
        {
          "id": "duocly-08-q12",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nữ 71 tuổi bị đái tháo đường týp 2 và suy thận mạn tiến triển (eGFR giảm xuống còn 22 mL/phút/1,73 m²) kèm đợt nhiễm trùng phổi cấp thiếu oxy máu. Đánh giá và điều chỉnh thuốc hạ đường huyết nào sau đây là bắt buộc vì an toàn người bệnh?",
          "options": [
            "Phối hợp thêm pioglitazone liều cao để rút dịch phù phổi và ngăn chặn toan chuyển hóa tại ống thận",
            "Khởi trị ngay glimepiride liều tối đa vì thuốc thải hoàn toàn qua phổi không gây nguy cơ hạ đường huyết",
            "Tăng gấp đôi liều metformin uống để bù trừ lượng glucose tăng vọt do phản ứng viêm nhiễm trùng phổi",
            "Ngừng metformin (tránh nguy cơ toan lactic khi eGFR < 30 và thiếu oxy cấp) và chuyển phác đồ như insulin"
          ],
          "answerIndex": 3,
          "explanation": "Metformin chống chỉ định khi eGFR < 30 mL/phút/1,73 m² và phải tạm ngừng trong các bệnh lý cấp tính gây thiếu oxy mô hoặc suy thận cấp để tránh tích lũy thuốc gây nhiễm toan lactic đe dọa tính mạng; trong bệnh cấp nặng nội viện kèm suy thận nặng, insulin là lựa chọn kiểm soát đường huyết an toàn và linh hoạt."
        }
      ]
    },
    {
      "id": "duocly-09",
      "title": "Thuốc tác dụng trên quá trình đông máu và tiêu fibrin",
      "sourceFiles": [
        {
          "name": "Thuốc tác dụng trên quá trình đông máu (17-11-2026).pdf",
          "driveId": "1Mq0Yt3UpFclX8x0C6j-NfWtr4-Zh29d9"
        }
      ],
      "objectives": [
        "Phân biệt được vai trò sinh lý và chỉ định định hướng giữa thuốc kháng tiểu cầu (huyết khối động mạch), thuốc chống đông (huyết khối tĩnh mạch/rung nhĩ), thuốc tiêu sợi huyết và thuốc chống tiêu sợi huyết.",
        "Trình bày được cơ chế phân tử, chỉ định bắt buộc, xét nghiệm theo dõi và phác đồ đảo ngược xuất huyết của Warfarin, DOAC (dabigatran, apixaban, rivaroxaban, edoxaban) và nhóm Heparin/Fondaparinux.",
        "Nhận diện được cơ chế miễn dịch tăng đông và nguyên tắc xử trí giảm tiểu cầu do heparin týp 2 (HIT).",
        "So sánh được cơ chế, tính chất gắn hồi phục/không hồi phục và lưu ý an toàn của Aspirin liều thấp và các thuốc ức chế P2Y12 (clopidogrel, prasugrel, ticagrelor) trong kháng tiểu cầu kép (DAPT).",
        "Vận dụng được chỉ định theo cửa sổ thời gian của thuốc tiêu sợi huyết (alteplase, tenecteplase), cơ chế cầm máu của Tranexamic acid và quản lý bệnh nhân dùng thuốc chống huyết khối trong Răng Hàm Mặt."
      ],
      "overview": "Quá trình cầm máu và huyết khối gồm ba mắt xích nối tiếp: tiểu cầu kết tập tạo nút cầm máu ban đầu (chiếm ưu thế trong 'huyết khối trắng' động mạch), dòng thác đông máu tạo thrombin chuyển fibrinogen thành lưới fibrin bền vững (chiếm ưu thế trong 'huyết khối đỏ' tĩnh mạch và tiểu nhĩ trái khi rung nhĩ), và hệ plasmin tiêu giải fibrin. Hiểu rõ đích tác động, xét nghiệm giám sát (INR, aPTT), chất đối kháng đặc hiệu (vitamin K + PCC, protamine, idarucizumab, andexanet alfa) cùng thuốc chống tiêu sợi huyết (tranexamic acid) là kiến thức sống còn cho bác sĩ Răng Hàm Mặt khi nhổ răng và phẫu thuật miệng trên bệnh nhân tim mạch.",
      "sections": [
        {
          "heading": "1. Thuốc chống đông đường uống: Kháng Vitamin K (Warfarin) và DOAC",
          "bullets": [
            "Nguyên tắc chung: Thuốc chống đông làm giảm tạo thrombin (IIa) và fibrin → ngăn hình thành và lan rộng cục máu đông (chủ lực trong DVT, PE và dự phòng đột quỵ do rung nhĩ), nhưng KHÔNG trực tiếp làm tan cục máu đông đã hình thành.",
            "Kháng Vitamin K — Warfarin: Ức chế enzym VKORC1 tại gan → ngăn tái sinh vitamin K dạng khử → giảm γ-carboxyl hóa làm mất chức năng các yếu tố đông máu II, VII, IX, X cùng hai protein kháng đông tự nhiên là Protein C và Protein S. Khởi phát tác dụng CHẬM (phải chờ các yếu tố đang lưu hành thoái giáng hết); biến chứng hiếm gặp sớm khi khởi trị liều cao hoặc ở người thiếu protein C/S là HOẠI TỬ DA (do protein C có t1/2 ngắn giảm trước gây trạng thái tăng đông thoáng qua). Bắt buộc theo dõi chỉ số INR (mục tiêu thường 2,0–3,0; cao hơn ở một số van cơ học). Nhiều tương tác thuốc (kháng sinh, amiodarone, NSAID) và thức ăn: dặn bệnh nhân GIỮ LƯỢNG RAU XANH (VITAMIN K) ỔN ĐỊNH đều đặn chứ không kiêng tuyệt đối! Đảo ngược khi chảy máu nặng đe dọa tính mạng: Ngừng warfarin + tiêm tĩnh mạch VITAMIN K phối hợp phức hợp prothrombin cô đặc 4 yếu tố (PCC 4 yếu tố; hoặc huyết tương tươi đông lạnh FFP nếu không có PCC — vì vitamin K đơn độc không đảo ngược tức thì!).",
            "Thuốc chống đông đường uống trực tiếp — DOAC: Gồm nhóm ức chế trực tiếp yếu tố Xa (Apixaban, Rivaroxaban, Edoxaban — đuôi '-xaban') và nhóm ức chế trực tiếp thrombin/IIa (Dabigatran). Ưu điểm vượt trội: khởi phát nhanh, liều cố định không cần đo INR thường quy, ít tương tác thức ăn/thuốc hơn và nguy cơ xuất huyết nội sọ THẤP HƠN warfarin. Giới hạn & Chống chỉ định: Phụ thuộc chức năng thận ở các mức độ khác nhau, t1/2 ngắn nên quên liều làm mất hiệu lực chống đông nhanh (không tự ý giảm liều apixaban chỉ vì lớn tuổi mà phải theo đúng tiêu chí giảm liều!). KHÔNG DÙNG DOAC ở bệnh nhân mang VAN TIM CƠ HỌC, HẸP VAN HAI LÁ DO THẤP mức độ vừa – nặng (hai nhóm này bắt buộc dùng Warfarin!) và trong THAI KỲ (thai kỳ ưu tiên LMWH).",
            "Thuốc giải độc đặc hiệu của DOAC (chỉ dùng khi chảy máu đe dọa tính mạng hoặc phẫu thuật tối cấp cứu): Dabigatran được hóa giải đặc hiệu bởi kháng thể đơn dòng IDARUCIZUMAB; Apixaban và Rivaroxaban được hóa giải bởi protein 'mồi' yếu tố Xa là ANDEXANET ALFA (hoặc cân nhắc PCC khi không có sẵn)."
          ],
          "table": {
            "headers": [
              "Thuốc chống đông",
              "Đích & Cơ chế phân tử",
              "Xét nghiệm theo dõi & Chỉ định đặc thù",
              "Thuốc đảo ngược đặc hiệu khi xuất huyết nặng"
            ],
            "rows": [
              [
                "Warfarin (VKA)",
                "Ức chế VKORC1 → giảm γ-carboxyl hóa yếu tố II, VII, IX, X (và Protein C, S)",
                "Theo dõi INR (thường 2,0–3,0); BẮT BUỘC dùng cho van tim cơ học & hẹp van 2 lá do thấp vừa–nặng",
                "Vitamin K đường tĩnh mạch + PCC 4 yếu tố (hoặc FFP nếu không có PCC)"
              ],
              [
                "Dabigatran (DOAC)",
                "Ức chế trực tiếp Thrombin (yếu tố IIa) tự do và gắn fibrin",
                "Không cần INR thường quy; kiểm tra chức năng thận, CTM; tránh ở van cơ học, thai kỳ",
                "Idarucizumab (kháng thể đơn dòng gắn đặc hiệu dabigatran)"
              ],
              [
                "Apixaban, Rivaroxaban, Edoxaban (DOAC)",
                "Ức chế trực tiếp yếu tố Xa → ngăn chuyển prothrombin thành thrombin",
                "Không cần INR thường quy; chọn liều theo chỉ định, tuổi, cân nặng, chức năng thận",
                "Andexanet alfa (chất mồi yếu tố Xa; hoặc cân nhắc PCC khi không sẵn có)"
              ],
              [
                "UFH (Heparin không phân đoạn)",
                "Hoạt hóa Antithrombin (AT), chuỗi dài tạo cầu nối ức chế mạnh cả IIa và Xa",
                "IV/SC; theo dõi aPTT hoặc anti-Xa; dễ chỉnh liều ở suy thận/phẫu thuật",
                "Protamine sulfate đảo ngược GẦN NHƯ HOÀN TOÀN; nguy cơ HIT cao nhất"
              ],
              [
                "LMWH (Enoxaparin) & Fondaparinux",
                "Qua Antithrombin: LMWH ưu thế Xa > IIa; Fondaparinux (pentasaccharide) CHỈ ức chế Xa",
                "Tiêm dưới da, PK dự đoán được, không cần xét nghiệm đông máu thường quy (ưu tiên LMWH ở thai kỳ)",
                "Protamine chỉ đảo ngược MỘT PHẦN LMWH và hầu như không đảo ngược Fondaparinux"
              ]
            ]
          }
        },
        {
          "heading": "2. Nhóm Heparin (UFH, LMWH, Fondaparinux) và biến chứng HIT",
          "bullets": [
            "Cơ chế qua Antithrombin (AT): Cả 3 nhóm đều gắn và làm tăng vọt hoạt tính của antithrombin nội sinh. UFH có chuỗi polysaccharide đủ dài để ôm tạo cầu nối giữa AT và thrombin nên ức chế mạnh cả Xa lẫn IIa (theo dõi bằng aPTT hoặc anti-Xa, hóa giải gần như hoàn toàn bằng Protamine). LMWH (enoxaparin, dalteparin) chuỗi ngắn hơn nên ưu thế ức chế Xa hơn IIa, tiêm dưới da ổn định không cần aPTT thường quy (protamine chỉ hóa giải một phần). Fondaparinux là pentasaccharide tổng hợp chỉ gắn AT để ức chế chọn lọc Xa, không ức chế IIa.",
            "Giảm tiểu cầu do Heparin týp 2 (HIT — Heparin-Induced Thrombocytopenia): Là phản ứng miễn dịch tạo kháng thể chống phức hợp PF4–heparin; phức hợp miễn dịch này HOẠT HÓA TIỂU CẦU MẠNH MẼ → HIT KHÔNG PHẢI LÀ BỆNH CHẢY MÁU MÀ LÀ TÌNH TRẠNG TĂNG ĐÔNG GÂY HUYẾT KHỐI ĐỘNG – TĨNH MẠCH NGUY HIỂM! Thường khởi phát vào ngày thứ 5–10 sau dùng heparin (sớm hơn nếu mới phơi nhiễm gần đây) với số lượng tiểu cầu giảm ≥ 50% so với ban đầu (UFH gặp nhiều hơn LMWH). Xử trí bắt buộc: (1) Ngừng TẤT CẢ mọi nguồn heparin (kể cả dịch tráng rửa ống thông/flush!); (2) TUYỆT ĐỐI KHÔNG chuyển từ UFH sang LMWH (vì kháng thể phản ứng chéo!); (3) Khởi trị ngay một thuốc chống đông không phải heparin như argatroban, bivalirudin hoặc fondaparinux theo chuyên khoa."
          ]
        },
        {
          "heading": "3. Thuốc chống kết tập tiểu cầu và Kháng tiểu cầu kép (DAPT)",
          "bullets": [
            "Vai trò cốt lõi: Dự phòng và điều trị huyết khối động mạch giàu tiểu cầu ('white clot': hội chứng vành cấp, sau đặt stent mạch vành, đột quỵ thiếu máu não không do tim). Ba đích tác động chính: COX-1/TXA₂, thụ thể ADP P2Y12 và thụ thể GP IIb/IIIa.",
            "Aspirin liều thấp: Acetyl hóa KHÔNG HỒI PHỤC enzym COX-1 của tiểu cầu → ngăn tổng hợp thromboxane A₂ (TXA₂) trong suốt đời sống còn lại của tiểu cầu (7–10 ngày), trong khi tế bào nội mô mạch máu có nhân vẫn tái tổng hợp được COX để tạo prostacyclin bảo vệ. Tương tác rất quan trọng trong nha khoa: NSAID (đặc biệt IBUPROFEN nếu uống không đúng thời điểm) có thể cạnh tranh vị trí gắn trên kênh COX-1 làm CẢN TRỞ tác dụng kháng tiểu cầu bảo vệ tim của aspirin, đồng thời làm tăng nguy cơ xuất huyết tiêu hóa!",
            "Nhóm ức chế thụ thể P2Y12 của ADP: (1) Clopidogrel: tiền thuốc ức chế không hồi phục P2Y12, bắt buộc phải được CYP2C19 tại gan hoạt hóa → hiệu quả giảm ở người giảm chức năng CYP2C19 và TRÁNH phối hợp với omeprazole / esomeprazole (vì ức chế CYP2C19); (2) Prasugrel: tiền thuốc không hồi phục, mạnh hơn và ít biến thiên hơn, nhưng CHỐNG CHỈ ĐỊNH tuyệt đối ở người có tiền sử ĐỘT QUỴ hoặc cơn thiếu máu não thoáng qua (TIA), thận trọng ở tuổi ≥ 75 hoặc cân nặng < 60 kg; (3) Ticagrelor: thuốc có hoạt tính trực tiếp (không cần chuyển hóa tiền thuốc), ức chế CÓ HỒI PHỤC P2Y12, khởi phát nhanh; ADR đặc trưng gây KHÓ THỞ và nhịp chậm, tương tác qua CYP3A; (4) Ticlopidine: nay ít dùng do nguy cơ giảm bạch cầu hạt/suy tủy và ban xuất huyết giảm tiểu cầu huyết khối (TTP).",
            "Nhóm ức chế GP IIb/IIIa (abciximab, eptifibatide, tirofiban): dùng đường tĩnh mạch trong can thiệp mạch vành, chặn fibrinogen tạo cầu nối giữa các tiểu cầu — khóa bước chung cuối cùng của kết tập tiểu cầu. Kháng tiểu cầu kép (DAPT = Aspirin + ức chế P2Y12) là phác đồ sống còn sau hội chứng vành cấp/đặt stent mạch vành: TUYỆT ĐỐI KHÔNG tự ý ngừng DAPT sớm trước thủ thuật khi chưa hội chẩn bác sĩ tim mạch vì nguy cơ huyết khối tắc cấp trong stent gây tử vong!"
          ],
          "table": {
            "headers": [
              "Thuốc kháng tiểu cầu",
              "Đích & Kiểu gắn kết",
              "Đặc tính dược động học",
              "Lưu ý lâm sàng & Chống chỉ định đặc trưng"
            ],
            "rows": [
              [
                "Aspirin liều thấp",
                "Acetyl hóa KHÔNG hồi phục COX-1 → giảm TXA₂",
                "Tác dụng kéo dài suốt đời sống tiểu cầu (7–10 ngày)",
                "Loét/xuất huyết tiêu hóa, co thắt phế quản; Ibuprofen dùng sai thời điểm cản trở gắn COX-1"
              ],
              [
                "Clopidogrel",
                "Ức chế KHÔNG hồi phục thụ thể P2Y12",
                "Tiền thuốc, cần enzym CYP2C19 hoạt hóa",
                "Đáp ứng biến thiên; tránh phối hợp Omeprazole / Esomeprazole"
              ],
              [
                "Prasugrel",
                "Ức chế KHÔNG hồi phục thụ thể P2Y12",
                "Tiền thuốc, hoạt hóa nhanh và hiệu lực mạnh",
                "CHỐNG CHỈ ĐỊNH tiền sử đột quỵ hoặc TIA; thận trọng người ≥ 75 tuổi hoặc < 60 kg"
              ],
              [
                "Ticagrelor",
                "Ức chế CÓ HỒI PHỤC thụ thể P2Y12",
                "Thuốc có hoạt tính trực tiếp, khởi phát nhanh",
                "ADR đặc trưng: gây KHÓ THỞ lành tính và nhịp tim chậm; tương tác CYP3A"
              ],
              [
                "Abciximab, Eptifibatide, Tirofiban",
                "Chẹn thụ thể GP IIb/IIIa",
                "Tiêm/truyền tĩnh mạch chuyên khoa can thiệp",
                "Khóa con đường chung cuối cùng ngăn cầu nối fibrinogen giữa các tiểu cầu"
              ]
            ]
          }
        },
        {
          "heading": "4. Thuốc tiêu sợi huyết và Thuốc chống tiêu sợi huyết (Tranexamic acid)",
          "bullets": [
            "Thuốc tiêu sợi huyết (Alteplase [rt-PA — ưu tiên hoạt hóa plasminogen gắn trên fibrin], Tenecteplase [t1/2 dài hơn, tiêm bolus tiện lợi], Reteplase, Urokinase, Streptokinase [tính kháng nguyên cao dễ gây dị ứng]): Thúc đẩy chuyển plasminogen thành enzym hoạt động PLASMIN để chủ động cắt đứt và LÀM TAN lưới fibrin của cục máu đông đã hình thành.",
            "Chỉ định cấp cứu phụ thuộc nghiêm ngặt cửa sổ thời gian: (1) Đột quỵ thiếu máu não cấp (thường trong cửa sổ ≤ 4,5 giờ ở người đủ tiêu chuẩn và BẮT BUỘC đã chụp hình ảnh loại trừ xuất huyết não trước tiêm!); (2) Nhồi máu cơ tim cấp ST chênh lên — STEMI (thường ≤ 12 giờ khi không thể can thiệp mạch vành qua da PCI tiên phát kịp thời gian chuẩn); (3) Thuyên tắc phổi (PE) nguy cơ cao gây sốc/tụt huyết áp mất ổn định huyết động (KHÔNG dùng thường quy cho huyết khối tĩnh mạch sâu DVT đơn thuần!). Nguy cơ đáng sợ nhất là XUẤT HUYẾT NỘI SỌ.",
            "Thuốc chống tiêu sợi huyết — Tranexamic acid (và aminocaproic acid): Là dẫn chất tổng hợp tương tự acid amin LYSINE, gắn cạnh tranh vào vị trí gắn lysine (lysine-binding site) trên phân tử plasminogen/plasmin → ngăn plasmin gắn vào lưới fibrin, làm chậm phân giải cục máu đông (lưu ý: đây là thuốc hỗ trợ CẦM MÁU, hoàn toàn ngược chiều với thuốc chống đông!). Ứng dụng rộng rãi trong chấn thương nặng chảy máu, băng huyết sau sinh, rong kinh và kiểm soát chảy máu phẫu thuật / nhổ răng."
          ]
        }
      ],
      "clinicalPearls": [
        "Trọng tâm lâm sàng Răng Hàm Mặt #1: Bệnh nhân vừa đặt stent mạch vành đang dùng kháng tiểu cầu kép (DAPT: Aspirin + Clopidogrel/Ticagrelor) hoặc bệnh nhân rung nhĩ/van tim cơ học đang dùng Warfarin/DOAC đến nhổ răng: TUYỆT ĐỐI KHÔNG tự ý bảo bệnh nhân ngừng DAPT hay ngừng thuốc chống đông dài ngày mà không hội chẩn tim mạch, vì nguy cơ tắc stent hoặc đột quỵ thuyên tắc não nặng nề hơn rất nhiều so với chảy máu ổ răng! Đa số thủ thuật nhổ răng đơn giản có thể thực hiện an toàn khi kiểm soát INR trong ngưỡng điều trị kết hợp cầm máu tại chỗ (khâu ép, gạc tẩm dung dịch Tranexamic acid súc/ép tại ổ nhổ).",
        "Trọng tâm lâm sàng Răng Hàm Mặt #2: Bệnh nhân đang uống Aspirin liều thấp hàng ngày để dự phòng nhồi máu cơ tim tái phát nếu tự uống Ibuprofen giảm đau răng có thể bị Ibuprofen chiếm chỗ kênh COX-1, làm mất tác dụng bất hoạt không hồi phục tiểu cầu của Aspirin và đồng thời tăng gấp đôi nguy cơ xuất huyết dạ dày.",
        "Hai nhóm bệnh nhân rung nhĩ BẮT BUỘC phải dùng Warfarin mà KHÔNG được dùng DOAC: (1) Người mang van tim cơ học; (2) Người bị hẹp van hai lá hậu thấp mức độ vừa – nặng.",
        "Nhớ quy tắc xử trí HIT týp 2 (giảm tiểu cầu ≥ 50% sau 5–10 ngày dùng heparin): Đây là trạng thái TĂNG ĐÔNG sinh huyết khối chứ không phải thiếu tiểu cầu đơn thuần; phải ngừng mọi heparin và CẤM chuyển sang Enoxaparin (LMWH) do phản ứng chéo kháng thể PF4!",
        "Bệnh nhân đang uống Clopidogrel cần thuốc bảo vệ dạ dày nên tránh chọn Omeprazole hoặc Esomeprazole vì hai thuốc này ức chế CYP2C19, ngăn cản quá trình chuyển tiền thuốc Clopidogrel thành dạng có hoạt tính chống kết tập tiểu cầu."
      ],
      "flashcards": [
        {
          "id": "duocly-09-fc01",
          "front": "Cơ chế tác dụng của Warfarin là gì và vì sao khi chảy máu đe dọa tính mạng không thể chỉ tiêm một mình Vitamin K mà phải phối hợp PCC 4 yếu tố?",
          "back": "Warfarin ức chế VKORC1 làm giảm γ-carboxyl hóa các yếu tố II, VII, IX, X (và Protein C, S).\nVitamin K cần nhiều giờ để gan tổng hợp lại yếu tố đông máu mới nên không đảo ngược tức thì; phải truyền ngay PCC 4 yếu tố (hoặc FFP) để bù trực tiếp yếu tố đông máu cấp cứu.",
          "tag": "Chất giải độc"
        },
        {
          "id": "duocly-09-fc02",
          "front": "Những đối tượng bệnh nhân nào KHÔNG được dùng thuốc chống đông đường uống trực tiếp (DOAC) thường quy?",
          "back": "1) Bệnh nhân mang van tim cơ học.\n2) Hẹp van hai lá do thấp mức độ vừa – nặng (hai nhóm này dùng Warfarin).\n3) Phụ nữ mang thai (thai kỳ ưu tiên dùng LMWH).",
          "tag": "Chống chỉ định"
        },
        {
          "id": "duocly-09-fc03",
          "front": "Kể tên thuốc hóa giải đặc hiệu của Dabigatran và của nhóm ức chế yếu tố Xa (Apixaban, Rivaroxaban) khi xuất huyết đe dọa tính mạng?",
          "back": "Dabigatran (ức chế IIa): Idarucizumab (kháng thể đơn dòng đặc hiệu).\nApixaban / Rivaroxaban (ức chế Xa): Andexanet alfa (chất mồi yếu tố Xa; hoặc PCC nếu không sẵn có).",
          "tag": "Chất giải độc"
        },
        {
          "id": "duocly-09-fc04",
          "front": "So sánh đích ức chế qua Antithrombin và khả năng đảo ngược bằng Protamine giữa UFH, LMWH và Fondaparinux?",
          "back": "UFH (chuỗi dài): ức chế mạnh cả IIa và Xa; theo dõi aPTT/anti-Xa; Protamine đảo ngược gần như hoàn toàn.\nLMWH (enoxaparin): ưu thế Xa > IIa; Protamine chỉ đảo ngược một phần.\nFondaparinux (pentasaccharide): chỉ ức chế Xa, không ức chế IIa.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-09-fc05",
          "front": "Bản chất bệnh sinh, thời điểm xuất hiện và 3 nguyên tắc xử trí bắt buộc của Giảm tiểu cầu do Heparin týp 2 (HIT) là gì?",
          "back": "Kháng thể kháng phức hợp PF4–heparin hoạt hóa tiểu cầu gây TĂNG ĐÔNG/HUYẾT KHỐI; xuất hiện ngày 5–10 với tiểu cầu giảm ≥ 50%.\nXử trí: (1) Ngừng mọi nguồn heparin (kể cả dịch tráng flush); (2) CẤM chuyển sang LMWH; (3) Dùng chống đông không phải heparin (argatroban, bivalirudin, fondaparinux).",
          "tag": "Độc tính & ADR"
        },
        {
          "id": "duocly-09-fc06",
          "front": "Vì sao Aspirin liều thấp ức chế kết tập tiểu cầu kéo dài 7–10 ngày và tương tác bất lợi nào xảy ra khi uống kèm Ibuprofen?",
          "back": "Aspirin acetyl hóa KHÔNG HỒI PHỤC COX-1 làm giảm TXA₂ suốt đời sống tiểu cầu (tiểu cầu không có nhân để tổng hợp lại COX). Ibuprofen dùng sai thời điểm có thể cản trở Aspirin tiếp cận vị trí gắn trên COX-1, làm giảm hiệu quả bảo vệ tim mạch.",
          "tag": "Tương tác thuốc"
        },
        {
          "id": "duocly-09-fc07",
          "front": "Phân biệt đặc điểm dược lý, tương tác và chống chỉ định giữa 3 thuốc ức chế P2Y12: Clopidogrel, Prasugrel và Ticagrelor?",
          "back": "Clopidogrel: tiền thuốc không hồi phục cần CYP2C19 hoạt hóa (tránh omeprazole/esomeprazole).\nPrasugrel: tiền thuốc không hồi phục mạnh, CHỐNG CHỈ ĐỊNH tiền sử đột quỵ/TIA.\nTicagrelor: thuốc có hoạt tính trực tiếp, ức chế CÓ HỒI PHỤC, ADR đặc trưng gây khó thở và nhịp chậm.",
          "tag": "Lâm sàng & RHM"
        },
        {
          "id": "duocly-09-fc08",
          "front": "Sự khác biệt cốt lõi về cơ chế đối với cục máu đông đã hình thành giữa Thuốc chống đông và Thuốc tiêu sợi huyết (Alteplase, Tenecteplase) là gì?",
          "back": "Thuốc chống đông chỉ ngăn tạo thêm thrombin/fibrin để hạn chế cục máu đông lớn thêm, không làm tan huyết khối cũ. Thuốc tiêu sợi huyết chuyển plasminogen thành plasmin chủ động phân giải fibrin làm tan cục máu đông cấp cứu.",
          "tag": "Cơ chế thuốc"
        },
        {
          "id": "duocly-09-fc09",
          "front": "Cơ chế tác dụng của Tranexamic acid trong kiểm soát chảy máu phẫu thuật, chấn thương và nhổ răng là gì?",
          "back": "Tranexamic acid là chất tương tự lysine, gắn cạnh tranh vào vị trí lysine-binding trên plasminogen/plasmin, ngăn chúng bám vào fibrin nên làm chậm quá trình phân giải cục máu đông (chống tiêu sợi huyết).",
          "tag": "Lâm sàng & RHM"
        }
      ],
      "questions": [
        {
          "id": "duocly-09-q01",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Warfarin phát huy tác dụng chống đông máu thông qua cơ chế phân tử nào tại tế bào gan?",
          "options": [
            "Gắn trực tiếp vào trung tâm hoạt động của thrombin tự do và thrombin đang bám trên lưới fibrin",
            "Ức chế VKORC1 làm giảm γ-carboxyl hóa các yếu tố đông máu II, VII, IX, X (cùng protein C, S)",
            "Tạo cầu nối kích hoạt antithrombin III làm bất hoạt tức thì yếu tố Xa ngay trong huyết tương",
            "Hoạt hóa plasminogen thành plasmin để cắt đứt các sợi fibrin của cục máu đông đã hình thành"
          ],
          "answerIndex": 1,
          "explanation": "Warfarin ức chế enzym vitamin K epoxide reductase (VKORC1), ngăn tái tạo vitamin K dạng khử nên làm giảm phản ứng γ-carboxyl hóa cần thiết cho hoạt tính sinh học của các yếu tố II, VII, IX, X và protein C, S (vì vậy khởi phát tác dụng chậm)."
        },
        {
          "id": "duocly-09-q02",
          "type": "concept",
          "difficulty": "easy",
          "stem": "Trong các thuốc chống đông đường uống trực tiếp (DOAC) sau đây, hoạt chất nào tác động theo cơ chế ức chế trực tiếp thrombin (yếu tố IIa) thay vì ức chế yếu tố Xa?",
          "options": [
            "Rivaroxaban đường uống",
            "Dabigatran đường uống",
            "Edoxaban đường uống",
            "Apixaban đường uống"
          ],
          "answerIndex": 1,
          "explanation": "Dabigatran ức chế trực tiếp thrombin (IIa) tự do và gắn fibrin (có chất giải độc đặc hiệu là idarucizumab); trong khi apixaban, rivaroxaban và edoxaban (nhóm đuôi '-xaban') đều ức chế trực tiếp yếu tố Xa."
        },
        {
          "id": "duocly-09-q03",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Đặc điểm cấu trúc – cơ chế nào giải thích sự khác biệt giữa fondaparinux với heparin không phân đoạn (UFH)?",
          "options": [
            "Fondaparinux ức chế tổng hợp prothrombin tại gan nên phải theo dõi bằng chỉ số INR hằng tuần",
            "Fondaparinux có chuỗi polysaccharide cực dài chuyên tạo phức với PF4 gây tỷ lệ HIT cao gấp mười lần UFH",
            "Fondaparinux hoạt hóa trực tiếp thụ thể P2Y12 trên màng tiểu cầu và bị trung hòa 100% bởi protamine",
            "Fondaparinux là pentasaccharide tổng hợp gắn antithrombin để ức chế chọn lọc yếu tố Xa mà không ức chế trực tiếp thrombin (IIa)"
          ],
          "answerIndex": 3,
          "explanation": "UFH có chuỗi dài tạo cầu nối antithrombin–thrombin nên ức chế rõ cả Xa và IIa; còn fondaparinux là pentasaccharide tổng hợp quá ngắn để bắc cầu với thrombin nên chỉ làm tăng hoạt tính antithrombin ức chế chọn lọc yếu tố Xa."
        },
        {
          "id": "duocly-09-q04",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Khi so sánh các thuốc kháng kết tập tiểu cầu nhóm ức chế thụ thể ADP P2Y12, đặc điểm nào sau đây thuộc về ticagrelor?",
          "options": [
            "Là thuốc có hoạt tính trực tiếp, ức chế P2Y12 có hồi phục, khởi phát nhanh và có thể gây khó thở, nhịp chậm",
            "Chỉ dùng đường truyền tĩnh mạch liên tục để khóa cầu nối fibrinogen trên thụ thể GP IIb/IIIa",
            "Là tiền thuốc bắt buộc phải qua CYP2C19 hoạt hóa nên mất tác dụng khi uống kèm omeprazole",
            "Thường xuyên gây suy tủy giảm bạch cầu hạt và ban xuất huyết giảm tiểu cầu huyết khối (TTP)"
          ],
          "answerIndex": 0,
          "explanation": "Khác với clopidogrel và prasugrel là tiền thuốc ức chế không hồi phục P2Y12, ticagrelor là hoạt chất trực tiếp không cần hoạt hóa tiền thuốc, gắn ức chế P2Y12 có hồi phục, khởi phát nhanh và có ADR đặc trưng là gây khó thở và nhịp chậm."
        },
        {
          "id": "duocly-09-q05",
          "type": "concept",
          "difficulty": "medium",
          "stem": "Tranexamic acid giúp cầm máu trong chấn thương, băng huyết sau sinh và phẫu thuật miệng/nhổ răng thông qua cơ chế dược lý nào?",
          "options": [
            "Kích thích tế bào nội mô giải phóng yếu tố von Willebrand và thromboxane A₂ gây co thắt tiểu động mạch",
            "Cung cấp trực tiếp phức hợp bốn yếu tố đông máu phụ thuộc vitamin K đã được γ-carboxyl hóa sẵn",
            "Là chất tương tự lysine gắn vào vị trí lysine-binding của plasminogen/plasmin làm chậm phân giải fibrin",
            "Trung hòa điện tích âm của phân tử heparin lưu hành trong máu tương tự như cơ chế của protamine"
          ],
          "answerIndex": 2,
          "explanation": "Tranexamic acid là thuốc chống tiêu sợi huyết có cấu trúc tương tự lysine, cạnh tranh gắn vào vị trí gắn lysine trên plasminogen/plasmin khiến chúng không bám được vào fibrin, từ đó bảo vệ cục máu đông khỏi bị phân giải sớm."
        },
        {
          "id": "duocly-09-q06",
          "type": "concept",
          "difficulty": "hard",
          "stem": "Vì sao thuốc chống kết tập tiểu cầu prasugrel bị CHỐNG CHỈ ĐỊNH sử dụng ở bệnh nhân có tiền sử đột quỵ hoặc cơn thiếu máu não thoáng qua (TIA)?",
          "options": [
            "Vì prasugrel bị enzym monoamine oxidase tại hàng rào máu não biến đổi thành chất gây động kinh",
            "Vì prasugrel gây co thắt chọn lọc động mạch não giữa thông qua kích thích thụ thể α1",
            "Vì prasugrel có hiệu lực ức chế tiểu cầu rất mạnh làm tăng nguy cơ xuất huyết nội sọ gây hại ròng ở nhóm này",
            "Vì prasugrel không có bất kỳ hoạt tính kháng tiểu cầu nào đối với tuần hoàn động mạch cảnh"
          ],
          "answerIndex": 2,
          "explanation": "Theo bài giảng, prasugrel là tiền thuốc ức chế không hồi phục P2Y12 có hiệu lực rất mạnh nhưng làm tăng nguy cơ chảy máu nặng/xuất huyết nội sọ ở người từng bị đột quỵ hoặc TIA (chống chỉ định tuyệt đối ở tiền sử đột quỵ/TIA, và thận trọng ở tuổi ≥ 75 hoặc cân nặng < 60 kg)."
        },
        {
          "id": "duocly-09-q07",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nữ 56 tuổi mang van hai lá cơ học nhân tạo kèm rung nhĩ đến tư vấn vì nghe nói các thuốc chống đông đường uống mới (DOAC như rivaroxaban, apixaban, dabigatran) không cần xét nghiệm máu INR định kỳ nên muốn xin đổi từ warfarin sang DOAC. Giải thích và quyết định nào của bác sĩ là ĐÚNG?",
          "options": [
            "Đồng ý đổi ngay sang dabigatran liều gấp đôi để bảo vệ van tim cơ học tốt hơn warfarin",
            "Đồng ý đổi sang apixaban nhưng yêu cầu bệnh nhân phải kiêng tuyệt đối mọi loại rau lá xanh",
            "Ngừng warfarin và chuyển sang uống aspirin đơn trị liệu liều thấp vì van cơ học chỉ tạo huyết khối trắng",
            "Không đổi sang DOAC vì DOAC không được dùng ở người có van tim cơ học; bệnh nhân cần tiếp tục warfarin và theo dõi INR"
          ],
          "answerIndex": 3,
          "explanation": "Van tim cơ học và hẹp van hai lá hậu thấp mức độ vừa – nặng là hai chỉ định bắt buộc của Warfarin (theo dõi INR) mà DOAC KHÔNG được sử dụng (do tăng nguy cơ huyết khối van/đột quỵ và chảy máu trong các thử nghiệm lâm sàng)."
        },
        {
          "id": "duocly-09-q08",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nam 74 tuổi đang dùng warfarin dự phòng đột quỵ do rung nhĩ, nhập cấp cứu vì xuất huyết tiêu hóa ồ ạt tụt huyết áp (hoặc xuất huyết nội sọ đe dọa tính mạng) với chỉ số INR = 8,2. Phác đồ đảo ngược tác dụng chống đông nào sau đây là chuẩn xác nhất?",
          "options": [
            "Truyền tĩnh mạch idarucizumab phối hợp uống tranexamic acid mà vẫn tiếp tục duy trì liều warfarin hằng ngày",
            "Chỉ cho uống một viên vitamin K1 liều thấp và chờ 48 giờ để tế bào gan tự tổng hợp lại yếu tố đông máu",
            "Tiêm tĩnh mạch nhanh protamine sulfate liều cao để trung hòa trực tiếp toàn bộ warfarin lưu hành trong máu",
            "Ngừng warfarin, tiêm tĩnh mạch vitamin K phối hợp truyền ngay PCC 4 yếu tố (hoặc FFP nếu không có PCC)"
          ],
          "answerIndex": 3,
          "explanation": "Khi chảy máu nặng đe dọa tính mạng do warfarin, vitamin K đơn độc không đảo ngược tác dụng tức thì; phải ngừng warfarin, cho vitamin K đường tĩnh mạch (để duy trì tổng hợp yếu tố mới bền vững) PHỐI HỢP ngay với PCC 4 yếu tố (hoặc FFP nếu không có PCC) để bù yếu tố II, VII, IX, X tức thì."
        },
        {
          "id": "duocly-09-q09",
          "type": "clinical",
          "difficulty": "hard",
          "stem": "Bệnh nhân nam 63 tuổi đang truyền heparin không phân đoạn (UFH) ngày thứ 7 sau phẫu thuật lớn thì số lượng tiểu cầu sụt giảm từ 240 G/L xuống 85 G/L (giảm > 60%) kèm sưng đau tím cẳng chân phải do huyết khối tĩnh mạch sâu mới xuất hiện, nghi ngờ HIT týp 2. Quyết định xử trí nào sau đây là ĐÚNG?",
          "options": [
            "Ngừng UFH và cấm dùng mọi thuốc chống đông khác vì tiểu cầu giảm thấp chỉ gây xuất huyết chứ không bao giờ gây huyết khối",
            "Ngừng mọi nguồn heparin (kể cả dịch flush), cấm đổi sang LMWH và dùng chống đông không phải heparin (như argatroban, fondaparinux)",
            "Tiếp tục duy trì truyền UFH liều cao kết hợp truyền khối tiểu cầu khẩn cấp mỗi ngày để nâng tiểu cầu lên trên 150 G/L",
            "Ngừng truyền UFH tĩnh mạch và chuyển ngay sang tiêm dưới da enoxaparin (LMWH) để điều trị huyết khối tĩnh mạch sâu an toàn"
          ],
          "answerIndex": 1,
          "explanation": "HIT týp 2 (xuất hiện ngày 5–10, tiểu cầu giảm ≥ 50% do kháng thể kháng PF4–heparin) là trạng thái TĂNG ĐÔNG mạnh dễ gây huyết khối đe dọa chi/tính mạng. Phải ngừng sạch mọi nguồn heparin, cấm đổi sang LMWH do phản ứng chéo kháng thể, và bắt buộc dùng chống đông thay thế không phải heparin (argatroban, bivalirudin hoặc fondaparinux)."
        },
        {
          "id": "duocly-09-q10",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 59 tuổi vừa đặt stent phủ thuốc động mạch vành cách đây 2 tháng, đang dùng kháng tiểu cầu kép (aspirin + clopidogrel). Bệnh nhân đến khám Răng Hàm Mặt vì đau răng cần nhổ một răng hàm nhỏ lung lay và có tiền sử viêm dạ dày nên định mua thêm thuốc bảo vệ dạ dày cùng thuốc giảm đau. Hai tư vấn an toàn nào đúng nguyên tắc dược lý?",
          "options": [
            "Không tự ý ngừng DAPT sau đặt stent (ưu tiên cầm máu tại chỗ); tránh kê omeprazole với clopidogrel và tránh ibuprofen cản trở aspirin",
            "Đổi clopidogrel sang uống tranexamic acid toàn thân liều cao trong 7 ngày trước nhổ răng để phòng ngừa chảy máu ổ răng",
            "Giữ nguyên clopidogrel nhưng bắt buộc kê kèm esomeprazole liều cao để kích thích hoạt hóa tiền thuốc clopidogrel qua CYP2C19",
            "Bảo bệnh nhân tự ngừng hẳn cả aspirin lẫn clopidogrel 10 ngày trước nhổ răng và kê đơn ibuprofen uống kèm omeprazole"
          ],
          "answerIndex": 0,
          "explanation": "Sau đặt stent mạch vành 2 tháng, tự ý ngừng DAPT gây nguy cơ huyết khối tắc stent tử vong. Đồng thời clopidogrel cần CYP2C19 hoạt hóa nên tránh phối hợp omeprazole/esomeprazole; và ibuprofen có thể cạnh tranh vị trí gắn COX-1 làm cản trở tác dụng kháng tiểu cầu của aspirin liều thấp kèm tăng chảy máu tiêu hóa."
        },
        {
          "id": "duocly-09-q11",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nữ 68 tuổi đang uống dabigatran dự phòng đột quỵ do rung nhĩ không bệnh van tim, bị tai nạn giao thông chấn thương hàm mặt và sọ não xuất huyết nội sọ tiến triển đe dọa tính mạng cần phẫu thuật cấp cứu ngay. Thuốc giải độc đặc hiệu nào được chỉ định để hóa giải nhanh tác dụng của dabigatran?",
          "options": [
            "Idarucizumab tiêm/truyền tĩnh mạch",
            "Vitamin K1 tiêm tĩnh mạch chậm",
            "Atropine sulfate tiêm tĩnh mạch",
            "Andexanet alfa truyền tĩnh mạch"
          ],
          "answerIndex": 0,
          "explanation": "Idarucizumab là mảnh kháng thể đơn dòng gắn đặc hiệu với dabigatran dùng để đảo ngược nhanh tác dụng chống đông trong chảy máu đe dọa tính mạng hoặc phẫu thuật cấp cứu (còn andexanet alfa dùng cho apixaban/rivaroxaban)."
        },
        {
          "id": "duocly-09-q12",
          "type": "clinical",
          "difficulty": "medium",
          "stem": "Bệnh nhân nam 61 tuổi đột ngột liệt nửa người phải và thất ngôn khởi phát cách đây 2 giờ, nhập trung tâm đột quỵ. Trước khi quyết định tiêm thuốc tiêu sợi huyết đường tĩnh mạch (alteplase hoặc tenecteplase), điều kiện tiên quyết bắt buộc phải thực hiện để tránh thảm họa tử vong là gì?",
          "options": [
            "Truyền dự phòng trước một liều tranexamic acid tĩnh mạch để bảo vệ hàng rào máu não khỏi enzym plasmin",
            "Theo dõi lâm sàng đủ 24 giờ xem triệu chứng liệt nửa người có tự hồi phục không rồi mới tiêm alteplase",
            "Chụp hình ảnh sọ não (CT/MRI) loại trừ xuất huyết não và kiểm tra chặt chống chỉ định trong cửa sổ ≤ 4,5 giờ",
            "Đợi xét nghiệm chỉ số đông máu INR tăng đạt ngưỡng 2,5–3,5 rồi mới bắt đầu pha truyền thuốc tiêu sợi huyết"
          ],
          "answerIndex": 2,
          "explanation": "Thuốc tiêu sợi huyết (alteplase, tenecteplase) chỉ hiệu quả và an toàn trong cửa sổ thời gian hẹp (thường ≤ 4,5 giờ với đột quỵ thiếu máu não cấp) và bắt buộc phải chụp hình ảnh sọ não loại trừ xuất huyết não cùng sàng lọc chống chỉ định trước điều trị vì nguy cơ nghiêm trọng nhất là xuất huyết nội sọ."
        }
      ]
    }
  ]
});
