---
title: "Đáp án đề cương Vật lý chất rắn"
date: "2026-12-18"
description: "Đáp án cho 20 câu lý thuyết và 33 câu bài tập."
tags: ["Physics", "Solid State", "HUS"]
lang: "vi"
draft: false
---


## BỘ ĐÁP ÁN VÀ BIẾN ĐỔI CHI TIẾT ĐỀ CƯƠNG ÔN TẬP VẬT LÝ CHẤT RẮN


Nội dung tài liệu này tổng hợp toàn bộ các lời giải chi tiết, biến đổi toán học chặt chẽ và lập luận vật lý chuẩn hóa chuyên ngành cho 20 câu hỏi lý thuyết và 33 bài tập tính toán / chứng minh thuộc đề cương môn Vật lý chất rắn.


---


## PHẦN I: BIẾN ĐỔI VÀ LẬP LUẬN CHI TIẾT CÁC CÂU HỎI LÝ THUYẾT


### 1. Khai triển chuỗi Fourier của hàm tuần hoàn mạng trong không gian mạng đảo


Trong tinh thể chất rắn, mật độ điện tích electron $n(\mathbf{r})$ hoặc thế năng hiệu dụng $U(\mathbf{r})$ có tính chất đối xứng tịnh tiến tuần hoàn với mọi véc tơ dịch chuyển mạng thực $\mathbf{T}$:

$$\mathbf{T} = u_1 \mathbf{a}_1 + u_2 \mathbf{a}_2 + u_3 \mathbf{a}_3 \quad (u_1, u_2, u_3 \in \mathbb{Z})$$


Tính chất tuần hoàn được phát biểu qua điều kiện:
$$n(\mathbf{r} + \mathbf{T}) = n(\mathbf{r})$$


Vì $n(\mathbf{r})$ tuần hoàn trong không gian thực, ta khai triển $n(\mathbf{r})$ thành chuỗi Fourier trong không gian véc tơ mạng đảo $\mathbf{G}$:

$$n(\mathbf{r}) = \sum_{\mathbf{G}} n_{\mathbf{G}} e^{i \mathbf{G} \cdot \mathbf{r}}$$


Trong đó véc tơ mạng đảo $\mathbf{G}$ được xác định qua các véc tơ cơ sở mạng đảo $(\mathbf{b}_1, \mathbf{b}_2, \mathbf{b}_3)$:
$$\mathbf{G} = v_1 \mathbf{b}_1 + v_2 \mathbf{b}_2 + v_3 \mathbf{b}_3 \quad (v_1, v_2, v_3 \in \mathbb{Z})$$
Các véc tơ cơ sở mạng đảo thỏa mãn điều kiện trực giao với các véc tơ cơ sở mạng thuận:
$$\mathbf{a}_i \cdot \mathbf{b}_j = 2\pi \delta_{ij}$$


Để xác định hệ số Fourier $n_{\mathbf{G}}$, ta nhân hai vế của biểu thức khai triển với $e^{-i \mathbf{G}' \cdot \mathbf{r}}$ và lấy tích phân trên thể tích ô nguyên thủy $V_c$:

$$\int_{V_c} n(\mathbf{r}) e^{-i \mathbf{G}' \cdot \mathbf{r}} d^3 r = \sum_{\mathbf{G}} n_{\mathbf{G}} \int_{V_c} e^{i (\mathbf{G} - \mathbf{G}') \cdot \mathbf{r}} d^3 r$$


Do tính chất trực giao của hàm sóng phẳng trên ô nguyên thủy:
$$\int_{V_c} e^{i (\mathbf{G} - \mathbf{G}') \cdot \mathbf{r}} d^3 r = V_c \, \delta_{\mathbf{G}, \mathbf{G}'}$$


Suy ra hệ số Fourier được tính theo công thức:

$$n_{\mathbf{G}} = \frac{1}{V_c} \int_{V_c} n(\mathbf{r}) e^{-i \mathbf{G} \cdot \mathbf{r}} d^3 r$$


Kiểm tra tính tự nhất quán khi thực hiện phép tịnh tiến một khoảng $\mathbf{T}$:
$$n(\mathbf{r} + \mathbf{T}) = \sum_{\mathbf{G}} n_{\mathbf{G}} e^{i \mathbf{G} \cdot (\mathbf{r} + \mathbf{T})} = \sum_{\mathbf{G}} n_{\mathbf{G}} e^{i \mathbf{G} \cdot \mathbf{r}} \cdot e^{i \mathbf{G} \cdot \mathbf{T}}$$


Vì $\mathbf{G} \cdot \mathbf{T} = (v_1 \mathbf{b}_1 + v_2 \mathbf{b}_2 + v_3 \mathbf{b}_3) \cdot (u_1 \mathbf{a}_1 + u_2 \mathbf{a}_2 + u_3 \mathbf{a}_3) = 2\pi (v_1 u_1 + v_2 u_2 + v_3 u_3) = 2\pi N$ với $N \in \mathbb{Z}$, ta có $e^{i \mathbf{G} \cdot \mathbf{T}} = e^{i 2\pi N} = 1$. Do đó điều kiện $n(\mathbf{r} + \mathbf{T}) = n(\mathbf{r})$ được thỏa mãn tuyệt đối.


---


### 2. Phân loại các hệ tinh thể và 14 mạng Bravais 2D và 3D


Mạng Bravais là tập hợp vô hạn các điểm trong không gian có môi trường xung quanh hoàn toàn giống hệt nhau khi quan sát từ bất kỳ điểm nào trong mạng.


| Không gian | Số hệ tinh thể | Số mạng Bravais | Danh sách các loại mạng Bravais |

| :--- | :---: | :---: | :--- |

| **2 chiều (2D)** | 4 hệ hình học | 5 mạng | Nghiêng (Oblique), Chữ nhật đơn giản (Rectangular), Chữ nhật tâm mặt (Centered Rectangular), Vuông (Square), Lục giác (Hexagonal) |

| **3 chiều (3D)** | 7 hệ tinh thể | 14 mạng | **Lập phương (3)**: SC, BCC, FCC<br>**Tứ giác (2)**: Tứ giác đơn giản, Tứ giác tâm khối<br>**Trực thoi (4)**: Trực thoi đơn giản, Tâm đáy, Tâm khối, Tâm mặt<br>**Đơn nghiêng (2)**: Đơn nghiêng đơn giản, Tâm đáy<br>**Ba nghiêng (1)**: Ba nghiêng đơn giản<br>**Ba phương (1)**: Mặt thoi (Rhombohedral)<br>**Lục giác (1)**: Lục giác đơn giản |


---


### 3. Phương pháp xác định chỉ số Miller cho mặt phẳng (hkl) và hướng [uvw]


#### 3.1. Xác định chỉ số Miller của mặt phẳng tinh thể (hkl)
1. **Chọn gốc tọa độ**: Chọn gốc $O$ tại một nút mạng không nằm trên mặt phẳng cần xác định.
2. **Xác định giao điểm**: Tìm tọa độ các giao điểm của mặt phẳng với 3 trục tinh thể $(\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3)$ theo đơn vị độ dài hằng số mạng: $(x_1, x_2, x_3) = (x \mathbf{a}_1, y \mathbf{a}_2, z \mathbf{a}_3)$. Nếu mặt phẳng song song với trục nào, giao điểm ở vô cực ($\infty$).
3. **Lấy nghịch đảo**: Lấy nghịch đảo giá trị tọa độ giao điểm: $(1/x, 1/y, 1/z)$.
4. **Quy đồng số nguyên**: Nhân bộ số trên với mẫu số chung nhỏ nhất để đưa về bộ ba số nguyên tối giản $(h, k, l)$. Nếu giao điểm nằm ở phần âm của trục, chỉ số tương ứng mang dấu gạch trên đầu $\bar{h}$.


#### 3.2. Xác định chỉ số hướng tinh thể [uvw]

1. Vẽ véc tơ $\mathbf{R}$ nối từ gốc tọa độ tới một điểm nằm trên hướng đó: $\mathbf{R} = u' \mathbf{a}_1 + v' \mathbf{a}_2 + w' \mathbf{a}_3$.

2. Chia các hệ số cho một nhân tử chung để thu được bộ ba số nguyên nhỏ nhất $[u v w]$.


---


### 4. Điều kiện nhiễu xạ Bragg của sóng trong tinh thể


#### 4.1. Cách phát biểu 1: Dạng hình học cổ điển (Bragg)
Xét bức xạ sóng đơn sắc có bước sóng $\lambda$ tới chiếu vào họ mặt phẳng song song có khoảng cách $d_{hkl}$. Điều kiện để các sóng phản xạ từ các mặt phẳng kế tiếp can thiệp tăng cường là hiệu quang trình phải bằng số nguyên lần bước sóng:
$$2 d_{hkl} \sin\theta = n \lambda \quad (n \in \mathbb{Z}^+)$$
trong đó $\theta$ là góc nhiễu xạ Bragg (góc giữa chùm tia tới và mặt phẳng tinh thể).


#### 4.2. Cách phát biểu 2: Dạng véc tơ sóng Laue

Xét sự nhiễu xạ đàn hồi của sóng tới có véc tơ sóng $\mathbf{k}$ thành sóng nhiễu xạ có véc tơ sóng $\mathbf{k}'$ ($|\mathbf{k}'| = |\mathbf{k}| = k = 2\pi/\lambda$). Sự biến thiên véc tơ sóng $\Delta \mathbf{k} = \mathbf{k}' - \mathbf{k}$ phải trùng với một véc tơ mạng đảo $\mathbf{G}$:

