---
title: "Bộ đáp án và lời giải chi tiết bài tập Vật lý chất rắn"
date: "2026-12-18"
description: "Lời giải chi tiết toàn bộ 33 bài tập tính toán và chứng minh trong đề cương môn Vật lý chất rắn."
tags: ["Physics", "Raman", "Python"]
lang: "vi"
draft: false
---

## BỘ ĐÁP ÁN VÀ LỜI GIẢI CHI TIẾT TẤT CẢ BÀI TẬP ĐỀ CƯƠNG VẬT LÝ CHẤT RẮN


Tài liệu này cung cấp lời giải toán - lý hoàn chỉnh, tỉ mỉ và chuẩn hóa chuyên ngành cho toàn bộ 33 bài tập tính toán và chứng minh trong đề cương ôn tập môn Vật lý chất rắn. Toàn bộ các biến đổi đại số, phương trình vi phân, phép tích phân và mô hình vật lý đều được trình bày bằng ký hiệu LaTeX tiêu chuẩn.


---


## 1. Cấu trúc tinh thể & Hình học mạng tinh thể


### Bài 1: Chứng minh tính bất khả thi của trục đối xứng quay bậc 5 trong tinh thể

Để chứng minh trong tinh thể không tồn tại trục đối xứng quay bậc 5 mà chỉ có thể có các trục đối xứng bậc 1, 2, 3, 4, 6, ta xét sự tương thích giữa đối xứng quay và đối xứng tịnh tiến mạng.


Giả sử mạng tinh thể có trục đối xứng quay bậc $n$ vuông góc với mặt phẳng chứa hai nút mạng $A$ và $B$ cách nhau một khoảng đúng bằng hằng số mạng $a$ (khoảng cách tịnh tiến ngắn nhất theo phương đó). 
1. Thực hiện phép quay quanh nút $B$ một góc $\alpha = \frac{2\pi}{n}$ theo chiều kim đồng hồ, nút $A$ biến thành nút mạng $A'$.
2. Thực hiện phép quay quanh nút $A$ một góc $\alpha = \frac{2\pi}{n}$ ngược chiều kim đồng hồ, nút $B$ biến thành nút mạng $B'$.


Do tính chất đối xứng của mạng tinh thể, $A'$ và $B'$ cũng phải là các nút mạng. Vectơ $\vec{B'A'}$ song song với đường thẳng $AB$, và độ dài của đoạn thẳng $B'A'$ phải là một bội số nguyên của hằng số mạng $a$:

$$B'A' = m a \quad (m \in \mathbb{Z})$$


Từ hình học của phép quay, độ dài $B'A'$ được tính bằng:
$$B'A' = a + 2a \sin\left(\alpha - \frac{\pi}{2}\right) = a - 2a \cos\alpha$$


Cho hai biểu thức bằng nhau:

$$a(1 - 2\cos\alpha) = m a \implies \cos\alpha = \frac{1 - m}{2}$$


Đặt $M = 1 - m \in \mathbb{Z}$, ta có điều kiện cho góc quay $\alpha$:
$$\cos\alpha = \frac{M}{2}$$


Vì giá trị của hàm cosin luôn nằm trong đoạn $[-1, 1]$, ta suy ra $M$ chỉ có thể nhận các giá trị nguyên $M \in \{-2, -1, 0, 1, 2\}$. Lập bảng biến thiên tương ứng:


| $M$ | $\cos\alpha$ | Góc quay $\alpha$ | Bậc đối xứng quay $n = \frac{2\pi}{\alpha}$ |
| :---: | :---: | :---: | :---: |
| $2$ | $1$ | $0$ hoặc $2\pi$ | $1$ |
| $1$ | $1/2$ | $\pi/3 = 60^\circ$ | $6$ |
| $0$ | $0$ | $\pi/2 = 90^\circ$ | $4$ |
| $-1$ | $-1/2$ | $2\pi/3 = 120^\circ$ | $3$ |
| $-2$ | $-1$ | $\pi = 180^\circ$ | $2$ |


Đối với trục đối xứng bậc 5, góc quay cần thiết là $\alpha = \frac{2\pi}{5} = 72^\circ$, cho giá trị $\cos(72^\circ) = \frac{\sqrt{5}-1}{4} \approx 0,3090$. Giá trị này không thuộc tập hợp $\left\{-1, -\frac{1}{2}, 0, \frac{1}{2}, 1\right\}$. Do đó, **không tồn tại trục đối xứng quay bậc 5 trong tinh thể**.


---


### Bài 2: Tính hệ số xếp chặt ô cơ sở (Atomic Packing Factor) của BCC và FCC

Hệ số xếp chặt $\eta$ được xác định bởi tỉ số giữa tổng thể tích chiếm chỗ bởi các quả cầu nguyên tử cứng trong ô cơ sở và thể tích của ô cơ sở đó:

$$\eta = \frac{N_{atom} \cdot V_{atom}}{V_{cell}}$$


#### 1. Mạng lập phương tâm khối (BCC)
* **Số nguyên tử trong một ô cơ sở quy ước**:
  $$N_{BCC} = 8 \times \frac{1}{8} \text{ (at vertices)} + 1 \text{ (at center)} = 2 \text{ atoms}$$
* **Mối liên hệ giữa bán kính nguyên tử $R$ và hằng số mạng $a$**: Các nguyên tử chạm nhau dọc theo đường chéo chính của hình lập phương (độ dài $a\sqrt{3}$):
  $$4R = a\sqrt{3} \implies R = \frac{a\sqrt{3}}{4}$$
* **Hệ số xếp chặt**:
  $$\eta_{BCC} = \frac{2 \times \left(\frac{4}{3}\pi R^3\right)}{a^3} = \frac{8\pi}{3 a^3} \left(\frac{a\sqrt{3}}{4}\right)^3 = \frac{\pi \sqrt{3}}{8} \approx 0,6802 \quad (68,02\%)$$


#### 2. Mạng lập phương tâm mặt (FCC)

* **Số nguyên tử trong một ô cơ sở quy ước**:

  $$N_{FCC} = 8 \times \frac{1}{8} \text{ (at vertices)} + 6 \times \frac{1}{2} \text{ (at face centers)} = 4 \text{ atoms}$$

* **Mối liên hệ giữa bán kính nguyên tử $R$ và hằng số mạng $a$**: Các nguyên tử chạm nhau dọc theo đường chéo của mặt hình lập phương (độ dài $a\sqrt{2}$):

  $$4R = a\sqrt{2} \implies R = \frac{a\sqrt{2}}{4}$$

* **Hệ số xếp chặt**:

  $$\eta_{FCC} = \frac{4 \times \left(\frac{4}{3}\pi R^3\right)}{a^3} = \frac{16\pi}{3 a^3} \left(\frac{a\sqrt{2}}{4}\right)^3 = \frac{\pi \sqrt{2}}{6} \approx 0,7405 \quad (74,05\%)$$


---


### Bài 3: Tính hằng số mạng của tinh thể Muối ăn (NaCl)

Tinh thể NaCl có cấu trúc lập phương tâm mặt (FCC) với cơ sở 2 ion ($\text{Na}^+$ và $\text{Cl}^-$). Một ô cơ sở quy ước hình lập phương cạnh $a$ chứa $Z = 4$ phân tử NaCl.


Khối lượng của một ô cơ sở quy ước được tính theo công thức:
$$m_{cell} = \frac{Z \cdot M_{NaCl}}{N_A}$$


Trong đó:

* $M_{NaCl} = M_{Na} + M_{Cl} = 22,99 + 35,45 = 58,44 \text{ g/mol} = 0,05844 \text{ kg/mol}$

* $N_A = 6,022 \times 10^{23} \text{ mol}^{-1}$

* Khối lượng riêng $\rho = 2,16 \text{ g/cm}^3 = 2160 \text{ kg/m}^3$


Mặt khác, khối lượng riêng của tinh thể bằng tỉ số khối lượng ô cơ sở và thể tích ô cơ sở $V_{cell} = a^3$:
$$\rho = \frac{m_{cell}}{a^3} = \frac{Z \cdot M_{NaCl}}{N_A \cdot a^3}$$


Rút ra hằng số mạng $a$:

$$a = \left( \frac{Z \cdot M_{NaCl}}{\rho \cdot N_A} \right)^{1/3}$$


Thay các giá trị số vào biểu thức:
$$a = \left( \frac{4 \times 0,05844}{2160 \times 6,022 \times 10^{23}} \right)^{1/3} = \left( 1,796 \times 10^{-28} \right)^{1/3} \approx 5,64 \times 10^{-10} \text{ m} = 5,64 \text{ \AA}$$


---


