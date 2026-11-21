# Date và time

> Nguồn: [https://javascript.info/date](https://javascript.info/date)

<!-- fetched: 2026-09-14 -->

Hãy làm quen với một object có sẵn mới: [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date). Nó lưu ngày, giờ, và cung cấp các method để quản lý date/time.

Hãy hình dung `Date` như một chiếc đồng hồ thông minh: nó vừa biết "bây giờ là mấy giờ", vừa ghi lại được các mốc quan trọng (như thời điểm tạo hay sửa một file). Ta có thể dùng nó để lưu thời điểm tạo/cập nhật, để đo thời gian, hoặc đơn giản là in ra ngày hiện tại.

## [Creation](#creation)

Muốn tạo một `Date` object mới, bạn gọi `new Date()` với một trong các tham số sau:

`new Date()`
:   Không truyền tham số nào – nó tạo một `Date` object cho ngày và giờ hiện tại, giống như bạn nhìn vào đồng hồ ngay đúng lúc đó:

    ```
    let now = new Date();
    alert( now ); // shows current date/time
    ```

`new Date(milliseconds)`
:   Tạo một `Date` object với thời điểm bằng số millisecond (1/1000 giây) đã trôi qua kể từ 1/1/1970 theo giờ UTC+0.

    ```
    // 0 means 01.01.1970 UTC+0
    let Jan01_1970 = new Date(0);
    alert( Jan01_1970 );

    // giờ add 24 hours, get 02.01.1970 UTC+0
    let Jan02_1970 = new Date(24 * 3600 * 1000);
    alert( Jan02_1970 );
    ```

    Một số nguyên đếm số millisecond đã trôi qua từ đầu năm 1970 được gọi là *timestamp*.

    Hãy coi timestamp như số km ghi trên đồng hồ công-tơ-mét của xe: chỉ là một con số, nhưng nó cho biết đã "đi" được bao xa tính từ mốc xuất phát. Ta luôn tạo lại được một date từ timestamp bằng `new Date(timestamp)`, và đổi ngược một `Date` thành timestamp bằng method `date.getTime()` (xem bên dưới).

    Các ngày trước 1/1/1970 có timestamp âm, giống như km chạy lùi:

    ```
    // 31 Dec 1969
    let Dec31_1969 = new Date(-24 * 3600 * 1000);
    alert( Dec31_1969 );
    ```

`new Date(datestring)`
:   Nếu bạn truyền đúng một tham số, và nó là một string, JS sẽ tự đọc hiểu nó. Cách đọc giống hệt `Date.parse` sử dụng — ta sẽ nói kỹ hơn ở phần sau.

    ```
    let date = new Date("2017-01-26");
    alert(date);
    // Time không được set, vì vậy nó được assumed là midnight GMT và
    // được adjust theo timezone code được run trong
    // Vì vậy result có thể là
    // Thu Jan 26 2017 11:00:00 GMT+1100 (Australian Eastern Daylight Time)
    // hoặc
    // Wed Jan 25 2017 16:00:00 GMT-0800 (Pacific Standard Time)
    ```

`new Date(year, month, date, hours, minutes, seconds, ms)`
:   Tạo date từ các thành phần cụ thể, theo múi giờ local (giờ trên máy bạn). Chỉ hai tham số đầu là bắt buộc.

    - `year` nên có 4 chữ số. Vì lý do tương thích, 2 chữ số vẫn được nhận và hiểu là `19xx` — ví dụ `98` nghĩa là `1998`. Nhưng bạn nên luôn dùng 4 chữ số cho chắc.
    - `month` đếm từ `0` (tháng Giêng) đến `11` (tháng 12). Giống như số tầng hầm: tầng 0 là tầng ngay dưới mặt đất, chứ không phải "không có tầng".
    - `date` thực ra là ngày trong tháng. Nếu bỏ trống, nó hiểu là `1`.
    - Nếu `hours/minutes/seconds/ms` bị bỏ trống, chúng được hiểu là `0`.

    Ví dụ:

    ```
    new Date(2011, 0, 1, 0, 0, 0, 0); // 1 Jan 2011, 00:00:00
    new Date(2011, 0, 1); // same, hours etc là 0 bởi default
    ```

    Độ chính xác tối đa là 1 ms (1/1000 giây):

    ```
    let date = new Date(2011, 0, 1, 2, 3, 4, 567);
    alert( date ); // 1.01.2011, 02:03:04.567
    ```

> **Tóm gọn 1 câu:** `new Date()` có 4 cách tạo — không tham số (lấy giờ hiện tại), truyền timestamp, truyền một chuỗi ngày, hoặc truyền từng thành phần năm/tháng/ngày — và phải nhớ tháng đếm từ 0.

## [Access date components](#access-date-components)

Mục này nói về cách "mở nắp" một `Date` để lấy ra từng mảnh thông tin: năm, tháng, ngày, giờ… Ta cần nó vì thường chỉ muốn dùng một phần của thời điểm, ví dụ chỉ lấy năm để hiện thị bản quyền.

Có các method để lấy năm, tháng, vân vân từ `Date` object:

[getFullYear()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getFullYear)
:   Lấy năm (4 chữ số)

[getMonth()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMonth)
:   Lấy tháng, **từ 0 đến 11**.

[getDate()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getDate)
:   Lấy ngày trong tháng, từ 1 đến 31. Tên method nghe hơi lạ: dễ nhầm với `getDay` bên dưới, nhưng `getDate` là lấy ngày mấy, không phải thứ mấy.

[getHours()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getHours), [getMinutes()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMinutes), [getSeconds()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getSeconds), [getMilliseconds()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getMilliseconds)
:   Lấy giờ, phút, giây, millisecond tương ứng.

Không `getYear()`, mà là `getFullYear()`

Nhiều engine JavaScript từng có method `getYear()`. Method này đã bị ngừng khuyến khích (deprecated). Đôi khi nó trả về năm chỉ có 2 chữ số, ví dụ `98` thay vì `1998`. Đừng dùng nó. Muốn lấy năm, hãy dùng `getFullYear()`.

Ngoài ra, ta còn lấy được thứ trong tuần:

[getDay()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getDay)
:   Lấy thứ trong tuần, từ `0` (Chủ nhật) đến `6` (Thứ bảy). Ngày đầu luôn là Chủ nhật, dù một số nước tính thứ Hai là ngày đầu — không đổi được.

**Tất cả các methods trên trả về components theo múi giờ local trên máy bạn.**

Cũng có các bản UTC của chúng, trả về ngày, tháng, năm và vân vân theo múi giờ UTC+0: [getUTCFullYear()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCFullYear), [getUTCMonth()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCMonth), [getUTCDay()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getUTCDay). Bạn chỉ cần chèn `"UTC"` ngay sau `"get"`.

UTC+0 là "giờ quốc tế gốc", không lệch theo múi giờ nào. Nếu múi giờ của bạn lệch so với UTC, code dưới đây sẽ hiện giờ khác nhau — giống như nhìn hai chiếc đồng hồ: một cái theo giờ nhà, một cái theo giờ sân bay:

```
// current date
let date = new Date();

// hour trong current time zone của bạn
alert( date.getHours() );

// hour trong UTC+0 time zone (London time không có daylight savings)
alert( date.getUTCHours() );
```

Ngoài các method trên, còn hai method đặc biệt mà không có bản UTC:

[getTime()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTime)
:   Trả về timestamp của date – số millisecond đã trôi qua kể từ 1/1/1970 UTC+0.

[getTimezoneOffset()](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/getTimezoneOffset)
:   Trả về độ lệch giữa UTC và múi giờ local, tính bằng phút. Lưu ý dấu ngược đời: bạn càng ở phía Đông (giờ nhiều hơn UTC) thì số càng âm:

    ```
    // nếu bạn là trong timezone UTC-1, outputs 60
    // nếu bạn là trong timezone UTC+3, outputs -180
    alert( new Date().getTimezoneOffset() );
    ```

> **Tóm gọn 1 câu:** Muốn đọc từng thành phần của `Date`, dùng `getFullYear/getMonth/getDate/getHours...` (theo giờ local) hoặc thêm `UTC` vào giữa tên method — nhớ tháng và thứ trong tuần đều đếm từ 0.

## [Setting date components](#setting-date-components)

Mục này nói về việc làm ngược lại: không đọc ra từ `Date` mà gán giá trị mới vào — đổi năm, đổi giờ, đẩy ngày tới lui. Bạn cần nó khi muốn chỉnh sửa một mốc thời gian đã có.

Các method sau cho phép gán giá trị cho date/time components:

- [`setFullYear(year, [month], [date])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setFullYear)
- [`setMonth(month, [date])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMonth)
- [`setDate(date)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setDate)
- [`setHours(hour, [min], [sec], [ms])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setHours)
- [`setMinutes(min, [sec], [ms])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMinutes)
- [`setSeconds(sec, [ms])`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setSeconds)
- [`setMilliseconds(ms)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setMilliseconds)
- [`setTime(milliseconds)`](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/setTime) (gán cả date bằng số millisecond tính từ 01.01.1970 UTC)

Mỗi method ở trên (trừ `setTime()`) đều có một bản UTC, ví dụ: `setUTCHours()`.

Như bạn thấy, một số method gán được nhiều components cùng lúc, ví dụ `setHours`. Các components không được nhắc tới thì giữ nguyên, không bị động đến.

Ví dụ:

```
let today = new Date();

today.setHours(0);
alert(today); // vẫn today, nhưng hour được changed đến 0

today.setHours(0, 0, 0, 0);
alert(today); // vẫn today, giờ 00:00:00 sharp.
```

> **Tóm gọn 1 câu:** Dùng bộ method `setFullYear/setMonth/setHours...` để gán giá trị mới; những thành phần không được gán thì giữ nguyên, và gần như mỗi method đều có bản `setUTC...`.

## [Autocorrection](#autocorrection)

Mục này nói về một tính năng "thông minh" của `Date`: bạn đưa nó giá trị sai phạm vi, nó tự sửa lại cho đúng. Cần nó vì khi cộng trừ ngày tháng, bạn không phải tự tính tháng nào 30, tháng nào 31.

*Autocorrection* là một tính năng rất tiện của `Date`. Ta có thể gán giá trị ngoài phạm vi, và nó sẽ tự điều chỉnh lại.

Giống như khi bạn nói "mùng 32 tháng 1" — không có ngày đó, nên mọi người tự hiểu là mùng 1 tháng 2:

Ví dụ:

```
let date = new Date(2013, 0, 32); // 32 Jan 2013 ?!?
alert(date); // ...là 1st Feb 2013!
```

Out-of-range date components được "dàn" tự động sang các đơn vị lớn hơn.

Giả sử ta cần cộng thêm 2 ngày vào "28 Feb 2016". Kết quả có thể là "2 Mar" hoặc "1 Mar" nếu năm nhuận. Ta không cần bận tâm. Chỉ cần cộng 2 ngày, `Date` object sẽ lo phần còn lại:

```
let date = new Date(2016, 1, 28);
date.setDate(date.getDate() + 2);

alert( date ); // 1 Mar 2016
```

Tính năng này hay được dùng để lấy ngày sau một khoảng thời gian. Ví dụ, hãy lấy ngày "70 giây sau bây giờ":

```
let date = new Date();
date.setSeconds(date.getSeconds() + 70);

alert( date ); // shows correct date
```

Ta cũng có thể gán số 0 hoặc thậm chí số âm. Ví dụ:

```
let date = new Date(2016, 0, 2); // 2 Jan 2016

date.setDate(1); // set day 1 của month
alert( date );

date.setDate(0); // min day là 1, vì vậy last day của previous month được assumed
alert( date ); // 31 Dec 2015
```

> **Tóm gọn 1 câu:** `Date` tự "vắt sang tháng/năm sau" khi bạn gán giá trị ngoài phạm vi, nên cộng trừ ngày tháng rất dễ — cứ cộng bừa, nó sửa giúp.

## [Date to number, date diff](#date-to-number-date-diff)

Mục này nói về cách biến một `Date` thành một con số và vì sao điều đó hữu ích: một khi là con số, ta lấy được hiệu giữa hai mốc thời gian — tức là đo được khoảng cách giữa chúng.

Khi một `Date` object được đổi sang số, nó thành timestamp, y hệt `date.getTime()`:

```
let date = new Date();
alert(+date); // number của milliseconds, same như date.getTime()
```

Important side effect: dates có thể được subtracted, result là difference của chúng trong ms.

Tác dụng phụ quan trọng: hai date có thể trừ nhau trực tiếp, kết quả là khoảng cách giữa chúng tính bằng millisecond. Như hai cột mốc km: lấy số km cột sau trừ cột trước là ra quãng đường.

Ta dùng điều này để đo thời gian chạy của một đoạn code:

```
let start = new Date(); // start measuring time

// do job
for (let i = 0; i < 100000; i++) {
  let doSomething = i * i * i;
}

let end = new Date(); // end measuring time

alert( `Loop took ${end - start} ms` );
```

> **Tóm gọn 1 câu:** Ép `Date` thành số là ra timestamp, nên hai date trừ được nhau trực tiếp và cho ra khoảng cách tính bằng millisecond.

## [Date.now()](#date-now)

Mục này giới thiệu một cách đo thời gian nhẹ hơn: bỏ qua `Date` object, lấy thẳng con số timestamp. Cần nó khi chỉ cần bấm giờ, không cần thao tác ngày tháng.

Nếu ta chỉ muốn đo thời gian, ta không cần `Date` object.

Có một method đặc biệt `Date.now()` trả về timestamp hiện tại.

Nó tương đương về mặt ý nghĩa với `new Date().getTime()`, nhưng không tạo `Date` object trung gian. Nên nó nhanh hơn và không tạo rác cho garbage collection (bộ dọn rác tự động của JS) xử lý. Giống như bạn bấm đồng hồ bấm giây thay vì phải cài cả một chiếc điện thoại mới chỉ để xem giờ.

Nó thường được dùng cho tiện, hoặc khi hiệu năng quan trọng, như trong game JavaScript hay các ứng dụng chuyên biệt khác.

Vì vậy cách này có lẽ tốt hơn:

```
let start = Date.now(); // milliseconds count từ 1 Jan 1970

// do job
for (let i = 0; i < 100000; i++) {
  let doSomething = i * i * i;
}

let end = Date.now(); // done

alert( `Loop took ${end - start} ms` ); // subtract numbers, không phải dates
```

> **Tóm gọn 1 câu:** Chỉ cần bấm giờ thì dùng `Date.now()` — nhanh hơn và nhẹ hơn vì không tạo `Date` object trung gian.

## [Benchmarking](#benchmarking)

Mục này nói về cách đo hiệu năng đáng tin cậy: so xem hàm nào chạy nhanh hơn. Cần nó vì đo vội một lần thì kết quả dễ bị nhiễu, giống như bấm giờ một vận động viên chạy đúng lúc đường đông xe.

Nếu ta muốn một benchmark đáng tin cậy cho một function ngốn CPU, ta phải cẩn thận.

Ví dụ, hãy đo hai function cùng tính khoảng cách giữa hai dates: function nào nhanh hơn?

Kiểu đo hiệu năng như vậy thường được gọi là "benchmark".

```
// chúng ta có date1 và date2, function nào nhanh hơn trả về difference của chúng trong ms?
function diffSubtract(date1, date2) {
  return date2 - date1;
}

// hoặc
function diffGetTime(date1, date2) {
  return date2.getTime() - date1.getTime();
}
```

Cả hai làm đúng một việc, nhưng một cái dùng `date.getTime()` tường minh để lấy date dưới dạng ms, một cái dựa vào phép tự đổi date thành số. Kết quả luôn giống nhau.

Vậy, cái nào nhanh hơn?

Ý tưởng đầu tiên có thể là chạy chúng liên tiếp nhiều lần rồi đo chênh lệch thời gian. Với hai function đơn giản này, ta phải chạy ít nhất 100000 lần mới thấy khác biệt.

Hãy đo:

```
function diffSubtract(date1, date2) {
  return date2 - date1;
}

function diffGetTime(date1, date2) {
  return date2.getTime() - date1.getTime();
}

function bench(f) {
  let date1 = new Date(0);
  let date2 = new Date();

  let start = Date.now();
  for (let i = 0; i < 100000; i++) f(date1, date2);
  return Date.now() - start;
}

alert( 'Time của diffSubtract: ' + bench(diffSubtract) + 'ms' );
alert( 'Time của diffGetTime: ' + bench(diffGetTime) + 'ms' );
```

Wow! Dùng `getTime()` nhanh hơn hẳn! Vì không phải chuyển đổi kiểu, engine dễ tối ưu hơn nhiều.

Được, ta có kết quả rồi. Nhưng đó chưa phải một benchmark tốt.

Hãy tưởng tượng: trong lúc chạy `bench(diffSubtract)`, CPU đang làm việc gì đó song song và chiếm tài nguyên. Đến lúc chạy `bench(diffGetTime)` thì việc đó đã xong.

Đây là kịch bản rất thật trên hệ điều hành đa nhiệm hiện đại — giống như bạn bấm giờ hai học sinh làm bài nhưng học sinh đầu bị bố mẹ gọi ra gác cửa hàng giữa chừng.

Hệ quả là benchmark đầu có ít tài nguyên CPU hơn benchmark sau. Kết quả dễ sai.

**Để benchmark đáng tin hơn, cả "gói" benchmark nên chạy lặp lại nhiều lần, xen kẽ nhau.**

Ví dụ, như thế này:

```
function diffSubtract(date1, date2) {
  return date2 - date1;
}

function diffGetTime(date1, date2) {
  return date2.getTime() - date1.getTime();
}

function bench(f) {
  let date1 = new Date(0);
  let date2 = new Date();

  let start = Date.now();
  for (let i = 0; i < 100000; i++) f(date1, date2);
  return Date.now() - start;
}

let time1 = 0;
let time2 = 0;

// run bench(diffSubtract) và bench(diffGetTime) mỗi 10 times alternating
for (let i = 0; i < 10; i++) {
  time1 += bench(diffSubtract);
  time2 += bench(diffGetTime);
}

alert( 'Total time cho diffSubtract: ' + time1 );
alert( 'Total time cho diffGetTime: ' + time2 );
```

Modern JavaScript engines chỉ áp dụng các tối ưu nâng cao cho "hot code" — code chạy đi chạy lại nhiều lần (còn code chạy vài lần thì khỏi tối ưu). Vì vậy trong ví dụ trên, các lượt chạy đầu chưa được tối ưu tốt. Ta nên thêm một lượt "làm nóng" trước khi đo chính thức:

```
// added cho "heating up" prior đến main loop
bench(diffSubtract);
bench(diffGetTime);

// giờ benchmark
for (let i = 0; i < 10; i++) {
  time1 += bench(diffSubtract);
  time2 += bench(diffGetTime);
}
```

Be careful làm microbenchmarking

Modern JavaScript engines thực hiện rất nhiều tối ưu. Chúng có thể làm kết quả "bài test nhân tạo" lệch so với "dùng thật", nhất là khi bạn đo thứ rất nhỏ, như một toán tử hay một built-in function. Vì vậy nếu bạn nghiêm túc muốn hiểu hiệu năng, hãy nghiên cứu cách JavaScript engine hoạt động. Và khi đó có lẽ bạn không cần microbenchmark làm gì.

Một loạt bài rất hay về V8 có thể xem tại <https://mrale.ph>.

> **Tóm gọn 1 câu:** Benchmark đáng tin phải chạy nhiều gói xen kẽ nhau và có lượt làm nóng trước, vì engine chỉ tối ưu code chạy nhiều lần và CPU có thể bận việc khác.

## [Date.parse từ một string](#date-parse-from-a-string)

Mục này nói về cách đọc một ngày được viết dưới dạng chuỗi theo định dạng chuẩn quốc tế. Cần nó khi ngày đến từ API, log hay file — nơi ta nhận được text chứ không phải object.

Method [Date.parse(str)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/parse) có thể đọc một date từ một string.

Định dạng chuỗi nên là: `YYYY-MM-DDTHH:mm:ss.sssZ`, trong đó:

- `YYYY-MM-DD` – là ngày: năm-tháng-ngày.
- Ký tự `"T"` đóng vai trò dấu ngăn cách.
- `HH:mm:ss.sss` – là giờ: giờ, phút, giây và millisecond.
- Phần `'Z'` tùy chọn ghi múi giờ theo dạng `+-hh:mm`. Chữ `Z` đơn lẻ nghĩa là UTC+0.

Các dạng ngắn hơn cũng được, như `YYYY-MM-DD` hoặc `YYYY-MM` hoặc thậm chí chỉ `YYYY`.

Lời gọi `Date.parse(str)` đọc chuỗi theo định dạng trên và trả về timestamp (số millisecond từ 1/1/1970 UTC+0). Nếu định dạng sai, trả về `NaN`.

Ví dụ:

```
let ms = Date.parse('2012-01-26T13:51:50.417-07:00');

alert(ms); // 1327611110417  (timestamp)
```

Chúng ta có thể tạo ngay một `new Date` object từ timestamp:

```
let date = new Date( Date.parse('2012-01-26T13:51:50.417-07:00') );

alert(date);
```

> **Tóm gọn 1 câu:** `Date.parse` đọc chuỗi theo định dạng chuẩn `YYYY-MM-DDTHH:mm:ss.sssZ` và trả về timestamp; chuỗi sai thì trả về `NaN`.

## [Tổng kết](#summary)

- Date và time trong JavaScript được thể hiện bằng [Date](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date) object. Ta không tạo được "chỉ ngày" hay "chỉ giờ": `Date` luôn mang cả hai.
- Tháng đếm từ zero (đúng vậy, tháng Giêng là tháng số 0).
- Thứ trong tuần trong `getDay()` cũng đếm từ zero (0 là Chủ nhật).
- `Date` tự sửa lại khi bạn gán giá trị ngoài phạm vi. Tiện để cộng/trừ ngày/tháng/giờ.
- Hai date trừ được nhau cho ra khoảng cách bằng millisecond. Vì `Date` đổi thành số là ra timestamp.
- Dùng `Date.now()` để lấy timestamp hiện tại cho nhanh.

Lưu ý: khác với nhiều hệ thống khác, timestamp trong JavaScript tính bằng millisecond, không phải giây.

Đôi khi ta cần đo thời gian chính xác hơn. JavaScript bản thân nó không có cách đo theo microsecond (một phần triệu giây), nhưng hầu hết môi trường đều cung cấp. Ví dụ, browser có [performance.now()](https://developer.mozilla.org/en-US/docs/Web/API/Performance/now) trả về số millisecond kể từ lúc trang bắt đầu tải, với độ chính xác microsecond (3 chữ số sau dấu phẩy):

```
alert(`Loading started ${performance.now()}ms ago`);
// Something like: "Loading started 34731.26000000001ms ago"
// .26 là microseconds (260 microseconds)
// more than 3 digits sau decimal point là precision errors, chỉ first 3 là correct
```

Node.js có module `microtime` và nhiều cách khác. Về mặt kỹ thuật, gần như thiết bị và môi trường nào cũng cho phép lấy độ chính xác cao hơn — chỉ là không nằm trong `Date` thôi.

> **Tóm gọn 1 câu:** `Date` luôn mang cả ngày lẫn giờ, tháng và thứ đếm từ 0, tự sửa giá trị ngoài phạm vi, trừ được nhau ra millisecond — và timestamp trong JS tính bằng millisecond chứ không phải giây.

---

---

## Các bài tập

## [Các bài tập](#tasks)

Phần này là nơi bạn tự tay luyện những gì đã đọc ở trên. Mỗi bài có đề, gợi ý và lời giải — nên thử sức trước khi xem đáp án.

> **Tóm gọn 1 câu:** Làm thử từng bài trước khi xem lời giải — chìa khóa nằm ở auto-correction và phép trừ hai date.

### [Create một date](#create-a-date)

mức độ quan trọng: 5

Tạo một `Date` object cho ngày: Feb 20, 2012, 3:12am. Múi giờ là local.

Show nó sử dụng `alert`.

lời giải

`new Date` dùng múi giờ local, nên điều quan trọng duy nhất cần nhớ là tháng bắt đầu từ zero.

Vậy February là số 1.

Đây là ví dụ dùng các con số làm thành phần ngày:

```
//new Date(year, month, date, hour, minute, second, millisecond)
let d1 = new Date(2012, 1, 20, 3, 12);
alert( d1 );
```

Ta cũng có thể tạo date từ một string, như thế này:

```
//new Date(datastring)
let d2 = new Date("2012-02-20T03:12");
alert( d2 );
```

> **Tóm gọn 1 câu:** Chỉ cần nhớ "tháng đếm từ 0" là tạo được date chính xác, dù dùng số hay chuỗi.

### [Show weekday](#show-a-weekday)

mức độ quan trọng: 5

Viết function `getWeekDay(date)` để hiện thứ trong tuần dạng ngắn: 'MO', 'TU', 'WE', 'TH', 'FR', 'SA', 'SU'.

Ví dụ:

```
let date = new Date(2012, 0, 3);  // 3 Jan 2012
alert( getWeekDay(date) );        // nên output "TU"
```

[Mở một sandbox với tests.](https://plnkr.co/edit/w5Wl0rZP07Svy7Y3?p=preview)

lời giải

Method `date.getDay()` trả về số thứ tự của thứ trong tuần, bắt đầu từ Chủ nhật (0).

Vậy ta làm một mảng tên thứ, để tra tên theo số — giống như tra danh bạ theo số nhà:

```
function getWeekDay(date) {
  let days = ['SU', 'MO', 'TU', 'WE', 'TH', 'FR', 'SA'];

  return days[date.getDay()];
}

let date = new Date(2014, 0, 3); // 3 Jan 2014
alert( getWeekDay(date) ); // FR
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/ZjPlwWmWqlM0z3Ny?p=preview)

> **Tóm gọn 1 câu:** Đưa tên thứ vào mảng theo đúng thứ tự "bắt đầu từ Chủ nhật", rồi tra bằng `getDay()` là xong.

### [European weekday](#european-weekday)

mức độ quan trọng: 5

Các nước châu Âu tính thứ trong tuần bắt đầu từ thứ Hai (số 1), rồi thứ Ba (số 2) cho đến Chủ nhật (số 7). Viết function `getLocalDay(date)` trả về thứ theo kiểu "châu Âu" của `date`.

```
let date = new Date(2012, 0, 3);  // 3 Jan 2012
alert( getLocalDay(date) );       // tuesday, nên show 2
```

[Mở một sandbox với tests.](https://plnkr.co/edit/JhFthIjddi6EQNSb?p=preview)

lời giải

```
function getLocalDay(date) {

  let day = date.getDay();

  if (day == 0) { // weekday 0 (sunday) là 7 trong european
    day = 7;
  }

  return day;
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/URgnxXZ63sXs43N0?p=preview)

> **Tóm gọn 1 câu:** `getDay()` cho 0 là Chủ nhật, nên chỉ cần đổi số 0 thành 7 là ra chuẩn châu Âu.

### [Which day của month was many days ago?](#which-day-of-month-was-many-days-ago)

mức độ quan trọng: 4

Tạo function `getDateAgo(date, days)` trả về ngày trong tháng tính từ `days` ngày trước mốc `date`.

Ví dụ, nếu hôm nay là ngày 20, thì `getDateAgo(new Date(), 1)` phải ra 19 và `getDateAgo(new Date(), 2)` phải ra 18.

Function phải chạy đúng cho `days=365` hoặc hơn nữa:

```
let date = new Date(2015, 0, 2);

alert( getDateAgo(date, 1) ); // 1, (1 Jan 2015)
alert( getDateAgo(date, 2) ); // 31, (31 Dec 2014)
alert( getDateAgo(date, 365) ); // 2, (2 Jan 2014)
```

P.S. Function không nên modify given `date`.

[Mở một sandbox với tests.](https://plnkr.co/edit/Am6hZucZGGcYNCTv?p=preview)

lời giải

Ý tưởng đơn giản: trừ đi số ngày cho trước từ `date`:

```
function getDateAgo(date, days) {
  date.setDate(date.getDate() - days);
  return date.getDate();
}
```

…Nhưng function không được làm thay đổi `date` gốc. Đây là điều quan trọng: code bên ngoài đưa date cho ta, họ không mong nó bị sửa. Giống như bạn mượn tài liệu của ai đó để tra — không được viết bẩn lên nó.

Vậy hãy clone date ra bản sao trước:

```
function getDateAgo(date, days) {
  let dateCopy = new Date(date);

  dateCopy.setDate(date.getDate() - days);
  return dateCopy.getDate();
}

let date = new Date(2015, 0, 2);

alert( getDateAgo(date, 1) ); // 1, (1 Jan 2015)
alert( getDateAgo(date, 2) ); // 31, (31 Dec 2014)
alert( getDateAgo(date, 365) ); // 2, (2 Jan 2014)
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/ak3n6AKGwa3nth59?p=preview)

> **Tóm gọn 1 câu:** Trừ ngày nhờ auto-correction của `setDate`, nhưng luôn làm việc trên bản sao để không làm hỏng `date` gốc.

### [Last day của month?](#last-day-of-month)

mức độ quan trọng: 5

Viết function `getLastDayOfMonth(year, month)` trả về ngày cuối cùng của tháng. Đôi khi là 30, 31, hoặc thậm chí 28/29 với tháng Hai.

Tham số:

- `year` – năm 4 chữ số, ví dụ 2012.
- `month` – tháng, từ 0 đến 11.

Ví dụ, `getLastDayOfMonth(2012, 1) = 29` (năm nhuận, tháng Hai).

[Mở một sandbox với tests.](https://plnkr.co/edit/mQ3ST6aen98dHxA0?p=preview)

lời giải

Hãy tạo một date của tháng kế tiếp, nhưng truyền số 0 làm ngày — giống như "quay lùi một bước" để đứng ngay ở ngày cuối tháng trước:

```
function getLastDayOfMonth(year, month) {
  let date = new Date(year, month + 1, 0);
  return date.getDate();
}

alert( getLastDayOfMonth(2012, 0) ); // 31
alert( getLastDayOfMonth(2012, 1) ); // 29
alert( getLastDayOfMonth(2013, 1) ); // 28
```

Ngày trong tháng bình thường bắt đầu từ 1, nhưng về mặt kỹ thuật ta có thể truyền số nào cũng được — date sẽ tự điều chỉnh. Truyền 0 nghĩa là "một ngày trước ngày mùng 1", nói cách khác: "ngày cuối cùng của tháng trước".

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/GJa2j6kDX97v1hoG?p=preview)

> **Tóm gọn 1 câu:** Mẹo hay: tạo date của "ngày 0" của tháng kế tiếp — auto-correction sẽ đưa bạn về đúng ngày cuối tháng cần tìm.

### [How many seconds have passed today?](#how-many-seconds-have-passed-today)

mức độ quan trọng: 5

Viết function `getSecondsToday()` trả về số giây đã trôi qua kể từ đầu ngày hôm nay.

Ví dụ, nếu bây giờ là `10:00 am`, và không có ngày chuyển giờ (daylight savings), thì:

```
getSecondsToday() == 36000 // (3600 * 10)
```

Function phải chạy đúng vào mọi ngày. Tức là không được gắn cứng giá trị "hôm nay" vào code.

lời giải

Để lấy số giây, ta tạo một date với ngày hiện tại nhưng giờ 00:00:00, rồi lấy "bây giờ" trừ đi nó.

Hiệu là số millisecond từ đầu ngày, chia 1000 để ra giây — giống như lấy giờ hiện tại trừ giờ xuất phát để biết đã đi bao lâu:

```
function getSecondsToday() {
  let now = new Date();

  // create object sử dụng current day/month/year
  let today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

  let diff = now - today; // ms difference
  return Math.round(diff / 1000); // make seconds
}

alert( getSecondsToday() );
```

Một cách giải khác: lấy giờ/phút/giây rồi quy hết ra giây rồi cộng lại:

```
function getSecondsToday() {
  let d = new Date();
  return d.getHours() * 3600 + d.getMinutes() * 60 + d.getSeconds();
}

alert( getSecondsToday() );
```

> **Tóm gọn 1 câu:** Tạo mốc "00:00:00 hôm nay" rồi lấy thời điểm hiện tại trừ đi (hoặc quy giờ:phút:giây ra giây) là ra đáp số.

### [How many seconds till tomorrow?](#how-many-seconds-till-tomorrow)

mức độ quan trọng: 5

Tạo function `getSecondsToTomorrow()` trả về số giây còn lại tới ngày mai.

Ví dụ, nếu bây giờ là `23:00`, thì:

```
getSecondsToTomorrow() == 3600
```

P.S. Function phải chạy đúng vào mọi ngày, "today" không được gắn cứng vào code.

lời giải

Để lấy số millisecond còn lại tới ngày mai, ta lấy "ngày mai lúc 00:00:00" trừ đi thời điểm hiện tại.

Trước tiên ta tạo mốc "ngày mai", rồi làm phép trừ:

```
function getSecondsToTomorrow() {
  let now = new Date();

  // tomorrow date
  let tomorrow = new Date(now.getFullYear(), now.getMonth(), now.getDate()+1);

  let diff = tomorrow - now; // difference trong ms
  return Math.round(diff / 1000); // convert sang seconds
}
```

Cách giải khác:

```
function getSecondsToTomorrow() {
  let now = new Date();
  let hour = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let totalSecondsToday = (hour * 60 + minutes) * 60 + seconds;
  let totalSecondsInADay = 86400;

  return totalSecondsInADay - totalSecondsToday;
}
```

Xin lưu ý: nhiều nước có Daylight Savings Time (ngày đồng hồ cộng/bớt một giờ theo mùa), nên có thể tồn tại ngày dài 23 hoặc 25 giờ. Ta có thể muốn xử lý riêng những ngày đó.

> **Tóm gọn 1 câu:** Lấy "ngày mai 00:00" trừ "bây giờ" (hoặc lấy 86400 trừ số giây đã trôi trong ngày) là ra số giây còn lại — nhưng nhớ để ý những ngày lệch giờ theo mùa.

### [Format relative date](#format-the-relative-date)

mức độ quan trọng: 4

Viết function `formatDate(date)` định dạng `date` như sau:

- Nếu từ `date` tới nay chưa đầy 1 giây, trả về `"right now"`.
- Nếu chưa đầy 1 phút, trả về `"n sec. ago"`.
- Nếu chưa đầy một giờ, trả về `"m min. ago"`.
- Còn lại, in ngày đầy đủ dạng `"DD.MM.YY HH:mm"`. Tức là `"ngày.tháng.năm giờ:phút"`, tất cả ghi bằng 2 chữ số, ví dụ `31.12.16 10:00`.

Ví dụ:

```
alert( formatDate(new Date(new Date - 1)) ); // "right now"

alert( formatDate(new Date(new Date - 30 * 1000)) ); // "30 sec. ago"

alert( formatDate(new Date(new Date - 5 * 60 * 1000)) ); // "5 min. ago"

// yesterday's date như 31.12.16 20:00
alert( formatDate(new Date(new Date - 86400 * 1000)) );
```

[Mở một sandbox với tests.](https://plnkr.co/edit/ZWpjBPAr0KAXsjIC?p=preview)

lời giải

Để lấy khoảng thời gian từ `date` tới bây giờ — hãy trừ hai date cho nhau.

```
function formatDate(date) {
  let diff = new Date() - date; // difference trong milliseconds

  if (diff < 1000) { // less than 1 second
    return 'right now';
  }

  let sec = Math.floor(diff / 1000); // convert diff sang seconds

  if (sec < 60) {
    return sec + ' sec. ago';
  }

  let min = Math.floor(diff / 60000); // convert diff sang minutes
  if (min < 60) {
    return min + ' min. ago';
  }

  // format date
  // add leading zeroes đến single-digit day/month/hours/minutes
  let d = date;
  d = [
    '0' + d.getDate(),
    '0' + (d.getMonth() + 1),
    '' + d.getFullYear(),
    '0' + d.getHours(),
    '0' + d.getMinutes()
  ].map(component => component.slice(-2)); // take last 2 digits của mỗi component

  // join components vào date
  return d.slice(0, 3).join('.') + ' ' + d.slice(3).join(':');
}

alert( formatDate(new Date(new Date - 1)) ); // "right now"

alert( formatDate(new Date(new Date - 30 * 1000)) ); // "30 sec. ago"

alert( formatDate(new Date(new Date - 5 * 60 * 1000)) ); // "5 min. ago"

// yesterday's date như 31.12.2016 20:00
alert( formatDate(new Date(new Date - 86400 * 1000)) );
```

Cách giải khác:

```
function formatDate(date) {
  let dayOfMonth = date.getDate();
  let month = date.getMonth() + 1;
  let year = date.getFullYear();
  let hour = date.getHours();
  let minutes = date.getMinutes();
  let diffMs = new Date() - date;
  let diffSec = Math.round(diffMs / 1000);
  let diffMin = diffSec / 60;
  let diffHour = diffMin / 60;

  // formatting
  year = year.toString().slice(-2);
  month = month < 10 ? '0' + month : month;
  dayOfMonth = dayOfMonth < 10 ? '0' + dayOfMonth : dayOfMonth;
  hour = hour < 10 ? '0' + hour : hour;
  minutes = minutes < 10 ? '0' + minutes : minutes;

  if (diffSec < 1) {
    return 'right now';
  } else if (diffMin < 1) {
    return `${diffSec} sec. ago`
  } else if (diffHour < 1) {
    return `${diffMin} min. ago`
  } else {
    return `${dayOfMonth}.${month}.${year} ${hour}:${minutes}`
  }
}
```

[Mở solution với tests trong một sandbox.](https://plnkr.co/edit/7ddZvBCnN68gruHs?p=preview)

> **Tóm gọn 1 câu:** Trừ hai date lấy số millisecond, rồi đi lần lượt các mức 1 giây – 1 phút – 1 giờ; phần in ngày chỉ là bổ sung số 0 vào trước cho đủ 2 chữ số.