$$\mathbf{k}' - \mathbf{k} = \mathbf{G}$$


Biến đổi tương đương bằng cách bình phương hai vế:
$$|\mathbf{k}'|^2 = |\mathbf{k} + \mathbf{G}|^2 \implies k^2 = k^2 + 2\mathbf{k} \cdot \mathbf{G} + G^2 \implies 2\mathbf{k} \cdot \mathbf{G} + G^2 = 0$$


Do tính chất đối xứng mạng đảo ($-\mathbf{G}$ cũng thuộc mạng đảo), thay $\mathbf{G} \to -\mathbf{G}$ thu được **phương trình điều kiện nhiễu xạ Brillouin**:

$$2\mathbf{k} \cdot \mathbf{G} = G^2 \quad \text{hay} \quad \mathbf{k} \cdot \left(\frac{1}{2}\mathbf{G}\right) = \left(\frac{1}{2}G\right)^2$$


---


### 5. Phương pháp dựng ô nguyên thủy Wigner-Seitz và Vùng Brillouin thứ nhất


* **Ô nguyên thủy Wigner-Seitz (Không gian thực)**:
  1. Chọn một nút mạng thực làm gốc $O$.
  2. Vẽ các đoạn thẳng nối $O$ với tất cả các nút mạng lân cận gần nhất và tiếp theo.
  3. Dựng các mặt phẳng trung trực vuông góc với các đoạn nối tại trung điểm của chúng.
  4. Thể tích nhỏ nhất giới hạn bởi các mặt phẳng trung trực này bao quanh nút $O$ chính là ô nguyên thủy Wigner-Seitz.
* **Vùng Brillouin thứ nhất (Không gian mạng đảo)**:
  Vùng Brillouin thứ nhất (1st Brillouin Zone - 1BZ) là **ô nguyên thủy Wigner-Seitz được dựng trong không gian mạng đảo**. Biên giới của 1BZ được giới hạn bởi các mặt phẳng trung trực của các véc tơ mạng đảo $\mathbf{G}$ xuất phát từ gốc tọa độ mạng đảo.


---


### 6. Thế năng Lennard-Jones và Năng lượng liên kết tinh thể khí trơ


Thế năng tương tác cặp đôi giữa hai nguyên tử khí trơ cách nhau khoảng $R$ có dạng thế Lennard-Jones (12-6):

$$U(R) = 4\epsilon \left[ \left(\frac{\sigma}{R}\right)^{12} - \left(\frac{\sigma}{R}\right)^6 \right]$$

trong đó thành phần $(\sigma/R)^{12}$ mô tả **lực đẩy ngắn hạn Pauli** do sự chồng phủ lớp vỏ electron, và $(\sigma/R)^6$ mô tả **lực hút van der Waals - London** (tương tác lưỡng cực cảm ứng).


Tổng thế năng của tinh thể gồm $N$ nguyên tử (cấu trúc FCC) với $R_{ij} = p_{ij} R$:
$$U_{tot}(R) = \frac{1}{2} N \sum_{j \neq i} U(R_{ij}) = 2 N \epsilon \left[ A_{12} \left(\frac{\sigma}{R}\right)^{12} - A_6 \left(\frac{\sigma}{R}\right)^6 \right]$$
với các tổng mạng FCC: $A_{12} = \sum_{j}' p_{ij}^{-12} = 12,13188$ và $A_6 = \sum_{j}' p_{ij}^{-6} = 14,45392$.


Điều kiện cân bằng tĩnh học ở $T = 0\text{ K}$:

$$\frac{dU_{tot}}{dR} \Bigg|_{R=R_0} = 0 \implies 2 N \epsilon \left[ -12 \frac{\sigma^{12}}{R_0^{13}} A_{12} + 6 \frac{\sigma^6}{R_0^7} A_6 \right] = 0$$

$$\implies \left(\frac{R_0}{\sigma}\right)^6 = \frac{2 A_{12}}{A_6} \implies R_0 = \sigma \left( \frac{2 A_{12}}{A_6} \right)^{1/6} \approx 1,09 \sigma$$


Năng lượng liên kết cực tiểu ở trạng thái cơ bản:
$$U_{tot}(R_0) = 2 N \epsilon \left[ A_{12} \left(\frac{A_6}{2 A_{12}}\right)^2 - A_6 \left(\frac{A_6}{2 A_{12}}\right) \right] = -N \epsilon \frac{A_6^2}{2 A_{12}} \approx -8,61 N \epsilon$$


---


### 7. Năng lượng liên kết tinh thể Ion và Hằng số Madelung 1D


#### 7.1. Năng lượng liên kết tinh thể Ion 3D

Năng lượng liên kết của tinh thể ion gồm tương tác tĩnh điện Coulomb giữa các ion trái dấu và lực đẩy ngắn hạn:

$$U_{tot}(R) = N \left( z \lambda e^{-R/\rho} - \frac{\alpha q^2}{R} \right)$$

với $\alpha$ là hằng số Madelung, $z$ là số phối trí, $\lambda, \rho$ là các hằng số lực đẩy.

Tại khoảng cách cân bằng $R_0$, ta thu được năng lượng liên kết tổng cộng:

$$U_{tot}(R_0) = -\frac{N \alpha q^2}{R_0} \left( 1 - \frac{\rho}{R_0} \right)$$


#### 7.2. Biến đổi Hằng số Madelung cho Chuỗi Ion 1 chiều (1D)
Xét chuỗi 1D vô hạn các ion tích điện luân phiên $+q$ và $-q$ cách nhau khoảng $R$. Chọn ion negative tại gốc tọa độ, tổng năng lượng tương tác Coulomb của ion này với tất cả các ion hai bên:
$$U_{Coulomb} = 2 \sum_{n=1}^{\infty} \frac{(-1)^n q^2}{n R} = -\frac{q^2}{R} \cdot 2 \left( 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots \right)$$


So sánh với định nghĩa thế Madelung $U_{Coulomb} = -\frac{\alpha q^2}{R}$, ta có:

$$\alpha = 2 \left( 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots \right)$$


Sử dụng khai triển chuỗi Taylor $\ln(1+x) = x - \frac{x^2}{2} + \frac{x^3}{3} - \frac{x^4}{4} + \dots$ tại $x = 1$:
$$1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots = \ln 2$$
Do đó hằng số Madelung 1D chính xác là:
$$\alpha = 2 \ln 2 \approx 1,3863$$


---


### 8. Lý thuyết dao động mạng tinh thể 1D đơn nguyên tử


Xét chuỗi 1D các nguyên tử cùng khối lượng $M$, hằng số mạng $a$, tương tác giữa các nguyên tử lân cận có hằng số lực $C$. Phương trình chuyển động của nguyên tử thứ $s$:

$$M \frac{d^2 u_s}{dt^2} = C(u_{s+1} + u_{s-1} - 2u_s)$$