### Bài 4: Xác định chỉ số Miller của mặt (100) và (110) FCC trong ô nguyên tố
Các vectơ cơ sở của ô nguyên tố mạng FCC liên hệ với các trục quy ước $\hat{x}, \hat{y}, \hat{z}$ qua:
$$\vec{a}_1 = \frac{a}{2}(\hat{y} + \hat{z}), \quad \vec{a}_2 = \frac{a}{2}(\hat{z} + \hat{x}), \quad \vec{a}_3 = \frac{a}{2}(\hat{x} + \hat{y})$$


Phương trình tổng quát của một mặt phẳng theo tọa độ nguyên tố $(x_1, x_2, x_3)$ thỏa mãn $\vec{r} = x_1 \vec{a}_1 + x_2 \vec{a}_2 + x_3 \vec{a}_3$. Khi đó tọa độ Decartes là:

$$x = \frac{a}{2}(x_2 + x_3), \quad y = \frac{a}{2}(x_1 + x_3), \quad z = \frac{a}{2}(x_1 + x_2)$$


#### 1. Đối với mặt phẳng (100) quy ước
Phương trình mặt phẳng trong tọa độ quy ước là $x = a$ (hoặc $x/a = 1$).
Thay biểu thức $x$ theo tọa độ nguyên tố:
$$\frac{a}{2}(x_2 + x_3) = a \implies x_2 + x_3 = 2$$


Giao điểm của mặt phẳng này với các trục nguyên tố thu được bằng cách đặt lần lượt hai tọa độ bằng $0$:

* Cắt trục $\vec{a}_1$: $x_2 = 0, x_3 = 0 \implies 0 = 2$ (không có giao điểm, cắt tại $\infty$)

* Cắt trục $\vec{a}_2$: $x_1 = 0, x_3 = 0 \implies x_2 = 2$

* Cắt trục $\vec{a}_3$: $x_1 = 0, x_2 = 0 \implies x_3 = 2$


Các đoạn cắt trên ba trục nguyên tố là $(\infty, 2, 2)$. Lấy nghịch đảo và quy đồng mẫu số nguyên tối giản:
$$\left( \frac{1}{\infty}, \frac{1}{2}, \frac{1}{2} \right) = \left( 0, \frac{1}{2}, \frac{1}{2} \right) \xrightarrow{\times 2} (011)_{prim}$$


#### 2. Đối với mặt phẳng (110) quy ước

Phương trình mặt phẳng trong tọa độ quy ước là $x + y = a$.

Thay $x$ và $y$ theo tọa độ nguyên tố:

$$\frac{a}{2}(x_2 + x_3) + \frac{a}{2}(x_1 + x_3) = a \implies x_1 + x_2 + 2x_3 = 2$$


Tìm giao điểm với các trục nguyên tố:
* Cắt trục $\vec{a}_1$: $x_2 = x_3 = 0 \implies x_1 = 2$
* Cắt trục $\vec{a}_2$: $x_1 = x_3 = 0 \implies x_2 = 2$
* Cắt trục $\vec{a}_3$: $x_1 = x_2 = 0 \implies x_3 = 1$


Các đoạn cắt là $(2, 2, 1)$. Lấy nghịch đảo và quy đồng:

$$\left( \frac{1}{2}, \frac{1}{2}, \frac{1}{1} \right) \xrightarrow{\times 2} (112)_{prim}$$


---


### Bài 5: Chứng minh tỉ số $c/a = \sqrt{8/3}$ trong tinh thể Lục giác xếp chặt (HCP)

Trong cấu trúc lục giác xếp chặt (HCP), các nguyên tử được xếp theo chu kỳ $ABAB\dots$. Lớp A gồm các nguyên tử tạo thành các tam giác đều cạnh $a$ ở mặt đáy. Lớp B nằm ở độ cao $c/2$ so với lớp đáy A, trong đó mỗi nguyên tử lớp B tiếp xúc trực tiếp với 3 nguyên tử lớp A ngay bên dưới nó.


Tập hợp 3 nguyên tử lớp A và 1 nguyên tử lớp B tạo thành một hình tứ diện đều có tất cả các cạnh bằng $a$.
1. Gọi $h$ là chiều cao của nguyên tử lớp B so với đáy A, ta có $h = \frac{c}{2}$.
2. Gọi $r$ là khoảng cách từ tâm của tam giác đều đáy (bán kính đường tròn ngoại tiếp tam giác đều cạnh $a$) đến một đỉnh bất kỳ:
   $$r = \frac{a}{\sqrt{3}}$$


Áp dụng định lý Pitago cho tam giác vuông tạo bởi cạnh tứ diện $a$, bán kính $r$ và chiều cao $h$:

$$a^2 = r^2 + h^2$$


Thay các giá trị $r$ và $h$ vào phương trình:
$$a^2 = \left(\frac{a}{\sqrt{3}}\right)^2 + \left(\frac{c}{2}\right)^2 = \frac{a^2}{3} + \frac{c^2}{4}$$


Chuyển vế và biến đổi đại số:

$$\frac{c^2}{4} = a^2 - \frac{a^2}{3} = \frac{2}{3}a^2 \implies \frac{c^2}{a^2} = \frac{8}{3}$$


Lấy căn bậc hai hai vế:
$$\frac{c}{a} = \sqrt{\frac{8}{3}} \approx 1,633$$


---


### Bài 6: Tính góc liên kết tứ diện trong cấu trúc Kim cương
Mạng kim cương gồm hai mạng FCC lồng vào nhau, dịch chuyển tương đối một đoạn $\frac{a}{4}(\hat{x} + \hat{y} + \hat{z})$. Mỗi nguyên tử cacbon nằm ở tâm của một tứ diện đều và liên kết cộng hóa trị với 4 nguyên tử lân cận gần nhất đặt tại các đỉnh.


Đặt nguyên tử trung tâm tại gốc tọa độ $\vec{O}(0,0,0)$. Tọa độ của hai trong bốn nguyên tử lân cận là:

$$\vec{v}_1 = \frac{a}{4}(\hat{x} + \hat{y} + \hat{z}), \quad \vec{v}_2 = \frac{a}{4}(\hat{x} - \hat{y} - \hat{z})$$


Độ lớn của hai vectơ liên kết:
$$|\vec{v}_1| = |\vec{v}_2| = \frac{a}{4} \sqrt{1^2 + 1^2 + 1^2} = \frac{a\sqrt{3}}{4}$$


Tích vô hướng giữa hai vectơ $\vec{v}_1$ và $\vec{v}_2$:

$$\vec{v}_1 \cdot \vec{v}_2 = \left(\frac{a}{4}\right)^2 \left(1\cdot 1 + 1\cdot(-1) + 1\cdot(-1)\right) = -\left(\frac{a}{4}\right)^2$$


Góc liên kết $\theta$ giữa hai đường nối thỏa mãn:
$$\cos\theta = \frac{\vec{v}_1 \cdot \vec{v}_2}{|\vec{v}_1| |\vec{v}_2|} = \frac{-\left(\frac{a}{4}\right)^2}{\left(\frac{a\sqrt{3}}{4}\right)^2} = -\frac{1}{3}$$


Suy ra giá trị góc liên kết tứ diện:

$$\theta = \arccos\left(-\frac{1}{3}\right) \approx 109,47^\circ = 109^\circ 28'$$


---


### Bài 7: Chứng minh công thức thể tích ô cơ sở tổng quát từ các vectơ cơ sở

Thể tích ô cơ sở xây dựng từ 3 vectơ cơ sở bất kỳ $\vec{a}_1, \vec{a}_2, \vec{a}_3$ có độ dài tương ứng $a, b, c$ và các góc tạo bởi chúng là $\alpha = \angle(\vec{a}_2, \vec{a}_3)$, $\beta = \angle(\vec{a}_3, \vec{a}_1)$, $\gamma = \angle(\vec{a}_1, \vec{a}_2)$ được xác định qua tích hỗn hợp:

$$V = |\vec{a}_1 \cdot (\vec{a}_2 \times \vec{a}_3)|$$


Bình phương thể tích $V^2$ có thể viết dưới dạng định thức Gram của các tích vô hướng:
$$V^2 = \det \begin{pmatrix} \vec{a}_1 \cdot \vec{a}_1 & \vec{a}_1 \cdot \vec{a}_2 & \vec{a}_1 \cdot \vec{a}_3 \\ \vec{a}_2 \cdot \vec{a}_1 & \vec{a}_2 \cdot \vec{a}_2 & \vec{a}_2 \cdot \vec{a}_3 \\ \vec{a}_3 \cdot \vec{a}_1 & \vec{a}_3 \cdot \vec{a}_2 & \vec{a}_3 \cdot \vec{a}_3 \end{pmatrix}$$


Thay biểu thức tích vô hướng $\vec{a}_i \cdot \vec{a}_j$:

$$V^2 = \det \begin{pmatrix} a^2 & ab\cos\gamma & ac\cos\beta \\ ab\cos\gamma & b^2 & bc\cos\alpha \\ ac\cos\beta & bc\cos\alpha & c^2 \end{pmatrix}$$


