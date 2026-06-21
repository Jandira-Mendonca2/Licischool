from ui_landingPage import Ui_MainWindow
from PySide6.QtWidgets import QApplication, QMainWindow, QPushButton

class MylandingPage(QMainWindow, Ui_MainWindow):
    def __init__(self):
        super().__init__()
        self.setupUi(self)
        self.setWindowTitle("Landing Page")

        self.icon_name_widget.setHidden(True)

        self.dashboard_1.clicked.connect(self.switch_to_dashboardPage)
        self.dashboard_2.clicked.connect(self.switch_to_dashboardPage)

        self.inicio_1.clicked.connect(self.switch_to_inicioPage)
        self.inicio_2.clicked.connect(self.switch_to_inicioPage)

        self.inqueritos_1.clicked.connect(self.switch_to_inqueritosPage)
        self.inqueritos_2.clicked.connect(self.switch_to_inqueritosPage)

        self.perdidosAchados_1.clicked.connect(self.switch_to_perdidosPage)
        self.perdidosAchados_2.clicked.connect(self.switch_to_perdidosPage)

        self.tutoria_1.clicked.connect(self.switch_to_tutoriaPage)
        self.tutoria_2.clicked.connect(self.switch_to_tutoriaPage)

        self.ecommerce_1.clicked.connect(self.switch_to_ecommercePage)
        self.ecommerce_2.clicked.connect(self.switch_to_ecommercePage)



    def switch_to_dashboardPage(self):
        self.stackedWidget.setCurrentIndex(0)

    def switch_to_inicioPage(self):
        self.stackedWidget.setCurrentIndex(1)

    def switch_to_competicoesPage(self):
        self.stackedWidget.setCurrentIndex(2)

    def switch_to_explicacoesPage(self):
        self.stackedWidget.setCurrentIndex(3)
    
    def switch_to_inqueritosPage(self):
        self.stackedWidget.setCurrentIndex(4)

    def switch_to_perdidosPage(self):
        self.stackedWidget.setCurrentIndex(5)

    def switch_to_tutoriaPage(self):
        self.stackedWidget.setCurrentIndex(6)

    def switch_to_ecommercePage(self):
        self.stackedWidget.setCurrentIndex(7)
        
        