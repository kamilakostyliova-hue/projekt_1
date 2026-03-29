Systemy L (2D) / L-Systems (2D Turtle Graphics) - algorytm gramatyczny generujący strukturę liniową;
parametry: reguły produkcji, kąt skrętu, liczba iteracji; animacja: iteracja po iteracji.

## Opis projektu
Projekt przedstawia interaktywną aplikację umożliwiającą wizualizację struktur algorytmicznych w grafice 2D.  
Aplikacja generuje struktury takie jak rośliny (L-system), krzak oraz spirala matematyczna. 

Struktury są tworzone dynamicznie podczas działania programu, a użytkownik może wpływać na ich wygląd poprzez zmianę parametrów.  
Aplikacja zawiera animację wzrostu oraz wykres przedstawiający zależność między iteracją a rozmiarem struktury. Kod generowano za pomoco AI. 

## Cel projektu
Celem projektu było stworzenie aplikacji umożliwiającej:
- wizualizację algorytmów w grafice 2D  
- obserwację procesu generowania struktury krok po kroku  
- interakcję użytkownika w czasie rzeczywistym  
- analizę wpływu parametrów na wynik działania  

## Technologie
Projekt został zrealizowany przy użyciu:
- HTML – struktura strony  
- CSS – styl i wygląd aplikacji  
- JavaScript – logika aplikacji  
- Canvas – rysowanie grafiki 2D  

## Algorytmy
W projekcie wykorzystano:

### L-system (system Lindenmayera)
- generowanie roślin i struktur rozgałęzionych  
- oparty na regułach przekształceń symboli  
- rozwijany iteracyjnie  

### Spirala matematyczna
- oparta na równaniach parametrycznych:  
x = t·cos(t)  
y = t·sin(t)  

## Funkcjonalności
- generowanie różnych struktur (roślina, krzak, spirala)  
- animacja wzrostu struktury  
- wykres przedstawiający wzrost w zależności od iteracji  
- zmiana parametrów w czasie rzeczywistym  
- interaktywne sterowanie (przyciski, suwaki)  

## Instrukcja uruchomienia
1. Pobierz lub sklonuj repozytorium  
2. Otwórz plik `index.html` w przeglądarce internetowej  
3. Korzystaj z aplikacji  

## Struktura projektu

Pojekt_1/
│
├── index.html # główna strona
├── style.css # styl aplikacji
├── script.js # logika i algorytmy
├── music.mp3 # muzyka w tle
├── README.md # dokumentacja projektu

## Analiza działania
- wraz ze wzrostem liczby iteracji zwiększa się złożoność struktury  
- większa liczba iteracji powoduje większe obciążenie aplikacji  
- zmiana parametrów wpływa bezpośrednio na wygląd i rozmiar struktury  

## Możliwe ulepszenia
- dodanie nowych algorytmów  
- optymalizacja wydajności  
- rozszerzenie projektu do grafiki 3D  
- zapis ustawień użytkownika  

## Wnioski
Projekt pokazuje, że algorytmy matematyczne mogą generować złożone i estetyczne struktury.  
Wizualizacja oraz animacja znacząco ułatwiają zrozumienie działania algorytmów.

## Repozytorium
Projekt dostępny na GitHubie.