Giả sử nghiệm sóng chạy phẳng $u_s(t) = u e^{i(s Ka - \omega t)}$. Thay vào phương trình vi phân:
$$-M \omega^2 u e^{i(s Ka - \omega t)} = C u e^{i(s Ka - \omega t)} \left( e^{i Ka} + e^{-i Ka} - 2 \right)$$
$$-M \omega^2 = C (2 \cos Ka - 2) = -4C \sin^2\left(\frac{Ka}{2}\right)$$


Thu được **hệ thức tán sắc (dispersion relation)**:

$$\omega(K) = 2 \sqrt{\frac{C}{M}} \left| \sin\left(\frac{Ka}{2}\right) \right|$$


Các đặc tính vật lý:
1. Tần số cực đại tại biên vùng Brillouin $K = \pm \pi/a$: $\omega_{max} = 2\sqrt{C/M}$.
2. Vận tốc nhóm $v_g = \frac{d\omega}{dK} = a \sqrt{\frac{C}{M}} \cos\left(\frac{Ka}{2}\right)$. Tại biên vùng Brillouin $v_g = 0$ (sóng dừng).
3. Giới hạn bước sóng dài ($Ka \ll 1$): $\sin(Ka/2) \approx Ka/2 \implies \omega \approx v K$ với $v = a\sqrt{C/M}$.


---


### 9. Dao động mạng 1D đa nguyên tử: Nhánh Âm học và Nhánh Quang học


Xét chuỗi 1D gồm 2 loại nguyên tử khối lượng $M_1$ và $M_2$ ($M_1 > M_2$) xếp luân phiên. Phương trình chuyển động cho hai phân mạng $u_s$ (nguyên tử $M_1$) và $v_s$ (nguyên tử $M_2$):

$$M_1 \frac{d^2 u_s}{dt^2} = C(v_s + v_{s-1} - 2u_s)$$

$$M_2 \frac{d^2 v_s}{dt^2} = C(u_{s+1} + u_s - 2v_s)$$


Thay nghiệm sóng phẳng $u_s = u e^{i(sKa - \omega t)}$ và $v_s = v e^{i(sKa - \omega t)}$, thu được hệ phương trình đại số:
$$(2C - M_1 \omega^2) u - C (1 + e^{-iKa}) v = 0$$
$$-C (1 + e^{iKa}) u + (2C - M_2 \omega^2) v = 0$$


Cho định thức hệ số bằng 0 ta có phương trình tán sắc:

$$M_1 M_2 \omega^4 - 2C(M_1 + M_2)\omega^2 + 2C^2(1 - \cos Ka) = 0$$


Nghiệm tần số:
$$\omega^2 = C \left( \frac{1}{M_1} + \frac{1}{M_2} \right) \pm C \sqrt{\left( \frac{1}{M_1} + \frac{1}{M_2} \right)^2 - \frac{4 \sin^2(Ka/2)}{M_1 M_2}}$$


* **Nhánh Âm học (Acoustical Branch - dấu trừ)**: Khi $K \to 0$, $\omega_- \to 0$. Hai nguyên tử trong ô nguyên thủy dao động cùng pha ($u \approx v$).

* **Nhánh Quang học (Optical Branch - dấu cộng)**: Khi $K \to 0$, $\omega_+ \to \sqrt{2C(1/M_1 + 1/M_2)} \neq 0$. Hai nguyên tử dao động ngược pha nhau ($\frac{u}{v} = -\frac{M_2}{M_1}$), khối tâm đứng yên.

* **Tổng quát**: Nếu ô nguyên thủy chứa $p$ nguyên tử trong không gian 3D, phổ dao động có **3 nhánh âm học** và **$3p - 3$ nhánh quang học**.


---


### 10. Bản chất vật lý của giả hạt Phonon


Phonon là lượng tử năng lượng của dao động mạng tinh thể tuần hoàn. Một mode dao động đàn hồi tần số góc $\omega$ được lượng tử hóa cơ học lượng tử với dải mức năng lượng gián đoạn:
$$E_n = \left( n + \frac{1}{2} \right) \hbar \omega \quad (n = 0, 1, 2, \dots)$$
Mỗi lượng tử năng lượng $\hbar\omega$ biểu diễn sự xuất hiện của một **giả hạt phonon** mang xung lượng giả (lattice momentum) $\hbar\mathbf{K}$. Phonon tuân theo thống kê Bose-Einstein với hàm phân bố nhiệt độ:
$$\langle n(\omega) \rangle = \frac{1}{e^{\hbar\omega/k_B T} - 1}$$


---


### 11. Lý thuyết Debye về Nhiệt dung Phonon & Biến đổi Định luật $T^3$


Mô hình Debye coi tinh thể là môi trường đàn hồi liên tục với quan hệ tán sắc âm học $\omega = v K$.

Mật độ trạng thái phonon 3D cho 3 nhánh dao động:

$$D(\omega) = \frac{V \omega^2}{2\pi^2 v^3}$$


Tần số cắt Debye $\omega_D$ xác định qua điều kiện chuẩn hóa tổng số $3N$ mode dao động:
$$\int_0^{\omega_D} D(\omega) d\omega = 3N \implies \frac{V \omega_D^3}{6\pi^2 v^3} = 3N \implies \omega_D = \left( \frac{6\pi^2 N v^3}{V} \right)^{1/3}$$


Năng lượng nhiệt nội tại của phonon:

$$U = \int_0^{\omega_D} \hbar\omega D(\omega) \langle n(\omega) \rangle d\omega = \frac{V \hbar}{2\pi^2 v^3} \int_0^{\omega_D} \frac{\omega^3}{e^{\hbar\omega/k_B T} - 1} d\omega$$


Đặt ẩn phụ không thứ nguyên $x = \frac{\hbar\omega}{k_B T}$, $x_D = \frac{\hbar\omega_D}{k_B T} = \frac{\theta_D}{T}$. Ở nhiệt độ rất thấp ($T \ll \theta_D \implies x_D \to \infty$):
$$U = \frac{V \hbar}{2\pi^2 v^3} \left( \frac{k_B T}{\hbar} \right)^4 \int_0^\infty \frac{x^3 dx}{e^x - 1}$$
Sử dụng giá trị tích phân Riemann Zeta $\int_0^\infty \frac{x^3 dx}{e^x - 1} = \frac{\pi^4}{15}$:
$$U = \frac{\pi^2 V k_B^4 T^4}{30 v^3 \hbar^3} = \frac{3\pi^4}{5} N k_B \frac{T^4}{\theta_D^3}$$


Nhiệt dung riêng ở thể tích không đổi $C_v$:

$$C_v = \frac{\partial U}{\partial T} = \frac{12\pi^4}{5} N k_B \left( \frac{T}{\theta_D} \right)^3 \propto T^3$$


---


### 12. Khí electron tự do Fermi trong không gian 1 chiều (1D)


Xét $N$ electron tự do chuyển động trong giếng thế 1D độ dài $L$. Phương trình Schrödinger:
$$-\frac{\hbar^2}{2m} \frac{d^2\psi}{dx^2} = \epsilon \psi \implies \psi_n(x) = \sqrt{\frac{2}{L}} \sin\left(\frac{n\pi x}{L}\right), \quad \epsilon_n = \frac{\hbar^2}{2m}\left(\frac{n\pi}{L}\right)^2$$


Theo nguyên lý Pauli và suy biến spin ($g_s = 2$), ở $T = 0\text{ K}$, $N$ electron sẽ điền đầy các trạng thái từ $n = 1$ đến $n_F = N/2$.

* Véc tơ sóng Fermi 1D: $k_F = \frac{n_F \pi}{L} = \frac{\pi N}{2L} = \frac{\pi n}{2}$.

* Năng lượng Fermi 1D: $\epsilon_F = \frac{\hbar^2 k_F^2}{2m} = \frac{\hbar^2}{2m}\left(\frac{\pi n}{2}\right)^2$.

* Mật độ trạng thái 1D: $D(\epsilon) = \frac{dN}{d\epsilon} = \frac{L}{\pi \hbar} \sqrt{\frac{m}{2\epsilon}} \propto \epsilon^{-1/2}$.


---


### 13. Khí electron tự do Fermi trong không gian 3 chiều (3D)


