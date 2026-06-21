from PySide6.QtWidgets import QApplication, QMainWindow, QPushButton
import sys
from landingPage import MylandingPage

app = QApplication(sys.argv)

window = MylandingPage()

window.show()
app.exec()