Đặt nhân tử chung $a, b, c$ ra ngoài từng hàng và từng cột của định thức:
$$V^2 = a^2 b^2 c^2 \det \begin{pmatrix} 1 & \cos\gamma & \cos\beta \\ \cos\gamma & 1 & \cos\alpha \\ \cos\beta & \cos\alpha & 1 \end{pmatrix}$$


Khai triển định thức $3 \times 3$:

$$\det = 1(1 - \cos^2\alpha) - \cos\gamma(\cos\gamma - \cos\alpha\cos\beta) + \cos\beta(\cos\alpha\cos\gamma - \cos\beta)$$

$$= 1 - \cos^2\alpha - \cos^2\gamma + \cos\alpha\cos\beta\cos\gamma - \cos^2\beta + \cos\alpha\cos\beta\cos\gamma$$

$$= 1 - \cos^2\alpha - \cos^2\beta - \cos^2\gamma + 2\cos\alpha\cos\beta\cos\gamma$$


Lấy căn bậc hai hai vế thu được điều phải chứng minh:
$$V = a b c \sqrt{1 - \cos^2\alpha - \cos^2\beta - \cos^2\gamma + 2\cos\alpha\cos\beta\cos\gamma}$$


---


### Bài 8: Biểu diễn các góc của mạng đảo qua các góc của mạng thuận
Định nghĩa các vectơ cơ sở của mạng đảo:
$$\vec{b}_1 = 2\pi \frac{\vec{a}_2 \times \vec{a}_3}{V}, \quad \vec{b}_2 = 2\pi \frac{\vec{a}_3 \times \vec{a}_1}{V}, \quad \vec{b}_3 = 2\pi \frac{\vec{a}_1 \times \vec{a}_2}{V}$$


Gọi $\alpha^*$ là góc hợp bởi hai vectơ mạng đảo $\vec{b}_2$ và $\vec{b}_3$:

$$\cos\alpha^* = \frac{\vec{b}_2 \cdot \vec{b}_3}{b_2 b_3}$$


Thay công thức vectơ mạng đảo vào tử số:
$$\vec{b}_2 \cdot \vec{b}_3 = \frac{4\pi^2}{V^2} (\vec{a}_3 \times \vec{a}_1) \cdot (\vec{a}_1 \times \vec{a}_2)$$


Sử dụng đồng nhất thức vectơ $(\vec{A} \times \vec{B}) \cdot (\vec{C} \times \vec{D}) = (\vec{A}\cdot\vec{C})(\vec{B}\cdot\vec{D}) - (\vec{A}\cdot\vec{D})(\vec{B}\cdot\vec{C})$:

$$(\vec{a}_3 \times \vec{a}_1) \cdot (\vec{a}_1 \times \vec{a}_2) = (\vec{a}_3 \cdot \vec{a}_1)(\vec{a}_1 \cdot \vec{a}_2) - (\vec{a}_3 \cdot \vec{a}_2)(\vec{a}_1 \cdot \vec{a}_1)$$

$$= (ac\cos\beta)(ab\cos\gamma) - (bc\cos\alpha)(a^2) = a^2 b c (\cos\beta\cos\gamma - \cos\alpha)$$


Độ lớn của các vectơ mạng đảo:
$$b_2 = \frac{2\pi a c \sin\beta}{V}, \quad b_3 = \frac{2\pi a b \sin\gamma}{V} \implies b_2 b_3 = \frac{4\pi^2 a^2 b c \sin\beta \sin\gamma}{V^2}$$


Chia tử số cho mẫu số:

$$\cos\alpha^* = \frac{\frac{4\pi^2 a^2 b c}{V^2}(\cos\beta\cos\gamma - \cos\alpha)}{\frac{4\pi^2 a^2 b c}{V^2} \sin\beta \sin\gamma} = \frac{\cos\beta\cos\gamma - \cos\alpha}{\sin\beta\sin\gamma}$$


Hoàn toàn tương tự, ta thu được biểu thức cho các góc còn lại:
$$\cos\beta^* = \frac{\cos\gamma\cos\alpha - \cos\beta}{\sin\gamma\sin\alpha}, \quad \cos\gamma^* = \frac{\cos\alpha\cos\beta - \cos\gamma}{\sin\alpha\sin\beta}$$


---


### Bài 9: Chứng minh thể tích ô cơ sở mạng đảo $V^* = \frac{(2\pi)^3}{V}$
Thể tích ô cơ sở của mạng đảo $V^*$ được xác định bởi tích hỗn hợp:
$$V^* = |\vec{b}_1 \cdot (\vec{b}_2 \times \vec{b}_3)|$$


Thay biểu thức $\vec{b}_2 = \frac{2\pi}{V}(\vec{a}_3 \times \vec{a}_1)$ và $\vec{b}_3 = \frac{2\pi}{V}(\vec{a}_1 \times \vec{a}_2)$ vào tích vectơ:

$$\vec{b}_2 \times \vec{b}_3 = \frac{4\pi^2}{V^2} [(\vec{a}_3 \times \vec{a}_1) \times (\vec{a}_1 \times \vec{a}_2)]$$


Sử dụng công thức biến đổi tích cú pháp $\vec{X} \times (\vec{Y} \times \vec{Z}) = \vec{Y}(\vec{X}\cdot\vec{Z}) - \vec{Z}(\vec{X}\cdot\vec{Y})$ với $\vec{X} = \vec{a}_3 \times \vec{a}_1$:
$$(\vec{a}_3 \times \vec{a}_1) \times (\vec{a}_1 \times \vec{a}_2) = \vec{a}_1 [(\vec{a}_3 \times \vec{a}_1) \cdot \vec{a}_2] - \vec{a}_2 [(\vec{a}_3 \times \vec{a}_1) \cdot \vec{a}_1]$$


Vì $(\vec{a}_3 \times \vec{a}_1) \cdot \vec{a}_1 = 0$ và $(\vec{a}_3 \times \vec{a}_1) \cdot \vec{a}_2 = \vec{a}_1 \cdot (\vec{a}_2 \times \vec{a}_3) = V$, ta có:

$$\vec{b}_2 \times \vec{b}_3 = \frac{4\pi^2}{V^2} (V \vec{a}_1) = \frac{4\pi^2}{V} \vec{a}_1$$


Thực hiện tích vô hướng với $\vec{b}_1 = \frac{2\pi}{V}(\vec{a}_2 \times \vec{a}_3)$:
$$V^* = \vec{b}_1 \cdot (\vec{b}_2 \times \vec{b}_3) = \frac{2\pi}{V}(\vec{a}_2 \times \vec{a}_3) \cdot \frac{4\pi^2}{V} \vec{a}_1 = \frac{8\pi^3}{V^2} [\vec{a}_1 \cdot (\vec{a}_2 \times \vec{a}_3)] = \frac{8\pi^3}{V^2} \cdot V = \frac{8\pi^3}{V} = \frac{(2\pi)^3}{V}$$


---


### Bài 10: Tính các vectơ cơ sở mạng đảo của tinh thể Tứ giác
Hệ tinh thể tứ giác (tetragonal lattice) có các vectơ cơ sở mạng thuận vuông góc từng đôi một:
$$\vec{a}_1 = a\hat{i}, \quad \vec{a}_2 = a\hat{j}, \quad \vec{a}_3 = c\hat{k}$$


Thể tích ô cơ sở mạng thuận:

$$V = \vec{a}_1 \cdot (\vec{a}_2 \times \vec{a}_3) = a\hat{i} \cdot (ac \hat{i}) = a^2 c$$


Các vectơ cơ sở mạng đảo được tính trực tiếp:
$$\vec{b}_1 = 2\pi \frac{\vec{a}_2 \times \vec{a}_3}{V} = 2\pi \frac{a c \hat{i}}{a^2 c} = \frac{2\pi}{a}\hat{i}$$
$$\vec{b}_2 = 2\pi \frac{\vec{a}_3 \times \vec{a}_1}{V} = 2\pi \frac{a c \hat{j}}{a^2 c} = \frac{2\pi}{a}\hat{j}$$
$$\vec{b}_3 = 2\pi \frac{\vec{a}_1 \times \vec{a}_2}{V} = 2\pi \frac{a^2 \hat{k}}{a^2 c} = \frac{2\pi}{c}\hat{k}$$


---


## 2. Nhiễu xạ tia X & Mạng đảo


### Bài 11: Tính số vạch nhiễu xạ tia X tối đa của tinh thể Lập phương đơn giản

Điều kiện nhiễu xạ Bragg:

$$2 d_{hkl} \sin\theta = \lambda \implies \sin\theta = \frac{\lambda}{2 d_{hkl}}$$


Đối với tinh thể lập phương đơn giản (SC) có hằng số mạng $a$, khoảng cách giữa các mặt mạng $(hkl)$ là:
$$d_{hkl} = \frac{a}{\sqrt{h^2 + k^2 + l^2}}$$