Trong thể tích $V = L^3$, hàm sóng phẳng thỏa mãn điều kiện biên tuần hoàn Born - von Karman có véc tơ sóng $\mathbf{k} = \frac{2\pi}{L}(n_x, n_y, n_z)$.
Ở $T = 0\text{ K}$, các electron lấp đầy mặt cầu Fermi bán kính $k_F$ trong không gian $\mathbf{k}$.
* Tổng số trạng thái $N = 2 \times \frac{V}{(2\pi)^3} \times \frac{4}{3}\pi k_F^3 = \frac{V k_F^3}{3\pi^2}$.
* Véc tơ sóng Fermi: $k_F = \left( 3\pi^2 \frac{N}{V} \right)^{1/3} = (3\pi^2 n)^{1/3}$.
* Năng lượng Fermi: $\epsilon_F = \frac{\hbar^2 k_F^2}{2m} = \frac{\hbar^2}{2m}\left(3\pi^2 n\right)^{2/3}$.
* Vận tốc Fermi: $v_F = \frac{\hbar k_F}{m}$.


---


### 14. Nhiệt dung riêng của khí electron 3D & Mật độ trạng thái (1D-3D)# 14.2. Nhiệt dung riêng electron 3D
Do nguyên lý chặn Pauli, chỉ phân số electron tỷ lệ $\approx T/T_F$ nằm sát bề mặt Fermi mới có thể nhận nhiệt lượng và bị kích thích.
Năng lượng kích thích nhiệt tổng cộng:
$$U_{el} \approx \frac{\pi^2}{6} D(\epsilon_F) (k_B T)^2 = \frac{\pi^2}{4} N k_B T \frac{T}{T_F}$$
Nhiệt dung riêng electron tỷ lệ tuyến tính theo nhiệt độ:
$$C_{el} = \frac{\partial U_{el}}{\partial T} = \frac{\pi^2}{2} N k_B \frac{T}{T_F} = \gamma T \quad \left(\gamma = \frac{\pi^2 N k_B^2}{2\epsilon_F}\right)$$


---


### 15. Chuyển động của electron trong điện từ trường & Hiệu ứng Hall cổ điển


Phương trình chuyển động của electron dưới tác dụng của điện trường $\mathbf{E}$, từ trường $\mathbf{B}$ và thời gian hồi phục va chạm $\tau$:

$$m \left( \frac{d\mathbf{v}}{dt} + \frac{\mathbf{v}}{\tau} \right) = -e (\mathbf{E} + \mathbf{v} \times \mathbf{B})$$


Xét trạng thái dừng ($d\mathbf{v}/dt = 0$) trong cấu hình hiệu ứng Hall: Dòng điện $j_x$ chạy theo trục $x$, từ trường $B_z$ đặt theo trục $z$. Do lực Lorentz $F_y = -e v_x B_z$, các electron bị lệch về cạnh mẫu tạo ra điện trường Hall ngang $E_y$.
Điều kiện cân bằng dòng dọc trục $y$ ($j_y = 0 \implies v_y = 0$):
$$-e E_y - (-e v_x B_z) = 0 \implies E_y = -v_x B_z$$
Thay mật độ dòng điện $j_x = -n e v_x \implies v_x = -\frac{j_x}{n e}$:
$$E_y = \frac{j_x B_z}{n e} \implies R_H = \frac{E_y}{j_x B_z} = -\frac{1}{n e}$$
Hằng số Hall $R_H$ âm khẳng định hạt tải điện trong kim loại là electron mang điện tích âm $-e$.


---


### 16. Định lý Bloch và thuộc tính của hàm sóng Bloch


#### 16.1. Định lý Bloch

Xét phương trình Schrödinger cho electron trong thế năng tuần hoàn $U(\mathbf{r} + \mathbf{T}) = U(\mathbf{r})$:

$$\hat{H} \psi(\mathbf{r}) = \left( -\frac{\hbar^2}{2m} \nabla^2 + U(\mathbf{r}) \right) \psi(\mathbf{r}) = E \psi(\mathbf{r})$$

Định định lý Bloch phát biểu rằng các trạng thái riêng $\psi_{\mathbf{k}}(\mathbf{r})$ có dạng một sóng phẳng được điều chế bởi hàm $u_{\mathbf{k}}(\mathbf{r})$ có cùng tính tuần hoàn của mạng tinh thể:

$$\psi_{\mathbf{k}}(\mathbf{r}) = e^{i \mathbf{k} \cdot \mathbf{r}} u_{\mathbf{k}}(\mathbf{r}) \quad \text{with } u_{\mathbf{k}}(\mathbf{r} + \mathbf{T}) = u_{\mathbf{k}}(\mathbf{r})$$


#### 16.2. Thuộc tính tịnh tiến
$$\psi_{\mathbf{k}}(\mathbf{r} + \mathbf{T}) = e^{i \mathbf{k} \cdot (\mathbf{r} + \mathbf{T})} u_{\mathbf{k}}(\mathbf{r} + \mathbf{T}) = e^{i \mathbf{k} \cdot \mathbf{T}} e^{i \mathbf{k} \cdot \mathbf{r}} u_{\mathbf{k}}(\mathbf{r}) = e^{i \mathbf{k} \cdot \mathbf{T}} \psi_{\mathbf{k}}(\mathbf{r})$$


---


### 17. Mô hình electron gần như tự do & Nguồn gốc vật lý của khe năng lượng


Mô hình electron gần như tự do coi thế năng tinh thể $U(\mathbf{r})$ như một nhiễu loạn nhỏ tác dụng lên các trạng thái sóng phẳng electron tự do.


Nguồn gốc mở khe năng lượng tại biên vùng Brillouin ($k = \pm \pi/a$):
Khi $k = \pm \pi/a$, sóng phẳng tới $e^{i \pi x / a}$ và sóng phản xạ Bragg $e^{-i \pi x / a}$ can thiệp tạo thành hai sóng dừng đối xứng và phản đối xứng:
$$\psi(+) = \sqrt{\frac{2}{a}} \cos\left(\frac{\pi x}{a}\right) \quad \text{and} \quad \psi(-) = \sqrt{\frac{2}{a}} \sin\left(\frac{\pi x}{a}\right)$$


* Trạng thái $\psi(+)$ tích tụ mật độ điện tích $|\psi(+)|^2 \propto \cos^2(\pi x/a)$ ngay tại vị trí các nút ion dương, làm **giảm** thế năng tương tác tĩnh điện.

* Trạng thái $\psi(-)$ tích tụ mật độ điện tích $|\psi(-)|^2 \propto \sin^2(\pi x/a)$ ở khoảng không gian giữa các ion dương, làm **tăng** thế năng tĩnh điện.

* Sự chênh lệch năng lượng thế năng giữa hai trạng thái sóng dừng này tạo nên **khe năng lượng (vùng cấm)** có độ rộng $E_g = U(+) - U(-) = 2 |U_G|$.


---


### 18. Lời giải phương trình sóng tổng quát Central Equation gần biên vùng Brillouin


