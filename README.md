# Kho từ điển Anh - Việt
Hai bộ đứng riêng, cùng một repo:

| Bộ | Có gì | Tệp soạn tay | Xuất ra |
|---|---|---|---|
| **Tiếng Anh** | 6.025 từ cấp A1 đến C2, 20 chủ đề đời sống | `build/*.vi.txt` | `kho/k/`, `kho/tra`, hai tệp phụ |
| **Tiếng Anh chuyên ngành CNTT** | 917 từ, 20 chủ đề, 5 nhóm | `build/it/*.vi.txt` | `kho/it/` |

Từ nào cũng có nghĩa tiếng Việt, phiên âm Anh và Mỹ, câu ví dụ. **Câu ví dụ chỉ xuất tiếng Anh**, không kèm bản dịch (chốt 30/12/2026).

Đây là **bản chính** của kho: sửa từ thì sửa ở repo này. App kế hoạch cá nhân chỉ tải về đọc.

| Thư mục | Là gì |
|---|---|
| `build/` | tệp soạn tay (`*.vi.txt`, `*.json`) và các chương trình dựng |
| `kho/` | kho đã dựng để app tải. Máy tạo ra, đừng sửa tay |
| `giay-phep/`, `LICENSE.md` | giấy phép và nguồn |
| `data/`, `nguon/` | chỉ có trên máy, tự tạo khi chạy `dung.sh` |

## Sửa một từ
1. Mở đúng tệp trong `build/` (bảng dưới), sửa dòng của từ đó.
2. Chạy `bash dung.sh` (cần Node 22 trở lên, git, curl, npm). Lệnh này tải nguồn nếu chưa có, dựng, kiểm và xuất ra `kho/`. Có dòng LỖI thì sửa rồi chạy lại.
3. Thêm một dòng "Lịch sử" ở cuối file này nếu là thay đổi đáng kể.
4. Commit cả `build/` lẫn `kho/`, đẩy lên. App chỉ tải lại gói đã đổi, không phải cài lại.

| Muốn sửa | Tệp trong `build/` |
|---|---|
| Nghĩa, câu chính | `core.vi.txt` (A), `core-b1.vi.txt` (B1), `core-b.vi.txt` (B2), `extra.vi.txt` (từ thêm) |
| Câu cho từng nghĩa | `cau-a1.vi.txt`, `cau-a2.vi.txt`, `cau-b1.vi.txt` |
| Cụm từ và câu của cụm | `collocations*.vi.txt`, `cau-cum.vi.txt` |
| Phrasal verb | `phrasal.vi.txt`, `phrasal-them.vi.txt` |
| Từ dễ nhầm | `confusables.vi.txt` |
| Họ từ | `families.json`, `ho-tu.vi.txt` |
| Phiên âm | `ipa-tay.json` (thắng mọi nguồn), `homographs.json` |
| Ngữ pháp, dạng bất quy tắc | `grammar.vi.txt`, `bien-doi.vi.txt` |
| Từ chức năng | `chuc-nang.vi.txt` |
| Chủ đề của một từ | `chu-de.vi.txt` (thắng cách máy đoán) |
| Từ chuyên ngành CNTT | `it/<số>-<chủ đề>.vi.txt`, phiên âm: `it/ipa-tay.json`, câu cho cụm: `it/cau-cum.txt` |

## App lấy kho ở đâu
- Mục lục: `https://cdn.jsdelivr.net/gh/ngq3076/dictionary@main/kho/moi-nhat.json`. App đọc tệp này trước, rồi tải các gói ghi trong đó.
- Tên gói có mã nội dung, nên gói không đổi thì giữ nguyên tên và không phải tải lại.
- Tệp `moi-nhat.json` có thể bị mạng phân phối giữ bản cũ một thời gian sau khi đẩy lên.

Đổi định dạng (thêm, bỏ, đổi nghĩa một trường) là việc phải xin duyệt, vì app đang đọc nó.

## Repo này công khai
- `data/` và `nguon/` không được đưa lên: có 2.206 từ (dấu `d`) và một số cụm lấy nghĩa từ một từ điển chưa rõ giấy phép (`build/SOURCES.md`). `.gitignore` đã chặn.
- `build/kiem-nguon-goc.mjs` so mọi nghĩa, câu, cụm trong `kho/` với tệp soạn tay; có chữ lạ thì báo lỗi.
- Không ghi tên người, trường, lịch học, khóa hay mật khẩu vào đây.