Thay $d_{hkl}$ vào công thức Bragg:

$$\sin\theta = \frac{\lambda \sqrt{h^2 + k^2 + l^2}}{2a}$$


Vì góc nhiễu xạ vật lý thỏa mãn $\sin\theta \le 1$, ta có giới hạn cho các chỉ số Miller $(h,k,l)$:
$$\sqrt{h^2 + k^2 + l^2} \le \frac{2a}{\lambda} \implies h^2 + k^2 + l^2 \le \left(\frac{2a}{\lambda}\right)^2$$


Theo bài ra: $a = 3 \times 10^{-8} \text{ cm}$, $\lambda = 1,5 \times 10^{-8} \text{ cm}$.

$$\left(\frac{2a}{\lambda}\right)^2 = \left(\frac{2 \times 3 \times 10^{-8}}{1,5 \times 10^{-8}}\right)^2 = 4^2 = 16$$


Do đó, các chỉ số $(h,k,l)$ phải thỏa mãn tổng bình phương $N = h^2 + k^2 + l^2 \le 16$.
Liệt kê các số nguyên dương $N \le 16$ có thể biểu diễn thành tổng 3 bình phương số nguyên:
* $N = 1$: $(100)$
* $N = 2$: $(110)$
* $N = 3$: $(111)$
* $N = 4$: $(200)$
* $N = 5$: $(210)$
* $N = 6$: $(211)$
* $N = 7$: Không tồn tại tổng $h^2+k^2+l^2 = 7$ (dạng $8m+7$)
* $N = 8$: $(220)$
* $N = 9$: $(300), (221)$
* $N = 10$: $(310)$
* $N = 11$: $(311)$
* $N = 12$: $(222)$
* $N = 13$: $(320)$
* $N = 14$: $(321)$
* $N = 15$: Không tồn tại tổng $h^2+k^2+l^2 = 15$
* $N = 16$: $(400)$


Có tất cả **14 giá trị $N$ phân biệt** (ứng với 14 góc $\theta$ nhiễu xạ khác nhau). Như vậy, trên phim ghi ảnh nhiễu xạ có thể xuất hiện tối đa **14 vạch nhiễu xạ**.


---


### Bài 12: Tính các đặc trưng mạng đảo và BZ1 cho tinh thể Lục giác

Chọn hệ trục tọa độ Decartes sao cho các vectơ mạng thuận có dạng:

$$\vec{a}_1 = a\hat{i}, \quad \vec{a}_2 = -\frac{a}{2}\hat{i} + \frac{a\sqrt{3}}{2}\hat{j}, \quad \vec{a}_3 = c\hat{k}$$


#### 1. Thể tích ô cơ sở
$$V = \vec{a}_1 \cdot (\vec{a}_2 \times \vec{a}_3) = a\hat{i} \cdot \left( \frac{a\sqrt{3}}{2}c \hat{i} + \frac{ac}{2}\hat{j} \right) = \frac{\sqrt{3}}{2} a^2 c$$


#### 2. Các vectơ cơ sở của mạng đảo

$$\vec{b}_1 = 2\pi \frac{\vec{a}_2 \times \vec{a}_3}{V} = \frac{2\pi}{\frac{\sqrt{3}}{2}a^2 c} \left( \frac{a\sqrt{3}}{2}c \hat{i} + \frac{ac}{2}\hat{j} \right) = \frac{2\pi}{a}\hat{i} + \frac{2\pi}{a\sqrt{3}}\hat{j}$$

$$\vec{b}_2 = 2\pi \frac{\vec{a}_3 \times \vec{a}_1}{V} = \frac{2\pi}{\frac{\sqrt{3}}{2}a^2 c} (ac \hat{j}) = \frac{4\pi}{a\sqrt{3}}\hat{j}$$

$$\vec{b}_3 = 2\pi \frac{\vec{a}_1 \times \vec{a}_2}{V} = \frac{2\pi}{\frac{\sqrt{3}}{2}a^2 c} \left( \frac{a^2 \sqrt{3}}{2}\hat{k} \right) = \frac{2\pi}{c}\hat{k}$$


#### 3. Mô tả vùng Brillouin thứ nhất (BZ1)
Mạng đảo của mạng lục giác thuận cũng là một mạng lục giác nhưng quay một góc $30^\circ$ trong mặt phẳng $xy$. Vùng Brillouin thứ nhất thu được bằng cách dựng các mặt phẳng trung trực của các vectơ mạng đảo ngắn nhất. BZ1 là một **lăng trụ lục giác đều** có mặt đáy vuông góc với trục $c^*$ (chiều cao $2\pi/c$) và khoảng cách từ tâm đến các mặt bên là $2\pi/(a\sqrt{3})$.


---


### Bài 13: Chứng minh tính chất của Vectơ mạng đảo $\vec{G}$
Xét vectơ mạng đảo $\vec{G} = h\vec{b}_1 + k\vec{b}_2 + l\vec{b}_3$ và họ mặt phẳng tinh thể $(hkl)$.


#### 1. Chứng minh $\vec{G}$ vuông góc với mặt phẳng $(hkl)$

Mặt phẳng $(hkl)$ cắt ba trục cơ sở $\vec{a}_1, \vec{a}_2, \vec{a}_3$ tại ba điểm $A, B, C$ có tọa độ vectơ:

$$\vec{OA} = \frac{\vec{a}_1}{h}, \quad \vec{OB} = \frac{\vec{a}_2}{k}, \quad \vec{OC} = \frac{\vec{a}_3}{l}$$


Vectơ $\vec{AB}$ nằm hoàn toàn trên mặt phẳng $(hkl)$:
$$\vec{AB} = \vec{OB} - \vec{OA} = \frac{\vec{a}_2}{k} - \frac{\vec{a}_1}{h}$$


Tính tích vô hướng $\vec{G} \cdot \vec{AB}$:

$$\vec{G} \cdot \vec{AB} = (h\vec{b}_1 + k\vec{b}_2 + l\vec{b}_3) \cdot \left( \frac{\vec{a}_2}{k} - \frac{\vec{a}_1}{h} \right)$$

$$= \frac{k}{k} (\vec{b}_2 \cdot \vec{a}_2) - \frac{h}{h} (\vec{b}_1 \cdot \vec{a}_1) = 2\pi - 2\pi = 0$$


Tương tự, xét vectơ $\vec{AC} = \frac{\vec{a}_3}{l} - \frac{\vec{a}_1}{h}$:
$$\vec{G} \cdot \vec{AC} = 0$$


Vì $\vec{G}$ vuông góc với hai vectơ không cùng phương $\vec{AB}$ và $\vec{AC}$ nằm trong mặt phẳng $(hkl)$, nên **$\vec{G}$ vuông góc với mặt phẳng $(hkl)$**.


#### 2. Chứng minh khoảng cách giữa hai mặt phẳng song song liên tiếp $d_{hkl} = \frac{2\pi}{|\vec{G}|}$
Khoảng cách $d_{hkl}$ từ gốc tọa độ $O$ đến mặt phẳng $(hkl)$ bằng độ dài hình chiếu của vectơ $\vec{OA}$ lên vectơ đơn vị pháp tuyến $\hat{n} = \frac{\vec{G}}{|\vec{G}|}$:
$$d_{hkl} = |\vec{OA} \cdot \hat{n}| = \left| \frac{\vec{a}_1}{h} \cdot \frac{\vec{G}}{|\vec{G}|} \right|$$
$$= \frac{\vec{a}_1 \cdot (h\vec{b}_1 + k\vec{b}_2 + l\vec{b}_3)}{h |\vec{G}|} = \frac{h (\vec{a}_1 \cdot \vec{b}_1)}{h |\vec{G}|} = \frac{2\pi}{|\vec{G}|}$$


---


### Bài 14: Khảo sát nhân tố cấu trúc (Structure Factor) của Tinh thể Kim cương
Cấu trúc kim cương là mạng FCC với cơ sở 2 nguyên tử cacbon tại các vị trí:
$$\vec{r}_1 = (0,0,0), \quad \vec{r}_2 = \frac{a}{4}(\hat{x} + \hat{y} + \hat{z})$$


Nhân tố cấu trúc tổng cộng được viết dưới dạng tích của nhân tố cấu trúc ô mạng FCC $S_{FCC}$ và nhân tố cơ sở $S_{basis}$:

$$S_G = S_{FCC} \cdot S_{basis}$$


1. **Nhân tố cấu trúc mạng FCC**:
   $$S_{FCC} = 1 + e^{i\pi(h+k)} + e^{i\pi(k+l)} + e^{i\pi(l+h)}$$
   * Nếu các chỉ số $h, k, l$ là **hỗn hợp** (vừa chẵn vừa lẻ) $\implies S_{FCC} = 0 \implies S_G = 0$.
   * Nếu các chỉ số $h, k, l$ **cùng chẵn hoặc cùng lẻ** $\implies S_{FCC} = 4$.