Phương trình Central Equation tổng quát cho electron trong tinh thể:
$$\left( \frac{\hbar^2 (\mathbf{k} - \mathbf{G})^2}{2m} - E \right) C(\mathbf{k} - \mathbf{G}) + \sum_{\mathbf{G}'} U_{\mathbf{G}' - \mathbf{G}} C(\mathbf{k} - \mathbf{G}') = 0$$


Gần biên vùng Brillouin 1D ($k \approx G_1/2 = \pi/a$), hai hệ số Fourier $C(k)$ và $C(k - G_1)$ chiếm ưu thế tuyệt đối. Hệ phương trình thu gọn về dạng ma trận $2 \times 2$:

$$\begin{pmatrix} \lambda_k - E & U_{G_1} \\ U_{G_1}^* & \lambda_{k-G_1} - E \end{pmatrix} \begin{pmatrix} C(k) \\ C(k-G_1) \end{pmatrix} = \begin{pmatrix} 0 \\ 0 \end{pmatrix}$$

với $\lambda_k = \frac{\hbar^2 k^2}{2m}$ là năng lượng electron tự do.


Cho định thức ma trận hệ số bằng 0:
$$(\lambda_k - E)(\lambda_{k-G_1} - E) - |U_{G_1}|^2 = 0$$
Nghiệm năng lượng chính xác:
$$E(k) = \frac{1}{2}(\lambda_k + \lambda_{k-G_1}) \pm \sqrt{\frac{1}{4}(\lambda_k - \lambda_{k-G_1})^2 + |U_{G_1}|^2}$$
Ngay tại biên vùng Brillouin ($\lambda_k = \lambda_{k-G_1}$), năng lượng bị ngắt đoạn thành 2 mức $E^\pm = \lambda_k \pm |U_{G_1}|$, tạo ra dải vùng cấm có độ rộng $E_g = 2|U_{G_1}|$.


---


### 19. Phương pháp liên kết chặt (Tight-Binding Approximation)


Phương pháp liên kết chặt xuất phát từ giới hạn các nguyên tử nằm xa nhau, nơi electron liên kết rất chặt với obitan nguyên tử cô lập $\phi(\mathbf{r} - \mathbf{r}_j)$. Khi các nguyên tử dịch lại gần nhau tạo tinh thể, sự chồng phủ nhẹ obitan cho phép electron nhảy (tunneling) giữa các nút lân cận.


Hàm sóng Bloch biểu diễn theo sự kết hợp tuyến tính các obitan nguyên tử (LCAO):
$$\psi_{\mathbf{k}}(\mathbf{r}) = \sum_j e^{i \mathbf{k} \cdot \mathbf{r}_j} \phi(\mathbf{r} - \mathbf{r}_j)$$


Dải năng lượng cho obitan $s$ trong mạng lập phương đơn giản (SC) với tương tác lân cận gần nhất:

$$E(\mathbf{k}) = E_0 - \alpha - 2\gamma \left( \cos k_x a + \cos k_y a + \cos k_z a \right)$$

trong đó $E_0$ là mức năng lượng nguyên tử tự do, $\alpha$ là tích phân tích điện trung bình, và $\gamma$ là tích phân nhảy đại diện cho độ rộng dải năng lượng $W = 12\gamma$.


---


### 20. Khối lượng hiệu dụng của electron trong tinh thể


Dưới tác dụng của trường thế tuần hoàn tinh thể, gia tốc của electron khi có ngoại lực $\mathbf{F}$ tác dụng tuân theo phương trình chuyển động tương đương hiệu dụng:
$$\mathbf{F} = m^* \mathbf{a}$$


Vận tốc nhóm của gói sóng electron: $v_g = \frac{1}{\hbar} \frac{d\epsilon}{dk}$.

Gia tốc:

$$a = \frac{dv_g}{dt} = \frac{1}{\hbar} \frac{d^2\epsilon}{dk^2} \frac{dk}{dt}$$

Thay công thức ngoại lực $F = \hbar \frac{dk}{dt} \implies \frac{dk}{dt} = \frac{F}{\hbar}$:

$$a = \frac{1}{\hbar^2} \frac{d^2\epsilon}{dk^2} F$$


So sánh với $a = F/m^*$, ta thu được **công thức khối lượng hiệu dụng**:
$$\frac{1}{m^*} = \frac{1}{\hbar^2} \frac{d^2\epsilon}{dk^2}$$


Ý nghĩa vật lý: Khối lượng hiệu dụng đo độ cong của vùng năng lượng $\epsilon(k)$. Gần đỉnh dải năng lượng valence, $d^2\epsilon/dk^2 < 0 \implies m^* < 0$, dẫn đến khái niệm giả hạt **lỗ trống (hole)** mang điện tích dương $+e$.


---


## PHẦN II: LỜI GIẢI CHI TIẾT CÁC BÀI TẬP TÍNH TOÁN VÀ CHỨNG MINH


### Bài 1: Chứng minh không tồn tại trục đối xứng bậc 5 trong tinh thể
1. Xét một phép quay đối xứng góc $\alpha = \frac{2\pi}{n}$ quanh trục đối xứng vuông góc với mặt phẳng chứa hai nút mạng lân cận $A$ và $B$ (cách nhau khoảng $a$).
2. Quay $A$ quanh $B$ góc $\alpha$ được nút $A'$; quay $B$ quanh $A$ góc $-\alpha$ được nút $B'$.
3. Đoạn nối $B'A'$ song song với $AB$ và phải bằng số nguyên lần hằng số mạng $a$:
   $$B'A' = a - 2a \cos\alpha = m a \quad (m \in \mathbb{Z}) \implies \cos\alpha = \frac{1-m}{2} = \frac{N}{2} \quad (N \in \mathbb{Z})$$
4. Vì $-1 \le \cos\alpha \le 1 \implies N \in \{-2, -1, 0, 1, 2\}$, tương ứng với các góc quay $\alpha \in \{\pi, 2\pi/3, \pi/2, \pi/3, 2\pi\}$, tức là bậc đối xứng $n \in \{2, 3, 4, 6, 1\}$.
5. Không tồn tại số nguyên $N$ nào để $\cos(2\pi/5) = \frac{\sqrt{5}-1}{4} \approx 0,309$. Vậy tinh thể **không có trục đối xứng bậc 5**.


---


### Bài 2: Tính hệ số xếp chặt $\eta$ của BCC và FCC
* **BCC**: Ô cơ sở chứa 2 nguyên tử, đường chéo thân $4r = a\sqrt{3} \implies r = a\sqrt{3}/4$.
  $$\eta_{\text{BCC}} = \frac{2 \times \frac{4}{3}\pi \left(\frac{a\sqrt{3}}{4}\right)^3}{a^3} = \frac{\pi \sqrt{3}}{8} \approx 68\%$$
* **FCC**: Ô cơ sở chứa 4 nguyên tử, đường chéo mặt $4r = a\sqrt{2} \implies r = a\sqrt{2}/4$.
  $$\eta_{\text{FCC}} = \frac{4 \times \frac{4}{3}\pi \left(\frac{a\sqrt{2}}{4}\right)^3}{a^3} = \frac{\pi \sqrt{2}}{6} \approx 74\%$$


---


### Bài 3: Tính hằng số mạng $a$ của NaCl
Ô cơ sở FCC NaCl chứa 4 phân tử NaCl. Thể tích ô cơ sở:
$$a^3 = \frac{4 M_{\text{NaCl}}}{\rho N_A} = \frac{4 \times (22,99 + 35,45)}{2,16 \times 6,022 \times 10^{23}} = 1,796 \times 10^{-22}\text{ cm}^3 \implies a \approx 5,64 \times 10^{-8}\text{ cm} = 5,64\text{ Å}$$


---


### Bài 4: Chỉ số Miller trong ô nguyên thủy FCC
Các véc tơ cơ sở nguyên thủy FCC: $\mathbf{a}_1 = \frac{a}{2}(\hat{y}+\hat{z})$, $\mathbf{a}_2 = \frac{a}{2}(\hat{z}+\hat{x})$, $\mathbf{a}_3 = \frac{a}{2}(\hat{x}+\hat{y})$.
Chuyển đổi véc tơ pháp tuyến $\mathbf{N} = h \hat{x} + k \hat{y} + l \hat{z}$ sang chỉ số nguyên thủy $(h' k' l')$ với $h' = \mathbf{N} \cdot \frac{2\mathbf{a}_1}{a}$, $k' = \mathbf{N} \cdot \frac{2\mathbf{a}_2}{a}$, $l' = \mathbf{N} \cdot \frac{2\mathbf{a}_3}{a}$.
* Mặt quy ước (100) ($\mathbf{N} = \hat{x}$) $\implies h' = 0, k' = 1, l' = 1 \implies$ Chỉ số nguyên thủy **(011)**.
* Mặt quy ước (110) ($\mathbf{N} = \hat{x} + \hat{y}$) $\implies h' = 1, k' = 1, l' = 2 \implies$ Chỉ số nguyên thủy **(112)**.


---


### Bài 5: Chứng minh tỷ số $c/a = \sqrt{8/3}$ trong mạng HCP
Xét tứ diện đều cạnh $a$ tạo bởi 3 nguyên tử ở đáy và 1 nguyên tử ở lớp giữa (chiều cao $c/2$). Bán kính đường tròn ngoại tiếp đáy $R = a/\sqrt{3}$.
Áp dụng định lý Pythagoras:
$$\left(\frac{c}{2}\right)^2 + R^2 = a^2 \implies \frac{c^2}{4} + \frac{a^2}{3} = a^2 \implies \frac{c^2}{4} = \frac{2}{3}a^2 \implies \frac{c}{a} = \sqrt{\frac{8}{3}} \approx 1,633$$


---


### Bài 6: Góc liên kết trong tinh thể kim cương
Véc tơ nối từ tâm tứ diện đến các đỉnh: $\mathbf{v}_1 = (1,1,1)$, $\mathbf{v}_2 = (1,-1,-1)$.
Góc liên kết $\theta$:
$$\cos\theta = \frac{\mathbf{v}_1 \cdot \mathbf{v}_2}{|\mathbf{v}_1| |\mathbf{v}_2|} = \frac{1 - 1 - 1}{\sqrt{3}\sqrt{3}} = -\frac{1}{3} \implies \theta = \arccos\left(-\frac{1}{3}\right) \approx 109^\circ 28'$$


---


### Bài 7: Thể tích ô cơ sở bất kỳ
Thể tích ô cơ sở tạo bởi 3 véc tơ $\mathbf{a}, \mathbf{b}, \mathbf{c}$ tính bằng căn bậc hai của định thức Gram:
$$V^2 = \begin{vmatrix} a^2 & ab\cos\gamma & ac\cos\beta \\ ab\cos\gamma & b^2 & bc\cos\alpha \\ ac\cos\beta & bc\cos\alpha & c^2 \end{vmatrix} \implies V = a b c \sqrt{1 - \cos^2\alpha - \cos^2\beta - \cos^2\gamma + 2\cos\alpha\cos\beta\cos\gamma}$$


---


### Bài 8: Mối liên hệ các góc mạng đảo và mạng thuận
Sử dụng đồng nhất thức Lagrange vector product cho $\mathbf{b}_1 = \frac{2\pi}{V}(\mathbf{a}_2 \times \mathbf{a}_3)$ và $\mathbf{b}_2 = \frac{2\pi}{V}(\mathbf{a}_3 \times \mathbf{a}_1)$:
$$\cos\alpha^* = \frac{\mathbf{b}_2 \cdot \mathbf{b}_3}{|\mathbf{b}_2| |\mathbf{b}_3|} = \frac{\cos\beta \cos\gamma - \cos\alpha}{\sin\beta \sin\gamma}$$
$$\cos\beta^* = \frac{\cos\gamma \cos\alpha - \cos\beta}{\sin\gamma \sin\alpha}, \quad \cos\gamma^* = \frac{\cos\alpha \cos\beta - \cos\gamma}{\sin\alpha \sin\beta}$$


---


### Bài 9: Chứng minh thể tích ô mạng đảo $V^* = (2\pi)^3 / V$
$$V^* = |\mathbf{b}_1 \cdot (\mathbf{b}_2 \times \mathbf{b}_3)| = \left(\frac{2\pi}{V}\right)^3 |(\mathbf{a}_2 \times \mathbf{a}_3) \cdot [(\mathbf{a}_3 \times \mathbf{a}_1) \times (\mathbf{a}_1 \times \mathbf{a}_2)]|$$
Vì $(\mathbf{A} \times \mathbf{B}) \times (\mathbf{A} \times \mathbf{C}) = [\mathbf{A} \cdot (\mathbf{B} \times \mathbf{C})] \mathbf{A} = V \mathbf{a}_1$:
$$V^* = \frac{(2\pi)^3}{V^3} |(\mathbf{a}_2 \times \mathbf{a}_3) \cdot (V \mathbf{a}_1)| = \frac{(2\pi)^3}{V^3} V^2 = \frac{(2\pi)^3}{V}$$


---


### Bài 10: Véc tơ mạng đảo của tinh thể Tứ giác Tâm khối (BCT)
Véc tơ nguyên thủy thực BCT: $\mathbf{a}_1 = \frac{a}{2}\hat{i} + \frac{a}{2}\hat{j} - \frac{c}{2}\hat{k}$, $\mathbf{a}_2 = -\frac{a}{2}\hat{i} + \frac{a}{2}\hat{j} + \frac{c}{2}\hat{k}$, $\mathbf{a}_3 = \frac{a}{2}\hat{i} - \frac{a}{2}\hat{j} + \frac{c}{2}\hat{k}$. Thể tích $V = a^2 c / 2$.
Tính véc tơ mạng đảo:
$$\mathbf{b}_1 = \frac{2\pi}{V} (\mathbf{a}_2 \times \mathbf{a}_3) = 2\pi \left( \frac{1}{a}\hat{i} + \frac{1}{a}\hat{j} \right)$$
$$\mathbf{b}_2 = 2\pi \left( \frac{1}{a}\hat{j} + \frac{1}{c}\hat{k} \right), \quad \mathbf{b}_3 = 2\pi \left( \frac{1}{a}\hat{i} + \frac{1}{c}\hat{k} \right)$$


---


### Bài 11: Số vạch nhiễu xạ tối đa SC
Điều kiện nhiễu xạ: $\sin\theta = \frac{\lambda}{2 d_{hkl}} \le 1 \implies d_{hkl} \ge \frac{\lambda}{2}$.
Đối với SC: $d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}} \implies h^2+k^2+l^2 \le \left(\frac{2a}{\lambda}\right)^2 = \left(\frac{2 \times 3,16}{1,54}\right)^2 \approx 16,84$.
Các giá trị tổng 3 bình phương $N = h^2+k^2+l^2 \le 16$ thỏa mãn: $N \in \{1, 2, 3, 4, 5, 6, 8, 9, 10, 11, 12, 13, 14, 16\}$ (14 giá trị). Số vạch phân biệt thu được là **14 vạch**.