## Bộ chuyên ngành CNTT
Mỗi tệp trong `build/it/` là một chủ đề. Dòng đầu: `# Tên chủ đề | nhóm` (nhóm ghi ở `nhom.json`). Dòng `@1`, `@2`, `@3` đặt mức cho các từ bên dưới: 1 cơ bản, 2 thường gặp trong nghề, 3 chuyên sâu.

Một dòng một từ, các ô cách nhau bằng dấu `|`:

`deploy|v=triển khai, đưa lên máy chủ|We deploy the site every Monday.|k:deploy an app = triển khai ứng dụng|f:deployment n việc triển khai|d:develop = phát triển|g:deploy sth to sth`

| Ô | Là gì | Bắt buộc |
|---|---|---|
| `n= v= a= r= p=` | nghĩa theo từ loại, nhiều nghĩa cách bằng `;` | có |
| câu tiếng Anh | mỗi từ loại một câu, hoặc mỗi nghĩa một câu, đúng thứ tự | có |
| `k:` | cụm từ hay đi kèm | có |
| `f:` | họ từ: `từ loại nghĩa`, cách bằng dấu phẩy | khi có |
| `d:` | từ dễ nhầm và cách phân biệt | khi có |
| `g:` | ngữ pháp: đếm được không, đi với giới từ nào, viết tắt | khi có |

| Nhóm | Chủ đề (số từ) |
|---|---|
| Nền tảng | Máy tính và phần cứng (51), Hệ điều hành (43), Lập trình căn bản (77), Hướng đối tượng và thiết kế mã (43), Cấu trúc dữ liệu và giải thuật (56), Toán cho CNTT (35) |
| Phát triển phần mềm | Giao diện web (52), Máy chủ và API (45), Ứng dụng di động và trải nghiệm người dùng (41), Quy trình làm phần mềm và Git (52), Kiểm thử và gỡ lỗi (40), Đồ họa, game và đa phương tiện (25) |
| Dữ liệu và AI | Cơ sở dữ liệu (43), Phân tích dữ liệu (37), Trí tuệ nhân tạo và học máy (45) |
| Hạ tầng và an toàn | Mạng máy tính (43), Đám mây và vận hành (56), An toàn thông tin (50) |
| Đọc tài liệu và đi làm | Đọc tài liệu kỹ thuật (42), Đi làm trong ngành CNTT (41) |

Thêm từ mới: ghi dòng, chạy `bash dung.sh`. Báo thiếu phiên âm thì chạy `bash build/fetch-doi-chieu.sh nguon2` rồi `python3 build/doi-chieu.py --src nguon2 --it`; từ nào không nguồn nào có thì soạn ở `it/ipa-tay.json`.

Cách chọn từ: chia theo các mảng kiến thức của khung chương trình CS2023 (ACM, IEEE, AAAI), rồi dò chỗ thiếu bằng bảng thuật ngữ của CNCF, MDN, Google ML, Wikipedia và danh sách từ học thuật CSAVL. Chỉ dùng các nguồn đó để biết nên có từ nào; nghĩa, câu, cụm đều tự soạn, **chưa có người thứ hai soát**. Bảng của CNCF và MDN có nhiều mục là tên sản phẩm hay chuẩn riêng, không đưa vào.

Trong `kho/it/`: `x` là danh sách `[câu]` hoặc `[câu, nghĩa]` (`"v0"` là nghĩa đầu của động từ), `k` là `[cụm, nghĩa]` hoặc `[cụm, nghĩa, câu]`, `c` từ dễ nhầm, `ct` lời giải thích thêm, `g` ngữ pháp, `lv` mức 1 đến 3. `moi-nhat.json` có mục `it` ghi nhóm, chủ đề và tên gói.

## Định dạng
**Bản dựng đủ** (`data/`, chỉ có trên máy, không đưa lên repo) là các tệp JSON: 8.230 từ, 20 chủ đề, 3 nhóm cấp (A, B, C). Trường `d` đánh dấu từ còn lấy nghĩa từ từ điển cũ.

Mỗi nghĩa có câu riêng (cấp A, B1): `i` là nghĩa của câu chính trong `x`, `y` là câu của các nghĩa còn lại. `"v1"` là nghĩa thứ hai của động từ, đếm từ 0. Từ chỉ có một nghĩa thì không có `i`, `y`.