2. **Nhân tố cơ sở $S_{basis}$**:

   $$S_{basis} = f \left[ 1 + e^{i \vec{G} \cdot \vec{r}_2} \right] = f \left[ 1 + e^{i \frac{\pi}{2}(h + k + l)} \right]$$


Kết hợp hai điều kiện cho trường hợp $h, k, l$ cùng chẵn hoặc cùng lẻ ($S_{FCC} = 4$):
* **Trường hợp $h, k, l$ cùng lẻ**:
  $h + k + l$ là số lẻ, do đó $e^{i \frac{\pi}{2}(h+k+l)} = \pm i$.
  $$|S_{basis}|^2 = f^2 |1 \pm i|^2 = 2f^2 \implies |S_G|^2 = 16 \times 2f^2 = 32 f^2 \neq 0$$
  (Cho vạch nhiễu xạ mạnh, ví dụ: (111), (311)).


* **Trường hợp $h, k, l$ cùng chẵn**: $h + k + l = 2m$ (số chẵn).

  - Nếu $h + k + l = 4n$ (bội số của 4, ví dụ (220), (400)):

    $$e^{i \frac{\pi}{2}(4n)} = e^{i 2n\pi} = 1 \implies S_{basis} = 2f \implies |S_G| = 8f \implies |S_G|^2 = 64 f^2$$

  - Nếu $h + k + l = 4n + 2$ (ví dụ (200), (222)):

    $$e^{i \frac{\pi}{2}(4n+2)} = e^{i (2n+1)\pi} = -1 \implies S_{basis} = 1 - 1 = 0 \implies S_G = 0$$


**Kết luận**: Các vạch nhiễu xạ bị dập tắt ($S_G = 0$) khi các chỉ số $h,k,l$ hỗn hợp chẵn/lẻ HOẶC khi $h,k,l$ cùng chẵn nhưng tổng $h+k+l = 4n+2$.


---


## 3. Năng lượng liên kết & Thế tương tác tinh thể


### Bài 15: Tính năng lượng điểm không của tinh thể Helium 1D

Xét mô hình một chiều tinh thể Helium-4 bao gồm các nguyên tử bị giam giữ trong các ô có độ dài $L$. Do hiệu ứng lượng tử, nguyên tử ở trạng thái cơ bản có động năng điểm không khác $0$.


Hàm sóng của hạt tự do bị giam trong giếng thế 1D độ dài $L$ với điều kiện biên triệt tiêu tại hai biên $x=0$ và $x=L$:
$$\psi(x) = \sqrt{\frac{2}{L}} \sin\left(\frac{\pi x}{L}\right)$$


Vectơ sóng của trạng thái cơ bản:

$$k = \frac{\pi}{L}$$


Động năng điểm không (Zero-point kinetic energy) của mỗi nguyên tử được xác định bởi:
$$E_{zero} = \frac{\hbar^2 k^2}{2m} = \frac{\hbar^2 \pi^2}{2 m L^2}$$


---


### Bài 16: Tính năng lượng liên kết tinh thể $H_2$ mạng FCC dùng thế Lennard-Jones
Thế năng tương tác Lennard-Jones giữa hai phân tử $H_2$ cách nhau khoảng $r$:
$$\phi(r) = 4\epsilon \left[ \left(\frac{\sigma}{r}\right)^{12} - \left(\frac{\sigma}{r}\right)^6 \right]$$


Tổng thế năng của tinh thể FCC chứa $N$ phân tử $H_2$:

$$U_{tot} = \frac{1}{2} N (4\epsilon) \left[ A_{12} \left(\frac{\sigma}{R}\right)^{12} - A_6 \left(\frac{\sigma}{R}\right)^6 \right] = 2N\epsilon \left[ A_{12} \left(\frac{\sigma}{R}\right)^{12} - A_6 \left(\frac{\sigma}{R}\right)^6 \right]$$


Trong đó $R$ là khoảng cách giữa hai phân tử lân cận gần nhất, và các hằng số tổng mạng đối với FCC là:
$$A_{12} = 12,13188, \quad A_6 = 14,45392$$


Tìm khoảng cách cân bằng $R_0$ bằng cách giải phương trình $\left. \frac{dU_{tot}}{dR} \right|_{R_0} = 0$:

$$\frac{dU_{tot}}{dR} = 2N\epsilon \left[ -12 A_{12} \frac{\sigma^{12}}{R^{13}} + 6 A_6 \frac{\sigma^6}{R^7} \right] = 0 \implies \left(\frac{\sigma}{R_0}\right)^6 = \frac{A_6}{2 A_{12}}$$


Thay $\left(\frac{\sigma}{R_0}\right)^6$ trở lại biểu thức $U_{tot}$:
$$U(R_0) = 2N\epsilon \left[ A_{12} \left(\frac{A_6}{2 A_{12}}\right)^2 - A_6 \left(\frac{A_6}{2 A_{12}}\right) \right] = -N\epsilon \frac{A_6^2}{2 A_{12}}$$


Tính giá trị đại số cho $1 \text{ mol}$ $H_2$ ($N = N_A = 6,022 \times 10^{23}$):

* $\epsilon = 50 \times 10^{-16} \text{ erg} = 5 \times 10^{-22} \text{ J}$

* $\frac{A_6^2}{2 A_{12}} = \frac{(14,45392)^2}{2 \times 12,13188} \approx 8,610$


$$U_{calc} = - (6,022 \times 10^{23}) \times (5 \times 10^{-22} \text{ J}) \times 8,610 \approx -2592 \text{ J/mol} = -2,592 \text{ kJ/mol}$$


**Nhận xét**: Năng lượng liên kết tính toán lý thuyết tĩnh ($2,592 \text{ kJ/mol}$) lớn hơn nhiều so với giá trị thực nghiệm ($0,751 \text{ kJ/mol}$). Sự sai lệch này là do các phân tử $H_2$ rất nhẹ có động năng điểm không lượng tử đáng kể, làm giãn hằng số mạng và giảm đáng kể năng lượng liên kết thực tế.


---


### Bài 17: Chứng minh điều kiện $m > n$ trong thế năng cặp Mie/Lennard-Jones

Thế năng tương tác giữa hai nguyên tử được biểu diễn tổng quát theo thế Mie:

$$U(r) = -\frac{a}{r^n} + \frac{b}{r^m} \quad (a > 0, b > 0, m, n > 0)$$


Lực tương tác giữa hai nguyên tử:
$$F(r) = -\frac{dU}{dr} = -\frac{n a}{r^{n+1}} + \frac{m b}{r^{m+1}}$$


Tại vị trí cân bằng $r = r_0$, lực tương tác bằng $0$:

$$F(r_0) = 0 \implies \frac{n a}{r_0^{n+1}} = \frac{m b}{r_0^{m+1}} \implies r_0^{m-n} = \frac{m b}{n a}$$


Để trạng thái cân bằng tại $r_0$ là cân bằng bền, thế năng $U(r)$ phải đạt cực tiểu tại $r_0$, nghĩa là đạo hàm bậc hai phải dương:
$$\left. \frac{d^2 U}{dr^2} \right|_{r_0} > 0$$


Tính đạo hàm bậc hai:

$$\frac{d^2 U}{dr^2} = -\frac{n(n+1)a}{r^{n+2}} + \frac{m(m+1)b}{r^{m+2}}$$


Thay $b = \frac{n a r_0^{m-n}}{m}$ vào biểu thức đạo hàm bậc hai tại $r_0$:
$$\left. \frac{d^2 U}{dr^2} \right|_{r_0} = -\frac{n(n+1)a}{r_0^{n+2}} + \frac{m(m+1)}{r_0^{m+2}} \left( \frac{n a r_0^{m-n}}{m} \right)$$
$$= \frac{n a}{r_0^{n+2}} \left[ -(n + 1) + (m + 1) \right] = \frac{n a}{r_0^{n+2}} (m - n)$$


Vì $a > 0$, $n > 0$, $r_0 > 0$, do đó điều kiện $\left. \frac{d^2 U}{dr^2} \right|_{r_0} > 0$ tương đương với:

$$m - n > 0 \implies m > n$$


---


### Bài 18: Tính tỉ số năng lượng liên kết của Neon trong cấu trúc BCC và FCC

Năng lượng liên kết cực đại của tinh thể khí trơ theo thế Lennard-Jones:

$$U_{min} = -N\epsilon \frac{A_6^2}{2 A_{12}}$$


1. **Đối với mạng FCC**:
   $$A_{12}^{FCC} = 12,13188, \quad A_6^{FCC} = 14,45392$$
   $$\frac{(A_6^{FCC})^2}{A_{12}^{FCC}} = \frac{(14,45392)^2}{12,13188} \approx 17,220$$