---


### Bài 12: Mạng Lục giác — Thể tích và Véc tơ Mạng Đảo
Véc tơ thực mạng lục giác: $\mathbf{a}_1 = a \hat{i}$, $\mathbf{a}_2 = -\frac{a}{2}\hat{i} + \frac{a\sqrt{3}}{2}\hat{j}$, $\mathbf{a}_3 = c \hat{k}$.
1. Thể tích $V = |\mathbf{a}_1 \cdot (\mathbf{a}_2 \times \mathbf{a}_3)| = \frac{\sqrt{3}}{2} a^2 c$.
2. Véc tơ mạng đảo:
   $$\mathbf{b}_1 = \frac{2\pi}{a}\hat{i} + \frac{2\pi}{a\sqrt{3}}\hat{j}, \quad \mathbf{b}_2 = \frac{4\pi}{a\sqrt{3}}\hat{j}, \quad \mathbf{b}_3 = \frac{2\pi}{c}\hat{k}$$


---


### Bài 13: Thuộc tính Véc tơ Mạng Đảo $\mathbf{G}_{hkl}$
1. Véc tơ nằm trên mặt $(hkl)$ là $\mathbf{u} = \frac{\mathbf{a}_1}{h} - \frac{\mathbf{a}_2}{k}$. Tích vô hướng $\mathbf{G}_{hkl} \cdot \mathbf{u} = (h\mathbf{b}_1 + k\mathbf{b}_2 + l\mathbf{b}_3) \cdot (\mathbf{a}_1/h - \mathbf{a}_2/k) = 2\pi - 2\pi = 0 \implies \mathbf{G}_{hkl} \perp (hkl)$.
2. Khoảng cách $d_{hkl} = \frac{\mathbf{a}_1}{h} \cdot \frac{\mathbf{G}_{hkl}}{|\mathbf{G}_{hkl}|} = \frac{2\pi}{|\mathbf{G}_{hkl}|}$.
3. Với SC: $|\mathbf{G}_{hkl}| = \frac{2\pi}{a}\sqrt{h^2+k^2+l^2} \implies d_{hkl} = \frac{a}{\sqrt{h^2+k^2+l^2}}$.


---


### Bài 14: Mạng đảo của FCC là BCC và ngược lại
Véc tơ nguyên thủy FCC $\mathbf{a}_1 = \frac{a}{2}(\hat{y}+\hat{z})$, $\mathbf{a}_2 = \frac{a}{2}(\hat{z}+\hat{x})$, $\mathbf{a}_3 = \frac{a}{2}(\hat{x}+\hat{y})$ với $V = a^3/4$.
Tính các véc tơ mạng đảo:
$$\mathbf{b}_1 = \frac{2\pi}{a}(-\hat{x}+\hat{y}+\hat{z}), \quad \mathbf{b}_2 = \frac{2\pi}{a}(\hat{x}-\hat{y}+\hat{z}), \quad \mathbf{b}_3 = \frac{2\pi}{a}(\hat{x}+\hat{y}-\hat{z})$$
Đây chính là bộ véc tơ cơ sở nguyên thủy của **mạng Lập phương tâm khối (BCC)** trong không gian đảo.