Hai tệp phụ:

| Tệp | Là gì |
|---|---|
| `chuc-nang.json` | 155 từ chức năng (because, should, something, số đếm): chỉ để tra, không đưa vào từ mỗi ngày |
| `bien-doi.json` | dạng bất quy tắc trỏ về từ gốc (went, children, better) |

Tra từ dùng `build/tim-goc.mjs`: tìm nguyên dạng, rồi `bien-doi.json`, rồi bỏ đuôi (-s, -ed, -ing, -er, -est, -ly). Tra từ trong dữ liệu phải dùng `Map` hoặc `Object.hasOwn`: từ `constructor` trùng tên có sẵn của JavaScript.

App truyền thêm từ loại (tham số `loai`) để luật đuôi không đoán bừa: so sánh hơn, nhất chỉ về tính từ, trạng từ (miller không về mill); gốc một âm tiết phải gấp phụ âm (hoping về hope, không về hop); -es chỉ sau s, x, z, ch, sh, o (notes không về not); không đoán về từ chức năng (using không về us). Đối chiếu 30/12/2026 bằng `build/doi-chieu-dang.mjs` với MorphyNet và SCOWL: luật ra 99,8% dạng đều MorphyNet ghi (10.788 trên 10.811, phần thiếu là từ hiếm như hyphened); bảng ra 8.729 trên 8.737 cặp cả hai nguồn cùng ghi (thiếu blest, shod, landslid là dạng cổ hoặc hiếm). Trên 39.208 từ hay gặp không có trong kho, luật gợi ý 7.962 lần; 398 lần không nguồn nào ghi, đọc lướt thấy khoảng 20 cái sai và đều là tên riêng hay từ hiếm (homer, easter).

**Phần liên kết** ở `data/links/`; trong `kho/` đã gộp sẵn vào từng từ, cùng tên khóa:

| Khóa | Là gì | Số lượng |
|---|---|---|
| `c` | từ dễ nhầm: mẹo, rồi từng từ kèm nghĩa | 1.999 từ |
| `v`, `s`, `u` | động từ bất quy tắc, số nhiều bất quy tắc, danh từ không đếm được | 120, 30, 82 từ |
| `g`, `e` | mẫu câu và giới từ đi kèm; lỗi người Việt hay mắc | 164, 69 mục |
| `o` | từ trái nghĩa | 663 từ |
| `p`, `pn` | phrasal verb; `pn` cụm đầu là hay gặp | 808 động từ |
| `k`, `kn` | collocation; `kn` cụm đầu là soạn tay, xếp hay dùng trước | 4.193 từ |
| `kx` | câu ví dụ của 5 cụm đầu | 3.670 trên 10.428 lượt cụm |

## Tiêu chí bắt buộc của kho từ
Đặt ngày 29/12/2026: từ nào cũng phải đủ. `build/check-data.mjs` in số đo từng cấp và báo lỗi nếu cấp đã xong (hằng `DONE`) còn thiếu.

| Tiêu chí | Cách tính là đủ |
|---|---|
| Nghĩa đang dùng, soạn tay | không có dấu `d` |
| Câu ví dụ trọn vẹn có dịch | mọi từ; từ 30/12 là mỗi nghĩa một câu |
| Phiên âm, chủ đề cụ thể | mọi từ |
| Họ từ, collocation, phrasal verb (động từ) | có dữ liệu, hoặc từ nằm trong `build/da-xet.json` (đã xét, không ghi) |
| Từ dễ nhầm, lưu ý, lỗi hay mắc | rà theo nhóm; từ nào có thì ghi, chưa đánh dấu từng từ |

Đã xong: A1, A2, B1 (4.215 từ). B2 và C dừng soạn theo quyết định 30/12: 5 từ mỗi ngày thì A và B1 đủ hơn hai năm.

`da-xet.json` lập bằng cách xem lướt danh sách từ còn trống, chưa tra từng từ trong từ điển collocation.