2. **Đối với mạng BCC**:

   $$A_{12}^{BCC} = 9,11418, \quad A_6^{BCC} = 12,2533$$

   $$\frac{(A_6^{BCC})^2}{A_{12}^{BCC}} = \frac{(12,2533)^2}{9,11418} \approx 16,473$$


Tỉ số năng lượng liên kết giữa hai cấu trúc:
$$\frac{U_{BCC}}{U_{FCC}} = \frac{\frac{(A_6^{BCC})^2}{A_{12}^{BCC}}}{\frac{(A_6^{FCC})^2}{A_{12}^{FCC}}} = \frac{16,473}{17,220} \approx 0,957 \approx 0,958$$


---


### Bài 19: Khảo sát chuỗi tinh thể ion 1D $2N$ ion
Xét chuỗi 1D gồm $2N$ ion mang điện tích $+q$ và $-q$ xếp xen kẽ cách nhau khoảng $R$. Thế năng đẩy giữa hai ion lân cận gần nhất có dạng $A/R^n$.


#### 1. Chứng minh công thức năng lượng liên kết $U(R_0)$

Năng lượng Coulomb của 1 ion tương tác với tất cả các ion khác trong chuỗi:

$$U_C = -\frac{2 q^2}{R} \left( 1 - \frac{1}{2} + \frac{1}{3} - \frac{1}{4} + \dots \right) = -\frac{2 q^2 \ln 2}{R}$$


Tổng thế năng của hệ $2N$ ion (kể cả tương tác đẩy giữa các ion lân cận gần nhất):
$$U(R) = 2N \left( \frac{A}{R^n} - \frac{q^2 \ln 2}{R} \right)$$


Điều kiện cân bằng $\left. \frac{dU}{dR} \right|_{R_0} = 0$:

$$\frac{dU}{dR} = 2N \left( -\frac{n A}{R_0^{n+1}} + \frac{q^2 \ln 2}{R_0^2} \right) = 0 \implies A = \frac{q^2 \ln 2 \cdot R_0^{n-1}}{n}$$


Thay $A$ vào biểu thức $U(R_0)$:
$$U(R_0) = 2N \left( \frac{q^2 \ln 2}{n R_0} - \frac{q^2 \ln 2}{R_0} \right) = -\frac{2N q^2 \ln 2}{R_0} \left( 1 - \frac{1}{n} \right)$$


#### 2. Tính công nén chuỗi ion

Nén tinh thể sao cho $R_0 \to R_0(1-\delta)$. Khai triển Taylor năng lượng $U(R)$ xung quanh $R_0$:

$$U(R) \approx U(R_0) + \left.\frac{dU}{dR}\right|_{R_0} (R - R_0) + \frac{1}{2} \left.\frac{d^2 U}{dR^2}\right|_{R_0} (R - R_0)^2$$


Vì $\left.\frac{dU}{dR}\right|_{R_0} = 0$ và $R - R_0 = -R_0 \delta$:
$$W = U(R) - U(R_0) = \frac{1}{2} U''(R_0) (R_0 \delta)^2$$


Tính đạo hàm bậc hai $U''(R_0)$:

$$U''(R) = 2N \left( \frac{n(n+1)A}{R^{n+2}} - \frac{2 q^2 \ln 2}{R^3} \right)$$

$$U''(R_0) = 2N \left( \frac{n(n+1)}{R_0^{n+2}} \frac{q^2 \ln 2 R_0^{n-1}}{n} - \frac{2 q^2 \ln 2}{R_0^3} \right) = \frac{2N q^2 \ln 2}{R_0^3} (n - 1)$$


Công nén tính trên một đơn vị chiều dài $L_0 = 2N R_0$:
$$\frac{W}{L_0} = \frac{\frac{1}{2} \left[ \frac{2N q^2 \ln 2 (n-1)}{R_0^3} \right] R_0^2 \delta^2}{2N R_0} = \frac{1}{2} C \delta^2$$


Trong đó hệ số nén $C$ là:

$$C = \frac{(n-1) q^2 \ln 2}{R_0}$$


---


## 4. Dao động mạng tinh thể & Phonon


### Bài 20: Khảo sát tổng năng lượng chuỗi đơn nguyên tử 1D
Phương trình chuyển động của nguyên tử thứ $s$ khối lượng $M$:
$$M \frac{d^2 u_s}{dt^2} = C (u_{s+1} + u_{s-1} - 2 u_s)$$


#### 1. Biểu thức tổng năng lượng của hệ

Tổng năng lượng $E$ là tổng động năng $T$ và thế năng $V$ của tất cả các nguyên tử:

$$E = T + V = \sum_s \left[ \frac{1}{2} M \dot{u}_s^2 + \frac{1}{2} C (u_{s+1} - u_s)^2 \right]$$


#### 2. Tính trung bình thời gian năng lượng trên một nguyên tử
Xét nghiệm dạng sóng phẳng: $u_s(t) = u_0 \cos(K s a - \omega t)$.
* Vận tốc của nguyên tử: $\dot{u}_s(t) = u_0 \omega \sin(K s a - \omega t)$.
  Trung bình thời gian động năng của 1 nguyên tử:
  $$\langle T_1 \rangle = \frac{1}{2} M \langle \dot{u}_s^2 \rangle = \frac{1}{2} M u_0^2 \omega^2 \langle \sin^2(Ks a - \omega t) \rangle = \frac{1}{4} M \omega^2 u_0^2$$


* Độ dịch chuyển tương đối giữa hai nguyên tử lân cận:

  $$u_{s+1} - u_s = u_0 \left[ \cos(K(s+1)a - \omega t) - \cos(Ks a - \omega t) \right] = -2 u_0 \sin\left(\frac{Ka}{2}\right) \sin\left( Ks a + \frac{Ka}{2} - \omega t \right)$$

  
  Trung bình thời gian thế năng của 1 liên kết:
  $$\langle V_1 \rangle = \frac{1}{2} C \langle (u_{s+1} - u_s)^2 \rangle = \frac{1}{2} C \left( 4 u_0^2 \sin^2\left(\frac{Ka}{2}\right) \times \frac{1}{2} \right) = C u_0^2 \sin^2\left(\frac{Ka}{2}\right)$$


Sử dụng hệ thức tán sắc $\omega^2 = \frac{4C}{M} \sin^2\left(\frac{Ka}{2}\right) \implies C \sin^2\left(\frac{Ka}{2}\right) = \frac{1}{4} M \omega^2$:

$$\langle V_1 \rangle = \frac{1}{4} M \omega^2 u_0^2$$


Tổng năng lượng trung bình theo thời gian của một nguyên tử:
$$\langle E_1 \rangle = \langle T_1 \rangle + \langle V_1 \rangle = \frac{1}{4} M \omega^2 u_0^2 + \frac{1}{4} M \omega^2 u_0^2 = \frac{1}{2} M \omega^2 u_0^2$$


---


### Bài 21: Chuyển phương trình dao động vi phân về phương trình sóng đàn hồi liên tục
Trong giới hạn bước sóng dài ($K \to 0, \lambda \gg a$), dịch chuyển $u_s(t)$ thay đổi rất chậm theo không gian. Ta chuyển từ biến rời rạc $s$ sang biến liên tục $x = s a$:
$$u_s(t) \to u(x, t), \quad u_{s\pm 1}(t) \to u(x \pm a, t)$$


Khai triển Taylor $u(x \pm a, t)$ xung quanh điểm $x$:

$$u(x + a, t) \approx u(x, t) + a \frac{\partial u}{\partial x} + \frac{a^2}{2} \frac{\partial^2 u}{\partial x^2}$$

$$u(x - a, t) \approx u(x, t) - a \frac{\partial u}{\partial x} + \frac{a^2}{2} \frac{\partial^2 u}{\partial x^2}$$


Cộng hai phương trình khai triển:
$$u(x + a, t) + u(x - a, t) - 2 u(x, t) \approx a^2 \frac{\partial^2 u}{\partial x^2}$$


Thay vào phương trình vi phân chuyển động:

$$M \frac{\partial^2 u}{\partial t^2} = C a^2 \frac{\partial^2 u}{\partial x^2} \implies \frac{\partial^2 u}{\partial t^2} = \left(\frac{C a^2}{M}\right) \frac{\partial^2 u}{\partial x^2}$$


Đây chính là phương trình sóng đàn hồi liên tục 1D có dạng $\frac{\partial^2 u}{\partial t^2} = v^2 \frac{\partial^2 u}{\partial x^2}$, trong đó vận tốc truyền sóng âm là $v = a \sqrt{\frac{C}{M}}$.


---


### Bài 22: Xác định tần số dao động chuỗi 1D có hằng số lực luân phiên $C$ và $10C$
Xét chuỗi gồm các nguyên tử cùng khối lượng $M$, ô cơ sở có kích thước $a$ chứa 2 nguyên tử $u_s$ và $v_s$ cách nhau $a/2$.
Phương trình chuyển động:
$$M \ddot{u}_s = C(v_s - u_s) + 10C(v_{s-1} - u_s)$$
$$M \ddot{v}_s = C(u_s - v_s) + 10C(u_{s+1} - v_s)$$