---


### Bài 15: Năng lượng điểm không vật rắn 1D
Mỗi nguyên tử khối lượng $M$ chuyển động trong giếng 1D độ dài $L$, mức năng lượng cơ bản có bước sóng $\lambda = 2L \implies k = \pi/L$.
Động năng điểm không trên 1 nguyên tử $E_0 = \frac{\hbar^2 k^2}{2M} = \frac{\pi^2 \hbar^2}{2 M L^2}$.
Năng lượng điểm không tổng cộng của $N$ nguyên tử: $E_{\text{zero-point}} = N \frac{\pi^2 \hbar^2}{2 M L^2}$.


---


### Bài 16: Năng lượng liên kết phân tử $H_2$ trong mạng FCC
Tính theo công thức Lennard-Jones FCC: $U = -8,61 N \epsilon$.
Với $\epsilon = 50 \times 10^{-16}\text{ erg} = 5 \times 10^{-22}\text{ J}$.
Năng lượng liên kết trên 1 mol ($N = N_A = 6,022 \times 10^{23}$):
$$U_{\text{mol}} = 8,61 \times (6,022 \times 10^{23}) \times (5 \times 10^{-22}\text{ J}) \approx 2,59\text{ kJ/mol}$$
Giá trị thực nghiệm $0,751\text{ kJ/mol}$ nhỏ hơn nhiều do hiệu ứng sửa đổi lượng tử điểm không của phân tử $H_2$ nhẹ.


---


### Bài 17: Chứng minh điều kiện $m > n$ trong thế năng cặp
Xét thế năng $U(r) = \frac{A}{r^m} - \frac{B}{r^n}$.
1. Cân bằng tại $r_0$: $\frac{dU}{dr}\Big|_{r_0} = -\frac{mA}{r_0^{m+1}} + \frac{nB}{r_0^{n+1}} = 0 \implies \frac{A}{B} = \frac{n}{m} r_0^{m-n}$.
2. Cân bằng bền ($d^2U/dr^2|_{r_0} > 0$):
   $$\left.\frac{d^2U}{dr^2}\right|_{r_0} = \frac{m(m+1)A}{r_0^{m+2}} - \frac{n(n+1)B}{r_0^{n+2}} = \frac{B}{r_0^{n+2}} [n(m+1) - n(n+1)] > 0 \implies n(m-n) > 0 \implies m > n$$


---


### Bài 18: Tỷ số năng lượng liên kết Neon FCC / BCC
* Mạng FCC: $U_{\text{FCC}} = -8,6102 N\epsilon$.
* Mạng BCC: $U_{\text{BCC}} = -N\epsilon \frac{(12,2533)^2}{2 \times 9,11418} = -8,2377 N\epsilon$.
* Tỷ số: $\frac{U_{\text{FCC}}}{U_{\text{BCC}}} = \frac{-8,6102}{-8,2377} \approx 1,045$ (FCC bền hơn BCC $4,5\%$).


---


### Bài 19: Chuỗi 1D ion NaCl
1. Năng lượng tổng $U = N \left( \frac{A}{R^n} - \frac{2 q^2 \ln 2}{R} \right)$. Cân bằng $\frac{dU}{dR}\Big|_{R_0} = 0 \implies A = \frac{2 q^2 \ln 2}{n} R_0^{n-1}$.
   $$\implies U(R_0) = -\frac{2 N q^2 \ln 2}{R_0} \left( 1 - \frac{1}{n} \right)$$
2. Nén $R = R_0(1-\delta)$, khai triển Taylor thế năng đến bậc 2 theo $\delta$:
   $$W = U(R) - U(R_0) = \frac{1}{2} R_0^2 U''(R_0) \delta^2 = \frac{1}{2} C \delta^2 \quad \text{with } C = \frac{(n-1) q^2 \ln 2}{R_0}$$


---


### Bài 20: Trung bình thời gian năng lượng chuỗi 1D
1. Động năng $T = \sum_s \frac{1}{2} M \dot{u}_s^2$, thế năng $V = \sum_s \frac{1}{2} C (u_{s+1} - u_s)^2 \implies E = \sum_s [\frac{1}{2} M \dot{u}_s^2 + \frac{1}{2} C (u_{s+1} - u_s)^2]$.
2. Với $u_s(t) = u \cos(sKa - \omega t)$:
   * $\langle T \rangle_t = \frac{1}{4} M u^2 \omega^2$.
   * $\langle V \rangle_t = C u^2 \sin^2(Ka/2) = \frac{1}{4} M u^2 \omega^2$ (do $\omega^2 = \frac{4C}{M}\sin^2(Ka/2)$).
   $$\implies \langle E_{\text{atom}} \rangle_t = \langle T \rangle_t + \langle V \rangle_t = \frac{1}{2} M u^2 \omega^2$$


---


### Bài 21: Phương trình sóng đàn hồi liên tục trong giới hạn bước sóng dài
Khai triển Taylor $u_{s\pm 1} = u(x \pm a) \approx u(x) \pm a \frac{\partial u}{\partial x} + \frac{a^2}{2}\frac{\partial^2 u}{\partial x^2}$:
$$u_{s+1} + u_{s-1} - 2u_s = a^2 \frac{\partial^2 u}{\partial x^2}$$
Thay vào $M \ddot{u}_s = C(u_{s+1}+u_{s-1}-2u_s)$:
$$M \frac{\partial^2 u}{\partial t^2} = C a^2 \frac{\partial^2 u}{\partial x^2} \implies \frac{\partial^2 u}{\partial t^2} = v^2 \frac{\partial^2 u}{\partial x^2} \quad \text{with } v = a\sqrt{\frac{C}{M}}$$


---


### Bài 22: Chuỗi 1D với hằng số lực luân phiên $C$ và $10C$
Phương trình tán sắc cho hai phân mạng cùng khối lượng $M$:
$$M^2 \omega^4 - 2(C_1+C_2) M \omega^2 + 4 C_1 C_2 \sin^2(Ka/2) = 0 \quad (C_1=C, C_2=10C)$$
$$M^2 \omega^4 - 22 C M \omega^2 + 40 C^2 \sin^2(Ka/2) = 0$$
* Tại $K = 0$: $\omega_- = 0$, $\omega_+ = \sqrt{\frac{22 C}{M}}$.
* Tại $K = \pi/a$ ($\sin^2(\pi/2)=1$): $\omega^2 = \frac{C}{M}(11 \pm \sqrt{81}) = \frac{C}{M}(11 \pm 9) \implies \omega_- = \sqrt{\frac{2C}{M}}$, $\omega_+ = \sqrt{\frac{20C}{M}}$.


---


### Bài 23: Tỷ số biên độ dao động tại biên vùng Brillouin
Tại biên vùng Brillouin $K_{max} = \pi/a$:
* Nhánh âm học ($\omega^2 = 2C/M_1$): Thay vào phương trình dao động thu được $v = 0 \implies$ Phân mạng $M_2$ đứng yên, phân mạng $M_1$ dao động.
* Nhánh quang học ($\omega^2 = 2C/M_2$): Thay vào phương trình thu được $u = 0 \implies$ Phân mạng $M_1$ đứng yên, phân mạng $M_2$ dao động.


---


### Bài 24: Mật độ trạng thái phonon 1D
Tán sắc $\omega(K) = \omega_m \sin(Ka/2) \implies \frac{d\omega}{dK} = \frac{a}{2} \omega_m \cos(Ka/2) = \frac{a}{2} \sqrt{\omega_m^2 - \omega^2}$.
$$D(\omega) = \frac{L}{\pi} \frac{dK}{d\omega} = \frac{N a}{\pi} \frac{1}{\frac{a}{2}\sqrt{\omega_m^2 - \omega^2}} = \frac{2 N}{\pi \sqrt{\omega_m^2 - \omega^2}}$$


---


### Bài 25: Mạng vuông 2D — Mật độ trạng thái và Nhiệt dung Debye
1. Trong 2D giới hạn bước sóng dài $\omega = v K$:
   $$N(K) = 2 \times \frac{\pi K^2}{(2\pi/L)^2} = \frac{A K^2}{2\pi} = \frac{A \omega^2}{2\pi v^2} \implies D(\omega) = \frac{dN}{d\omega} = \frac{A \omega}{\pi v^2}$$
