// ============ ЗАДАЧА 1: Печатные издания ============

class PrintEditionItem {
  constructor(name, releaseDate, pagesCount) {
    this.name = name;
    this.releaseDate = releaseDate;
    this.pagesCount = pagesCount;
    this._state = 100;
    this.type = null;
  }

  get state() {
    return this._state;
  }

  set state(value) {
    if (value < 0) {
      this._state = 0;
    } else if (value > 100) {
      this._state = 100;
    } else {
      this._state = value;
    }
  }

  fix() {
    this.state = this.state * 1.5;
  }
}

class Magazine extends PrintEditionItem {
  constructor(name, releaseDate, pagesCount) {
    super(name, releaseDate, pagesCount);
    this.type = "magazine";
  }
}

class Book extends PrintEditionItem {
  constructor(author, name, releaseDate, pagesCount) {
    super(name, releaseDate, pagesCount);
    this.author = author;
    this.type = "book";
  }
}

class NovelBook extends Book {
  constructor(author, name, releaseDate, pagesCount) {
    super(author, name, releaseDate, pagesCount);
    this.type = "novel";
  }
}

class FantasticBook extends Book {
  constructor(author, name, releaseDate, pagesCount) {
    super(author, name, releaseDate, pagesCount);
    this.type = "fantastic";
  }
}

class DetectiveBook extends Book {
  constructor(author, name, releaseDate, pagesCount) {
    super(author, name, releaseDate, pagesCount);
    this.type = "detective";
  }
}

// ============ ЗАДАЧА 2: Библиотека ============

class Library {
  constructor(name) {
    this.name = name;
    this.books = [];
  }

  addBook(book) {
    if (book.state > 30) {
      this.books.push(book);
    }
  }

  findBookBy(type, value) {
    return this.books.find(book => book[type] === value) || null;
  }

  giveBookByName(bookName) {
    const index = this.books.findIndex(book => book.name === bookName);
    if (index !== -1) {
      return this.books.splice(index, 1)[0];
    }
    return null;
  }
}

// ============ ЗАДАЧА 3: Журнал успеваемости * ============

class Student {
  constructor(name) {
    this.name = name;
    this.marks = {};
  }

  addMark(mark, subject) {
    // Валидация оценки
    if (mark < 2 || mark > 5) {
      return;
    }
    
    // Инициализация предмета, если нет
    if (!this.marks[subject]) {
      this.marks[subject] = [];
    }
    
    // Добавление оценки
    this.marks[subject].push(mark);
  }

  getAverageBySubject(subject) {
    // Если предмета нет — возвращаем 0
    if (!this.marks[subject] || this.marks[subject].length === 0) {
      return 0;
    }
    
    // Считаем среднее через reduce
    const sum = this.marks[subject].reduce((acc, cur) => acc + cur, 0);
    return sum / this.marks[subject].length;
  }

  getAverage() {
    const subjects = Object.keys(this.marks);
    
    // Если нет предметов — возвращаем 0
    if (subjects.length === 0) {
      return 0;
    }
    
    // Суммируем средние по всем предметам
    const totalAverage = subjects.reduce((sum, subject) => {
      return sum + this.getAverageBySubject(subject);
    }, 0);
    
    return totalAverage / subjects.length;
  }
}

// ============ ТЕСТИРОВАНИЕ ============

// Тест задачи 1
console.log("=== Тест задачи 1 ===");
const sherlock = new PrintEditionItem(
  "Полное собрание повестей и рассказов о Шерлоке Холмсе в одном томе",
  2019,
  1008
);
console.log("releaseDate:", sherlock.releaseDate); // 2019
console.log("state до fix():", sherlock.state); // 100
sherlock.fix();
console.log("state после fix():", sherlock.state); // 100 (не превысило 100)

const picknick = new FantasticBook(
  "Аркадий и Борис Стругацкие",
  "Пикник на обочине",
  1972,
  168
);
console.log("author:", picknick.author);
picknick.state = 10;
console.log("state после установки 10:", picknick.state);
picknick.fix();
console.log("state после fix() от 10:", picknick.state); // 15

// Тест задачи 2
console.log("\n=== Тест задачи 2 ===");
const library = new Library("Библиотека имени Ленина");

library.addBook(
  new DetectiveBook(
    "Артур Конан Дойл",
    "Полное собрание повестей и рассказов о Шерлоке Холмсе в одном томе",
    2019,
    1008
  )
);
library.addBook(
  new FantasticBook(
    "Аркадий и Борис Стругацкие",
    "Пикник на обочине",
    1972,
    168
  )
);
library.addBook(new NovelBook("Герберт Уэллс", "Машина времени", 1895, 138));
library.addBook(new Magazine("Мурзилка", 1924, 60));

console.log("findBookBy name 'Властелин колец':", library.findBookBy("name", "Властелин колец"));
console.log("findBookBy releaseDate 1924:", library.findBookBy("releaseDate", 1924)?.name);

console.log("Количество книг до выдачи:", library.books.length);
const givenBook = library.giveBookByName("Машина времени");
console.log("Выдана книга:", givenBook?.name);
console.log("Количество книг после выдачи:", library.books.length);

// Тестовый сценарий из задания
console.log("\n=== Тестовый сценарий ===");
const testLibrary = new Library("Тестовая");
testLibrary.addBook(new NovelBook("Автор 1919", "Книга 1919", 1919, 200));
testLibrary.addBook(new FantasticBook("Фантаст", "НФ книга", 2000, 300));

console.log("Найдена книга 1919 года:", testLibrary.findBookBy("releaseDate", 1919)?.name);

const borrowed = testLibrary.giveBookByName("НФ книга");
console.log("Выдана:", borrowed?.name);
borrowed.state = 20; // повредили
console.log("Состояние после повреждения:", borrowed.state);
borrowed.fix(); // восстановили
console.log("Состояние после восстановления:", borrowed.state);
testLibrary.addBook(borrowed); // пытаемся добавить обратно
console.log("Книга добавлена обратно?", testLibrary.books.includes(borrowed)); // true, т.к. 30 > 30 ❌

// Исправление: state = 30 не добавится, нужно > 30
borrowed.state = 31;
testLibrary.addBook(borrowed);
console.log("Книга добавлена при state=31?", testLibrary.books.includes(borrowed));

// Тест задачи 3
console.log("\n=== Тест задачи 3 ===");
const student = new Student("Олег Никифоров");
student.addMark(5, "химия");
student.addMark(5, "химия");
student.addMark(5, "физика");
student.addMark(4, "физика");
student.addMark(6, "физика"); // не добавится

console.log("Средний по физике:", student.getAverageBySubject("физика")); // 4.5
console.log("Средний по биологии:", student.getAverageBySubject("биология")); // 0
console.log("Общий средний:", student.getAverage()); // (5 + 4.5) / 2 = 4.75

// Краевые случаи
console.log("\n=== Краевые случаи ===");
const emptyStudent = new Student("Пустой");
console.log("Средний у пустого студента:", emptyStudent.getAverage()); // 0

const damagedBook = new PrintEditionItem("Убитая книга", 2000, 100);
damagedBook.state = -10;
console.log("state после установки -10:", damagedBook.state); // 0
damagedBook.state = 150;
console.log("state после установки 150:", damagedBook.state); // 100