Thừa nhận nghiệm sóng $u_s = U e^{i(Ks a - \omega t)}, v_s = V e^{i(Ks a - \omega t)}$:

$$(11C - M\omega^2) U - C(1 + 10 e^{-iKa}) V = 0$$

$$-C(1 + 10 e^{iKa}) U + (11C - M\omega^2) V = 0$$


Phương trình định thức thế:
$$(11C - M\omega^2)^2 = C^2 |1 + 10 e^{iKa}|^2 = C^2 \left( 101 + 20 \cos(Ka) \right)$$
$$M\omega^2 = 11C \pm C \sqrt{101 + 20\cos(Ka)}$$


#### 1. Tại $K = 0$ ($\cos(Ka) = 1$)

$$M\omega^2 = 11C \pm C \sqrt{121} = 11C \pm 11C$$

* Nhánh âm học: $\omega = 0$

* Nhánh quang học: $\omega = \sqrt{\frac{22C}{M}}$


#### 2. Tại biên vùng BZ $K = \pi/a$ ($\cos(Ka) = -1$)
$$M\omega^2 = 11C \pm C \sqrt{81} = 11C \pm 9C$$
* Nhánh âm học: $\omega_1 = \sqrt{\frac{2C}{M}}$
* Nhánh quang học: $\omega_2 = \sqrt{\frac{20C}{M}}$


---


### Bài 23: Khảo sát sự tách biệt dao động của hai phân mạng tại biên vùng $K_{max} = \pi/a$
Chuỗi hai nguyên tử khối lượng $M_1, M_2$ có hằng số lực $C$ thỏa mãn hệ phương trình:
$$(2C - M_1 \omega^2) U - C(1 + e^{-iKa}) V = 0$$
$$-C(1 + e^{iKa}) U + (2C - M_2 \omega^2) V = 0$$


Tại $K_{max} = \frac{\pi}{a}$, ta có $e^{i\pi} = -1 \implies 1 + e^{iKa} = 0$.

Hệ phương trình rút gọn thành:

$$(2C - M_1 \omega^2) U = 0, \quad (2C - M_2 \omega^2) V = 0$$


Hai nghiệm tần số riêng tại $K_{max}$:
1. **Nhiệm $\omega_1^2 = \frac{2C}{M_1}$**:
   Thay vào hệ: $(2C - M_1 \frac{2C}{M_1}) U = 0$ ($U$ tùy ý) và $(2C - M_2 \frac{2C}{M_1}) V = 0 \implies V = 0$.
   Tỉ số biên độ $\frac{V}{U} = 0$: **Phân mạng $M_2$ đứng yên, chỉ có phân mạng $M_1$ dao động**.


2. **Nhiệm $\omega_2^2 = \frac{2C}{M_2}$**:

   Thay vào hệ: $U = 0$, $V$ tùy ý.

   Tỉ số biên độ $\frac{U}{V} = 0$: **Phân mạng $M_1$ đứng yên, chỉ có phân mạng $M_2$ dao động**.


---


### Bài 24: Chứng minh mật độ trạng thái phonon 1D $D(\omega) = \frac{2N}{\pi \sqrt{\omega_m^2 - \omega^2}}$

Hệ thức tán sắc phonon âm học 1D:

$$\omega(K) = \omega_m \sin\left(\frac{Ka}{2}\right) \quad \left(\omega_m = 2\sqrt{\frac{C}{M}}\right)$$


Số trạng thái trong khoảng $dK$:
$$dN = 2 \times \frac{L}{2\pi} dK = \frac{L}{\pi} dK$$


Mật độ trạng thái theo tần số $D(\omega) = \frac{dN}{d\omega} = \frac{L}{\pi} \frac{1}{\left|\frac{d\omega}{dK}\right|}$.

Tính đạo hàm:

$$\frac{d\omega}{dK} = \frac{a \omega_m}{2} \cos\left(\frac{Ka}{2}\right) = \frac{a \omega_m}{2} \sqrt{1 - \sin^2\left(\frac{Ka}{2}\right)} = \frac{a}{2} \sqrt{\omega_m^2 - \omega^2}$$


Thay vào biểu thức $D(\omega)$ với $N = L/a$ là tổng số ô cơ sở:
$$D(\omega) = \frac{L}{\pi \cdot \frac{a}{2} \sqrt{\omega_m^2 - \omega^2}} = \frac{2 N}{\pi \sqrt{\omega_m^2 - \omega^2}}$$


---


### Bài 25: Mật độ trạng thái & Nhiệt dung Debye mạng vuông 2D
#### 1. Mật độ trạng thái phonon 2D ở giới hạn bước sóng dài
Trong giới hạn bước sóng dài, $\omega = v K$. Số trạng thái $N(K)$ nằm trong đĩa bán kính $K$ không gian $K$:
$$N(K) = 2 \times \frac{\pi K^2}{(2\pi/L)^2} = \frac{A}{2\pi} K^2 = \frac{A}{2\pi v^2} \omega^2$$


Mật độ trạng thái phonon:

$$D(\omega) = \frac{dN}{d\omega} = \frac{A}{\pi v^2} \omega$$


#### 2. Nhiệt dung riêng Debye ở nhiệt độ thấp ($T \ll \Theta_D$)
Năng lượng nội do phonon trong mạng 2D:
$$E = \int_0^{\omega_D} \frac{\hbar\omega D(\omega)}{e^{\hbar\omega/k_BT} - 1} d\omega \approx \frac{A \hbar}{\pi v^2} \int_0^\infty \frac{\omega^2}{e^{\hbar\omega/k_BT} - 1} d\omega$$


Đặt $x = \frac{\hbar\omega}{k_B T}$:

$$E = \frac{A \hbar}{\pi v^2} \left(\frac{k_B T}{\hbar}\right)^3 \int_0^\infty \frac{x^2}{e^x - 1} dx = \text{const} \cdot T^3$$


Nhiệt dung riêng $C_V = \frac{\partial E}{\partial T} \propto T^2$. (Nhiệt dung 2D phụ thuộc tỉ lệ với $T^2$).


---


### Bài 26: Mật độ trạng thái nhánh phonon quang 3D $\omega(K) = \omega_0 - A K^2$
Từ hệ thức tán sắc: $A K^2 = \omega_0 - \omega \implies K = \sqrt{\frac{\omega_0 - \omega}{A}}$ ($\omega \le \omega_0$).
Đạo hàm:
$$\left|\frac{d\omega}{dK}\right| = 2 A K = 2 A \sqrt{\frac{\omega_0 - \omega}{A}} = 2 \sqrt{A(\omega_0 - \omega)}$$


Mật độ trạng thái 3D $D(\omega) = \frac{V}{2\pi^2} K^2 \frac{1}{\left|\frac{d\omega}{dK}\right|}$:

$$D(\omega) = \frac{V}{2\pi^2} \left(\frac{\omega_0 - \omega}{A}\right) \frac{1}{2\sqrt{A(\omega_0 - \omega)}} = \frac{V}{4\pi^2 A^{3/2}} (\omega_0 - \omega)^{1/2} \quad (\text{for } \omega \le \omega_0)$$


Đối với $\omega > \omega_0$, $D(\omega) = 0$.


---


## 5. Khí electron tự do Fermi & Hiện tượng vận chuyển


### Bài 27: Chứng minh Động năng trung bình của khí Fermi 3D tại $0\text{ K}$ là $E_{tot} = \frac{3}{5} N E_F$

Mật độ trạng thái electron tự do trong không gian 3D:

$$D(E) = C E^{1/2} \quad \left(C = \frac{V}{2\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2}\right)$$


Tổng số electron $N$ tại $0\text{ K}$:
$$N = \int_0^{E_F} D(E) dE = C \int_0^{E_F} E^{1/2} dE = \frac{2}{3} C E_F^{3/2} \implies C = \frac{3N}{2 E_F^{3/2}}$$


Tổng động năng của hệ electron tại $0\text{ K}$:

$$E_{tot} = \int_0^{E_F} E D(E) dE = C \int_0^{E_F} E^{3/2} dE = \frac{2}{5} C E_F^{5/2}$$


Thay $C = \frac{3N}{2 E_F^{3/2}}$ vào biểu thức tổng động năng:
$$E_{tot} = \frac{2}{5} \left( \frac{3N}{2 E_F^{3/2}} \right) E_F^{5/2} = \frac{3}{5} N E_F$$


---