2. Nhiệt dung Debye 2D ở nhiệt độ rất thấp:
   $$U = \int_0^{\omega_D} \hbar\omega D(\omega) \langle n(\omega) \rangle d\omega \propto T^3 \int_0^\infty \frac{x^2 dx}{e^x - 1} \implies C_v = \frac{\partial U}{\partial T} \propto T^2$$


---


### Bài 26: Mật độ trạng thái nhánh phonon quang 3D
Tán sắc $\omega(k) = \omega_0 - A k^2 \implies k = \sqrt{\frac{\omega_0 - \omega}{A}}$ với $\omega \le \omega_0$.
$$\frac{d\omega}{dk} = -2A k = -2A \sqrt{\frac{\omega_0 - \omega}{A}} = -2 \sqrt{A(\omega_0 - \omega)}$$
Mật độ trạng thái 3D:
$$D(\omega) = \frac{V k^2}{2\pi^2} \frac{dk}{d\omega} = \frac{V \frac{\omega_0 - \omega}{A}}{2\pi^2 2\sqrt{A(\omega_0 - \omega)}} = \frac{V}{4\pi^2 A^{3/2}} (\omega_0 - \omega)^{1/2} \quad (\text{for } \omega \le \omega_0)$$


---


### Bài 27: Động năng trung bình electron 3D ở 0K
$$E_{tot} = \int_0^{\epsilon_F} \epsilon D(\epsilon) d\epsilon = \int_0^{\epsilon_F} \epsilon \left( C \epsilon^{1/2} \right) d\epsilon = \frac{2}{5} C \epsilon_F^{5/2}$$
Số hạt $N = \int_0^{\epsilon_F} D(\epsilon) d\epsilon = \frac{2}{3} C \epsilon_F^{3/2} \implies C = \frac{3N}{2\epsilon_F^{3/2}}$.
$$\bar{\epsilon} = \frac{E_{tot}}{N} = \frac{3}{5} \epsilon_F \implies E_{tot} = \frac{3}{5} N \epsilon_F$$


---


### Bài 28: Áp suất $P$ và Độ đàn hồi khối $B$ của khí electron Fermi ở 0K
1. Áp suất $P = -\frac{d E_{tot}}{d V}$. Vì $E_{tot} = \frac{3}{5} N \epsilon_F \propto V^{-2/3}$:
   $$P = -\frac{d}{dV} (C' V^{-2/3}) = \frac{2}{3} \frac{E_{tot}}{V} = \frac{2}{5} n \epsilon_F$$
2. Độ đàn hồi khối $B = -V \frac{dP}{dV}$. Vì $P \propto V^{-5/3} \implies \frac{dP}{dV} = -\frac{5}{3}\frac{P}{V}$:
   $$B = -V \left(-\frac{5}{3}\frac{P}{V}\right) = \frac{5}{3} P = \frac{2}{3} n \epsilon_F$$


---


### Bài 29: Khí electron 2D — Mật độ trạng thái và Thế hóa $\mu(T)$
1. Số trạng thái trong hình tròn bán kính $k$: $N = 2 \times \frac{\pi k^2}{(2\pi/L)^2} = \frac{A m \epsilon}{\pi \hbar^2} \implies D(\epsilon) = \frac{dN}{d\epsilon} = \frac{m A}{\pi \hbar^2}$ (hằng số không phụ thuộc $\epsilon$).
2. Nồng độ hạt $n = N/A = \int_0^\infty \frac{m}{\pi \hbar^2} \frac{d\epsilon}{e^{(\epsilon - \mu)/k_B T} + 1} = \frac{m k_B T}{\pi \hbar^2} \ln(1 + e^{\mu/k_B T})$.
   Vì $\epsilon_F = \frac{\pi \hbar^2 n}{m} \implies \frac{\epsilon_F}{k_B T} = \ln(1 + e^{\mu/k_B T}) \implies 1 + e^{\mu/k_B T} = e^{\epsilon_F / k_B T}$.
   $$\implies \mu(T) = k_B T \ln\left( e^{\epsilon_F / k_B T} - 1 \right)$$


---


### Bài 30: Thông số Fermi của Na và Cu
1. **Natri (Na - BCC, $a = 4,23\text{ Å}$, 2 nguyên tử/ô cơ sở, hóa trị 1)**:
   * Nồng độ $n_{\text{Na}} = 2/a^3 = 2,65 \times 10^{28}\text{ m}^{-3}$.
   * $k_F = (3\pi^2 n)^{1/3} = 9,22 \times 10^9\text{ m}^{-1} = 0,922\text{ Å}^{-1}$.
   * $\epsilon_F = \frac{\hbar^2 k_F^2}{2m_e} = 5,17 \times 10^{-19}\text{ J} = 3,23\text{ eV}$.
   * $v_F = \frac{\hbar k_F}{m_e} = 1,07 \times 10^6\text{ m/s}$.
   * $T_F = \epsilon_F / k_B = 37460\text{ K}$.
2. **Đồng (Cu - FCC, $a = 3,61\text{ Å}$, 4 nguyên tử/ô cơ sở, hóa trị 1)**:
   * Nồng độ $n_{\text{Cu}} = 4/a^3 = 8,47 \times 10^{28}\text{ m}^{-3}$.
   * $k_F = 1,36 \times 10^{10}\text{ m}^{-1} = 1,36\text{ Å}^{-1}$.
   * $\epsilon_F = 1,12 \times 10^{-18}\text{ J} = 7,03\text{ eV}$.
   * $v_F = 1,57 \times 10^6\text{ m/s}$.
   * $T_F = 81500\text{ K}$.


---


### Bài 31: Chứng minh độ dẫn điện Drude $\sigma = \frac{n e^2 \tau}{m}$
Phương trình chuyển động của electron trong điện trường $\mathbf{E}$:
$$m \left( \frac{d\mathbf{v}}{dt} + \frac{\mathbf{v}}{\tau} \right) = -e \mathbf{E}$$
Ở trạng thái dừng ($d\mathbf{v}/dt = 0$): $\mathbf{v}_{drift} = -\frac{e \tau}{m} \mathbf{E}$.
Mật độ dòng điện $\mathbf{j} = -n e \mathbf{v}_{drift} = \frac{n e^2 \tau}{m} \mathbf{E}$.
So sánh với định luật Ohm dạng vi phân $\mathbf{j} = \sigma \mathbf{E} \implies \sigma = \frac{n e^2 \tau}{m}$.


---


### Bài 32: Tính thời gian hồi phục $\tau$ của kim loại Cu
* Độ dẫn điện $\sigma = 5,93 \times 10^7\ \Omega^{-1}\text{m}^{-1}$.
* Nồng độ electron $n = \frac{\rho N_A}{M} = \frac{8960 \times 6,022 \times 10^{23}}{0,0635} = 8,49 \times 10^{28}\text{ m}^{-3}$.
* Thời gian hồi phục $\tau$:
  $$\tau = \frac{m_e \sigma}{n e^2} = \frac{9,11 \times 10^{-31} \times 5,93 \times 10^7}{8,49 \times 10^{28} \times (1,602 \times 10^{-19})^2} \approx 2,48 \times 10^{-14}\text{ s} = 24,8\text{ fs}$$


---


### Bài 33: Độ dẫn điện xoay chiều Drude $\sigma(\omega)$
Phương trình chuyển động trong điện trường xoay chiều $\mathbf{E}(t) = \mathbf{E}_0 e^{-i\omega t}$:
$$m \left( -i\omega + \frac{1}{\tau} \right) \mathbf{v} = -e \mathbf{E} \implies \mathbf{v} = \frac{-e \tau}{m(1 - i\omega\tau)} \mathbf{E}$$
Mật độ dòng điện $\mathbf{j} = -n e \mathbf{v} = \frac{n e^2 \tau}{m(1 - i\omega\tau)} \mathbf{E} = \sigma(\omega) \mathbf{E}$.
Suy ra biểu thức độ dẫn điện xoay chiều:
$$\sigma(\omega) = \frac{\sigma_0}{1 - i\omega\tau} \quad \text{with } \sigma_0 = \frac{n e^2 \tau}{m}$$