## Chất lượng kho từ
- Đã soạn tay 6.025 từ, từ nào cũng có câu ví dụ trọn vẹn kèm dịch: toàn bộ cấp A và B1, 1.074 từ B2, 736 từ C.
- Còn 2.206 từ (dấu `d`) dùng nghĩa từ điển cũ: ví dụ thường là mảnh câu, văn phong cổ. Nếu soạn tiếp thì làm B2 trước, theo mẫu `build/core-b1.vi.txt`.
- 2.014 câu theo nghĩa (`cau-a1`, `cau-a2`, `cau-b1`) do AI soạn, máy kiểm đủ nghĩa và mẫu câu, chưa có người thứ hai soát.
- Câu của cụm (`kx`) máy ghép từ các câu đã soạn; các câu khớp không nguyên văn và thành ngữ đã đọc lại, 47 câu sai nghĩa bị loại (`cau-cum-sai.txt`). Cấp A, B1 còn 4.838 cụm chưa có câu.
- Từ nào cũng có ví dụ. Bản dịch câu vẫn giữ trong tệp soạn tay để soát nghĩa, không xuất ra `kho/`.
- Nghĩa còn cũ, lệch hoặc khó đọc (lấy mẫu ngẫu nhiên): cấp B khoảng 3 đến 5 trên 100 từ, cấp C khoảng 1 trên 20.
- Họ từ: đã chặn hơn 180 cặp trông giống nhưng khác nghĩa (let/letter, take/mistake) ở `families.json`; 57% số từ có. Cấp A, B1 chỉ giữ thành viên có nghĩa soạn tay (`ho-tu.vi.txt`), đã bỏ cặp sai như mug/mugger, mistake/taker. Lưu ý riêng: 366 từ, phần lớn là cặp dễ nhầm.
- Từ đọc khác nhau theo từ loại (desert, record, close...): 48 từ có phiên âm soạn tay trong `build/homographs.json`; trường `ip` giữ cách đọc từng từ loại.
- Phiên âm: 100% số từ, giọng Anh là chính (`ipa`), giọng Mỹ kèm theo (`us`) khi khác. `build/doi-chieu.py` so bản cũ với Britfone và ipa-dict (Anh, Mỹ) rồi bỏ phiếu: 6.767 từ khớp, 817 từ đã sửa (vd. `model`, `silence`, `lab` trước đây sai hẳn), 327 từ chỉ có một nguồn. Danh sách: `build/doi-chieu.tsv` (tạo ra khi chạy, không đưa lên repo). Lần so đó bỏ qua độ dài nguyên âm nên để lọt khoảng 185 từ (see /si/, blue /blʊ/, un- /ən/); đã sửa 30/12, `check-data.mjs` nay chặn. Soạn tay: `build/ipa-tay.json`.
- Từng nghĩa (8.448 nghĩa) đã đối chiếu ngày 30/12/2026 bằng `build/doi-chieu-nghia.py`: khoảng 6,8 nghìn nghĩa khớp ít nhất một trong Wiktionary, WordNet, từ điển Anh - Việt; phần còn lại và phần chỉ khớp từ điển cũ (khoảng 3,8 nghìn nghĩa) AI đọc lại từng nghĩa, sửa 7. Chưa có người soát.
- Nghĩa tự soạn đã so với từ điển Anh - Việt: 91% trùng từ khóa; 635 nghĩa không trùng đã đọc lại, đều là cách nói hiện nay, không phải nghĩa sai. Cấp độ khớp chiều giảm dần của tần suất (`wordfreq`).
- Liên kết: 856 nhóm dễ nhầm, 1.442 phrasal verb và 8.160 collocation soạn tay, chưa có người bản ngữ soát. Phần lấy từ từ điển (640 phrasal verb, 2.289 cụm) đã bỏ cụm không ai dùng, nhưng khoảng 1 trên 10 cụm nghĩa còn cũ hoặc gượng. 198 phrasal verb (cấp B2, C) chỉ có nghĩa tiếng Anh; ở cấp A, B1 loại hay gặp đã dịch, loại hiếm đã bỏ.
- Không có danh sách nào là "đủ hết": từ chưa có collocation nghĩa là chưa có dữ liệu, không phải là không có.
- Nghĩa tiếng Việt lấy một phần từ từ điển chưa rõ giấy phép: chỉ nằm ở `data/` trên máy, không có trong `kho/`. Chi tiết ở `build/SOURCES.md`.