### Bài 28: Chứng minh Áp suất và Độ đàn hồi khối của khí Fermi tại $0\text{ K}$
#### 1. Áp suất Fermi
Tổng năng lượng $E_{tot} = \frac{3}{5} N E_F$. Vì $E_F = \frac{\hbar^2}{2m} \left(\frac{3\pi^2 N}{V}\right)^{2/3} \propto V^{-2/3}$:
$$E_{tot}(V) = \text{const} \cdot V^{-2/3}$$


Áp suất được định nghĩa theo nhiệt động lực học tại $T = 0\text{ K}$:

$$P = -\frac{\partial E_{tot}}{\partial V} = -\text{const} \cdot \left(-\frac{2}{3}\right) V^{-5/3} = \frac{2}{3} \frac{E_{tot}}{V}$$


Thay $E_{tot} = \frac{3}{5} N E_F$:
$$P = \frac{2}{3} \left(\frac{3}{5} \frac{N E_F}{V}\right) = \frac{2}{5} n E_F \quad \left(n = \frac{N}{V}\right)$$


#### 2. Độ đàn hồi khối (Bulk Modulus)

$$B = -V \frac{dP}{dV}$$

Vì $P \propto V^{-5/3} \implies \frac{dP}{dV} = -\frac{5}{3} \frac{P}{V}$.

$$B = -V \left(-\frac{5}{3} \frac{P}{V}\right) = \frac{5}{3} P = \frac{5}{3} \left(\frac{2}{5} n E_F\right) = \frac{2}{3} n E_F$$


---


### Bài 29: Khảo sát khí Fermi 2D

#### 1. Mật độ trạng thái độc lập với năng lượng

Trong không gian 2D, số trạng thái $N(k) = 2 \times \frac{\pi k^2}{(2\pi/L)^2} = \frac{A}{2\pi} k^2$.

Thay $E = \frac{\hbar^2 k^2}{2m} \implies k^2 = \frac{2m E}{\hbar^2}$:

$$N(E) = \frac{A m E}{\pi \hbar^2} \implies D(E) = \frac{dN}{dE} = \frac{A m}{\pi \hbar^2} = \text{constant}$$


#### 2. Thế hóa $\mu(T)$ của khí Fermi 2D
Nồng độ electron $n = \frac{N}{A} = \int_0^\infty \frac{D(E)/A}{e^{(E-\mu)/k_BT} + 1} dE = \frac{m}{\pi \hbar^2} \int_0^\infty \frac{dE}{e^{(E-\mu)/k_BT} + 1}$.
Tại $T = 0\text{ K}$, $E_F = \frac{\pi \hbar^2 n}{m}$.
Tính tích phân tại $T > 0$:
$$n = \frac{m k_B T}{\pi \hbar^2} \ln\left(1 + e^{\mu/k_BT}\right) \implies \frac{\pi \hbar^2 n}{m} = k_B T \ln\left(1 + e^{\mu/k_BT}\right)$$
$$E_F = k_B T \ln\left(1 + e^{\mu/k_BT}\right) \implies 1 + e^{\mu/k_BT} = e^{E_F/k_BT}$$
$$\mu(T) = k_B T \ln\left( e^{E_F/k_B T} - 1 \right)$$


---


### Bài 30: Tính các tham số Fermi cho Kim loại Đồng (Cu)
Nồng độ electron tự do của đồng: $n = 8,5 \times 10^{28} \text{ m}^{-3}$.


1. **Vectơ sóng Fermi $k_F$**:

   $$k_F = (3\pi^2 n)^{1/3} = \left(3\pi^2 \times 8,5 \times 10^{28}\right)^{1/3} \approx 1,36 \times 10^{10} \text{ m}^{-1}$$


2. **Năng lượng Fermi $E_F$**:
   $$E_F = \frac{\hbar^2 k_F^2}{2m_e} = \frac{(1,055 \times 10^{-34})^2 \times (1,36 \times 10^{10})^2}{2 \times 9,11 \times 10^{-31}} \approx 1,13 \times 10^{-18} \text{ J} \approx 7,05 \text{ eV}$$


3. **Vận tốc Fermi $v_F$**:

   $$v_F = \frac{\hbar k_F}{m_e} = \frac{1,055 \times 10^{-34} \times 1,36 \times 10^{10}}{9,11 \times 10^{-31}} \approx 1,57 \times 10^6 \text{ m/s}$$


4. **Nhiệt độ Fermi $T_F$**:
   $$T_F = \frac{E_F}{k_B} = \frac{1,13 \times 10^{-18}}{1,38 \times 10^{-23}} \approx 81800 \text{ K}$$


5. **Bước sóng Fermi $\lambda_F$**:

   $$\lambda_F = \frac{2\pi}{k_F} = \frac{2\pi}{1,36 \times 10^{10}} \approx 4,62 \times 10^{-10} \text{ m} = 4,62 \text{ \AA}$$


---


### Bài 31: Khảo sát Hiệu ứng Hall cổ điển

Đặt bản kim loại trong từ trường $B_z$ hướng dọc trục $z$, dòng điện $j_x$ chạy dọc trục $x$.

Lực Lorentz làm lệch electron về phương $y$, tích tụ điện tích tạo nên điện trường Hall $E_y$.


Ở trạng thái dừng, lực điện cân bằng với lực từ:
$$-e E_y - e v_x B_z = 0 \implies E_y = -v_x B_z$$


Mật độ dòng điện $j_x = -n e v_x \implies v_x = -\frac{j_x}{n e}$.

Thay $v_x$ vào biểu thức điện trường Hall:

$$E_y = \left(-\frac{j_x}{n e}\right) B_z \implies E_y = \frac{j_x B_z}{n e}$$


* **Điện trở suất Hall**: $\rho_{xy} = \frac{E_y}{j_x} = \frac{B_z}{n e}$
* **Hệ số Hall**: $R_H = \frac{E_y}{j_x B_z} = -\frac{1}{n e}$


---


## 6. Cấu trúc vùng năng lượng & Khối lượng hiệu dụng


### Bài 32: Mô hình Kronig-Penney giếng Delta & Nguồn gốc khe năng lượng

Mô hình Kronig-Penney giả định thế năng tuần hoàn $V(x)$ dạng các hàng rào thế cao $V_0$ rộng $b$ cách nhau khoảng $a$. Trong giới hạn hàng rào thế Delta ($V_0 \to \infty, b \to 0$ sao cho $P = \lim \frac{m V_0 a b}{\hbar^2} = \text{const}$), phương trình sóng cho kết quả:

$$P \frac{\sin\alpha a}{\alpha a} + \cos\alpha a = \cos ka \quad \left(\alpha = \frac{\sqrt{2mE}}{\hbar}\right)$$


#### Nguồn gốc khe năng lượng (Energy Gap)
Vế phải của phương trình là $\cos ka$, nhận giá trị nằm trong đoạn $[-1, 1]$.
Vế trái $f(\alpha a) = P \frac{\sin\alpha a}{\alpha a} + \cos\alpha a$:
* Đối với những dải năng lượng $E$ làm cho $|f(\alpha a)| \le 1$, tồn tại nghiệm $k$ thực $\implies$ **Vùng năng lượng được phép (Allowed Band)**.
* Đối với những dải năng lượng làm cho $|f(\alpha a)| > 1$, không tồn tại $k$ thực $\implies$ **Vùng năng lượng bị cấm (Forbidden Band / Energy Gap)**.


Biên vùng Brillouin xuất hiện tại $\cos ka = \pm 1 \implies ka = n\pi \implies \alpha a \approx n\pi$.


---


### Bài 33: Tính Khối lượng hiệu dụng trong mô hình Liên kết chặt 1D

Phương trình phổ năng lượng trong mô hình liên kết chặt (Tight-Binding) 1D:

$$E(k) = E_0 - 2t \cos(ka)$$


Khối lượng hiệu dụng $m^*$ của electron được định nghĩa bởi:
$$m^*(k) = \frac{\hbar^2}{\frac{d^2 E}{dk^2}}$$


Tính đạo hàm bậc nhất và bậc hai của $E(k)$ theo $k$:

$$\frac{dE}{dk} = 2 t a \sin(ka)$$

$$\frac{d^2 E}{dk^2} = 2 t a^2 \cos(ka)$$


Thay đạo hàm bậc hai vào biểu thức khối lượng hiệu dụng:
$$m^*(k) = \frac{\hbar^2}{2 t a^2 \cos(ka)}$$


#### Phân tích vật lý

1. **Tại đáy vùng năng lượng ($k \to 0$)**: $\cos(ka) \approx 1 \implies m^* \approx \frac{\hbar^2}{2 t a^2} > 0$. Electron ứng xử như hạt tự do với khối lượng hiệu dụng dương.

2. **Tại đỉnh vùng năng lượng ($k \to \pm \pi/a$)**: $\cos(ka) \approx -1 \implies m^* \approx -\frac{\hbar^2}{2 t a^2} < 0$. Khối lượng hiệu dụng mang giá trị âm, mô tả trạng thái chuyển động của **lỗ trống (hole)** mang điện tích dương.