## Kiểm thử
`bash dung.sh` chạy đủ các bước. Chạy lẻ:
- Kiểm cấu trúc và tiêu chí: `node build/check-data.mjs`.
- Đối chiếu phần tra dạng biến đổi: `node build/doi-chieu-dang.mjs --src nguon` (chỉ in).
- Đối chiếu phiên âm lại từ đầu: `bash build/fetch-doi-chieu.sh nguon2`, `node build/build.mjs --src nguon --tho`, `python3 build/doi-chieu.py --src nguon2`, rồi `bash dung.sh`.

## Lịch sử
- 27/12/2026: tạo. Dựng kho 8.140 từ, viết đặc tả, vẽ 5 màn trên bảng khung sườn (chờ duyệt).
- 27/12/2026: bổ sung ví dụ cho mọi từ, thêm lưu ý, nới lịch thông báo thành 30 ngày, thêm mục đề xuất và 3 màn minh hoạ.
- 29/12/2026: thêm từ dễ nhầm, phrasal verb, collocation (`data/links/`); vẽ lại màn chi tiết từ; sửa phiên âm các từ có hai cách đọc.
- 29/12/2026: duyệt kho theo góc nhìn dạy học: soạn lại từ cấp B hay gặp, thêm 90 từ thiếu, thêm mục Cách dùng, bỏ nghĩa cổ, ví dụ lỗi thời và họ từ sai.
- 29/12/2026: soạn đủ cấp B1 (914 từ), thêm collocation cho cấp A và B1, 73 nhóm dễ nhầm, phrasal verb, phiên âm còn thiếu; chia chủ đề "Từ thông dụng" thành 6 nhóm; đặt tiêu chí bắt buộc trong `check-data.mjs`.
- 30/12/2026: so phiên âm với ba nguồn và sửa 817 từ, thêm giọng Mỹ; thêm 391 nhóm từ gần giống (evolution/revolution...); viết bộ xuất kho để đặt trên mạng.
- 30/12/2026: mỗi nghĩa một câu cho cấp A, B1; chủ đề Lập trình web; từ chức năng; bảng dạng biến đổi; 5 cụm hay dùng đứng đầu; dịch phrasal verb; soát họ từ; sửa phiên âm thiếu dấu dài; thêm bảng nhật ký ôn.
- 30/12/2026: đối chiếu phần tra dạng biến đổi với MorphyNet và SCOWL: sửa khóa hỏng do ghi chú trong ngoặc (tra lay, lain không ra lie); thêm 20 động từ, 8 số nhiều bất quy tắc và 19 dạng chỉ để tra; chặn khoảng 630 gợi ý sai của luật đuôi; thêm `doi-chieu-dang.mjs` và ca mẫu trong `check-data.mjs`.
- 30/12/2026: câu cho cụm hay dùng: sửa lỗi một câu bị đánh dấu sai làm cả cụm mất câu; khớp dạng bất quy tắc (had, came) khi tìm câu; soạn 333 câu mới cho các cụm hay gặp nhất. 5 cụm đầu của mỗi từ có câu: 3.317 trên 10.565 (trước là 2.766); cấp A, B1 còn 5.085 cụm chưa có câu.
- 30/12/2026: chuyển từ `src/modules/vocab/` sang đây, thành phần riêng `kho-tu`.
- 30/12/2026: tách bộ chuyên ngành CNTT thành bộ riêng (917 từ, 20 chủ đề), thay chủ đề "Lập trình web"; câu ví dụ chỉ xuất tiếng Anh; sửa 58 phiên âm sai hoặc thiếu dấu nhấn (user, server, winter...) và thêm bước chặn.
- 30/12/2026: chuyển sang repo `dictionary`, thành bản chính; thêm `dung.sh` và `kiem-nguon-goc.mjs`.
- 30/12/2026: rà lại cả hai bộ. Sửa 238 cụm động từ bị lặp chữ ("have have down"), 7 nghĩa lệch, chủ đề của khoảng 780 từ, khoảng 150 phiên âm (thiếu hoặc sai chỗ dấu nhấn); thêm từ loại còn thiếu cho 29 từ (practice, slow, decrease...), từ chauffeur, câu cho cụm hay gặp nhất (bộ CNTT 179 lên 359 cụm có câu); thống nhất cách đặt dấu (hòa, không hoà). Thêm bước chặn cụm lặp và dấu nhấn, thêm `doi-chieu-nghia.py`, `chu-de.vi.txt`, `it/cau-cum.txt`.
