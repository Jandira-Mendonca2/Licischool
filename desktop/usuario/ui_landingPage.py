# -*- coding: utf-8 -*-

################################################################################
## Form generated from reading UI file 'landingPage.ui'
##
## Created by: Qt User Interface Compiler version 6.10.2
##
## WARNING! All changes made in this file will be lost when recompiling UI file!
################################################################################

from PySide6.QtCore import (QCoreApplication, QDate, QDateTime, QLocale,
    QMetaObject, QObject, QPoint, QRect,
    QSize, QTime, QUrl, Qt)
from PySide6.QtGui import (QBrush, QColor, QConicalGradient, QCursor,
    QFont, QFontDatabase, QGradient, QIcon,
    QImage, QKeySequence, QLinearGradient, QPainter,
    QPalette, QPixmap, QRadialGradient, QTransform)
from PySide6.QtWidgets import (QApplication, QGridLayout, QHBoxLayout, QLabel,
    QLineEdit, QMainWindow, QPushButton, QSizePolicy,
    QSpacerItem, QStackedWidget, QVBoxLayout, QWidget)
import resources_rc

class Ui_MainWindow(object):
    def setupUi(self, MainWindow):
        if not MainWindow.objectName():
            MainWindow.setObjectName(u"MainWindow")
        MainWindow.resize(924, 598)
        MainWindow.setStyleSheet(u"background-color: rgb(245, 250, 254);")
        self.centralwidget = QWidget(MainWindow)
        self.centralwidget.setObjectName(u"centralwidget")
        self.gridLayout = QGridLayout(self.centralwidget)
        self.gridLayout.setObjectName(u"gridLayout")
        self.gridLayout.setContentsMargins(0, 0, 0, 0)
        self.icon_only_widget = QWidget(self.centralwidget)
        self.icon_only_widget.setObjectName(u"icon_only_widget")
        self.icon_only_widget.setStyleSheet(u"QWidget{\n"
"	\n"
"	background-color: rgb(203, 213, 225);\n"
"}\n"
"QPushButton{\n"
"	color: black;\n"
"	height: 30px;\n"
"	border: none;\n"
"	border-radius: 10px;\n"
"}\n"
"QPushButton:checked{\n"
"	background-color: #f5fafe;\n"
"	color: #92DB2D;\n"
"	font-weight: bold;\n"
"}\n"
"")
        self.verticalLayout_3 = QVBoxLayout(self.icon_only_widget)
        self.verticalLayout_3.setObjectName(u"verticalLayout_3")
        self.horizontalLayout_3 = QHBoxLayout()
        self.horizontalLayout_3.setObjectName(u"horizontalLayout_3")
        self.label = QLabel(self.icon_only_widget)
        self.label.setObjectName(u"label")
        self.label.setMinimumSize(QSize(40, 40))
        self.label.setMaximumSize(QSize(40, 40))
        self.label.setPixmap(QPixmap(u":/image/user.svg"))
        self.label.setScaledContents(True)

        self.horizontalLayout_3.addWidget(self.label)


        self.verticalLayout_3.addLayout(self.horizontalLayout_3)

        self.verticalLayout = QVBoxLayout()
        self.verticalLayout.setSpacing(17)
        self.verticalLayout.setObjectName(u"verticalLayout")
        self.verticalLayout.setContentsMargins(-1, 15, -1, -1)
        self.dashboard_2 = QPushButton(self.icon_only_widget)
        self.dashboard_2.setObjectName(u"dashboard_2")
        icon = QIcon()
        icon.addFile(u":/image/dashboard_black.png", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.dashboard_2.setIcon(icon)
        self.dashboard_2.setIconSize(QSize(30, 20))
        self.dashboard_2.setCheckable(True)
        self.dashboard_2.setAutoExclusive(True)

        self.verticalLayout.addWidget(self.dashboard_2)

        self.inicio_1 = QPushButton(self.icon_only_widget)
        self.inicio_1.setObjectName(u"inicio_1")
        icon1 = QIcon()
        icon1.addFile(u":/image/home.svg", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.inicio_1.setIcon(icon1)
        self.inicio_1.setIconSize(QSize(30, 20))
        self.inicio_1.setCheckable(True)
        self.inicio_1.setAutoExclusive(True)

        self.verticalLayout.addWidget(self.inicio_1)

        self.competicoes_1 = QPushButton(self.icon_only_widget)
        self.competicoes_1.setObjectName(u"competicoes_1")
        icon2 = QIcon()
        icon2.addFile(u":/image/condecoracao.png", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.competicoes_1.setIcon(icon2)
        self.competicoes_1.setIconSize(QSize(30, 20))
        self.competicoes_1.setCheckable(True)
        self.competicoes_1.setAutoExclusive(True)

        self.verticalLayout.addWidget(self.competicoes_1)

        self.explicacoes_1 = QPushButton(self.icon_only_widget)
        self.explicacoes_1.setObjectName(u"explicacoes_1")
        icon3 = QIcon()
        icon3.addFile(u":/image/pesquisa.png", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.explicacoes_1.setIcon(icon3)
        self.explicacoes_1.setIconSize(QSize(30, 20))
        self.explicacoes_1.setCheckable(True)
        self.explicacoes_1.setAutoExclusive(True)

        self.verticalLayout.addWidget(self.explicacoes_1)

        self.inqueritos_1 = QPushButton(self.icon_only_widget)
        self.inqueritos_1.setObjectName(u"inqueritos_1")
        icon4 = QIcon()
        icon4.addFile(u":/image/explicacao_black.png", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.inqueritos_1.setIcon(icon4)
        self.inqueritos_1.setIconSize(QSize(30, 20))
        self.inqueritos_1.setCheckable(True)
        self.inqueritos_1.setAutoExclusive(True)

        self.verticalLayout.addWidget(self.inqueritos_1)

        self.perdidosAchados_1 = QPushButton(self.icon_only_widget)
        self.perdidosAchados_1.setObjectName(u"perdidosAchados_1")
        icon5 = QIcon()
        icon5.addFile(u":/image/achados-e-perdidos.png", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.perdidosAchados_1.setIcon(icon5)
        self.perdidosAchados_1.setIconSize(QSize(30, 20))
        self.perdidosAchados_1.setCheckable(True)
        self.perdidosAchados_1.setAutoExclusive(True)

        self.verticalLayout.addWidget(self.perdidosAchados_1)

        self.tutoria_1 = QPushButton(self.icon_only_widget)
        self.tutoria_1.setObjectName(u"tutoria_1")
        icon6 = QIcon()
        icon6.addFile(u":/image/tutor.png", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.tutoria_1.setIcon(icon6)
        self.tutoria_1.setIconSize(QSize(30, 20))
        self.tutoria_1.setCheckable(True)
        self.tutoria_1.setAutoExclusive(True)

        self.verticalLayout.addWidget(self.tutoria_1)

        self.ecommerce_1 = QPushButton(self.icon_only_widget)
        self.ecommerce_1.setObjectName(u"ecommerce_1")
        icon7 = QIcon()
        icon7.addFile(u":/image/e-commerce.png", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.ecommerce_1.setIcon(icon7)
        self.ecommerce_1.setIconSize(QSize(30, 20))
        self.ecommerce_1.setCheckable(True)
        self.ecommerce_1.setAutoExclusive(True)

        self.verticalLayout.addWidget(self.ecommerce_1)


        self.verticalLayout_3.addLayout(self.verticalLayout)

        self.verticalSpacer = QSpacerItem(20, 105, QSizePolicy.Policy.Minimum, QSizePolicy.Policy.Expanding)

        self.verticalLayout_3.addItem(self.verticalSpacer)

        self.pushButton_6 = QPushButton(self.icon_only_widget)
        self.pushButton_6.setObjectName(u"pushButton_6")
        icon8 = QIcon()
        icon8.addFile(u":/image/log-out.svg", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.pushButton_6.setIcon(icon8)
        self.pushButton_6.setCheckable(True)

        self.verticalLayout_3.addWidget(self.pushButton_6)


        self.gridLayout.addWidget(self.icon_only_widget, 0, 0, 1, 1)

        self.icon_name_widget = QWidget(self.centralwidget)
        self.icon_name_widget.setObjectName(u"icon_name_widget")
        self.icon_name_widget.setStyleSheet(u"QWidget{\n"
"	\n"
"	background-color: rgb(203, 213, 225);\n"
"}\n"
"QPushButton{\n"
"	color: black;\n"
"	text-align: left;\n"
"	height: 30px;\n"
"    border: none;\n"
"	paddin-left: 10px;\n"
"	border-top-left-radius: 10px; \n"
"	border-bottom-left-radius: 10px; \n"
"}\n"
"QPushButton:checked{\n"
"	background-color: #f5fafe;\n"
"	color: #92DB2D;\n"
"	font-weight: bold;\n"
"}")
        self.verticalLayout_4 = QVBoxLayout(self.icon_name_widget)
        self.verticalLayout_4.setObjectName(u"verticalLayout_4")
        self.verticalLayout_4.setContentsMargins(-1, -1, 0, -1)
        self.horizontalLayout_2 = QHBoxLayout()
        self.horizontalLayout_2.setObjectName(u"horizontalLayout_2")
        self.horizontalLayout_2.setContentsMargins(-1, -1, 20, -1)
        self.label_2 = QLabel(self.icon_name_widget)
        self.label_2.setObjectName(u"label_2")
        self.label_2.setMinimumSize(QSize(40, 40))
        self.label_2.setMaximumSize(QSize(40, 40))
        self.label_2.setPixmap(QPixmap(u":/image/user.svg"))
        self.label_2.setScaledContents(True)

        self.horizontalLayout_2.addWidget(self.label_2)

        self.label_3 = QLabel(self.icon_name_widget)
        self.label_3.setObjectName(u"label_3")
        font = QFont()
        font.setPointSize(12)
        font.setBold(True)
        self.label_3.setFont(font)

        self.horizontalLayout_2.addWidget(self.label_3)


        self.verticalLayout_4.addLayout(self.horizontalLayout_2)

        self.verticalLayout_2 = QVBoxLayout()
        self.verticalLayout_2.setSpacing(17)
        self.verticalLayout_2.setObjectName(u"verticalLayout_2")
        self.verticalLayout_2.setContentsMargins(-1, 15, -1, -1)
        self.dashboard_1 = QPushButton(self.icon_name_widget)
        self.dashboard_1.setObjectName(u"dashboard_1")
        self.dashboard_1.setIcon(icon)
        self.dashboard_1.setCheckable(True)
        self.dashboard_1.setAutoExclusive(True)

        self.verticalLayout_2.addWidget(self.dashboard_1)

        self.inicio_2 = QPushButton(self.icon_name_widget)
        self.inicio_2.setObjectName(u"inicio_2")
        self.inicio_2.setIcon(icon1)
        self.inicio_2.setCheckable(True)
        self.inicio_2.setAutoExclusive(True)

        self.verticalLayout_2.addWidget(self.inicio_2)

        self.competicoes_2 = QPushButton(self.icon_name_widget)
        self.competicoes_2.setObjectName(u"competicoes_2")
        self.competicoes_2.setIcon(icon2)
        self.competicoes_2.setCheckable(True)
        self.competicoes_2.setAutoExclusive(True)

        self.verticalLayout_2.addWidget(self.competicoes_2)

        self.explicacoes_2 = QPushButton(self.icon_name_widget)
        self.explicacoes_2.setObjectName(u"explicacoes_2")
        self.explicacoes_2.setIcon(icon4)
        self.explicacoes_2.setCheckable(True)
        self.explicacoes_2.setAutoExclusive(True)

        self.verticalLayout_2.addWidget(self.explicacoes_2)

        self.inqueritos_2 = QPushButton(self.icon_name_widget)
        self.inqueritos_2.setObjectName(u"inqueritos_2")
        self.inqueritos_2.setIcon(icon3)
        self.inqueritos_2.setCheckable(True)
        self.inqueritos_2.setAutoExclusive(True)

        self.verticalLayout_2.addWidget(self.inqueritos_2)

        self.perdidosAchados_2 = QPushButton(self.icon_name_widget)
        self.perdidosAchados_2.setObjectName(u"perdidosAchados_2")
        self.perdidosAchados_2.setIcon(icon5)
        self.perdidosAchados_2.setCheckable(True)
        self.perdidosAchados_2.setAutoExclusive(True)

        self.verticalLayout_2.addWidget(self.perdidosAchados_2)

        self.tutoria_2 = QPushButton(self.icon_name_widget)
        self.tutoria_2.setObjectName(u"tutoria_2")
        self.tutoria_2.setIcon(icon6)
        self.tutoria_2.setCheckable(True)
        self.tutoria_2.setAutoExclusive(True)

        self.verticalLayout_2.addWidget(self.tutoria_2)

        self.ecommerce_2 = QPushButton(self.icon_name_widget)
        self.ecommerce_2.setObjectName(u"ecommerce_2")
        self.ecommerce_2.setIcon(icon7)
        self.ecommerce_2.setCheckable(True)
        self.ecommerce_2.setAutoExclusive(True)

        self.verticalLayout_2.addWidget(self.ecommerce_2)


        self.verticalLayout_4.addLayout(self.verticalLayout_2)

        self.verticalSpacer_2 = QSpacerItem(20, 105, QSizePolicy.Policy.Minimum, QSizePolicy.Policy.Expanding)

        self.verticalLayout_4.addItem(self.verticalSpacer_2)

        self.pushButton_14 = QPushButton(self.icon_name_widget)
        self.pushButton_14.setObjectName(u"pushButton_14")
        self.pushButton_14.setIcon(icon8)
        self.pushButton_14.setCheckable(True)

        self.verticalLayout_4.addWidget(self.pushButton_14)


        self.gridLayout.addWidget(self.icon_name_widget, 0, 1, 1, 1)

        self.main_menu = QWidget(self.centralwidget)
        self.main_menu.setObjectName(u"main_menu")
        self.verticalLayout_5 = QVBoxLayout(self.main_menu)
        self.verticalLayout_5.setObjectName(u"verticalLayout_5")
        self.header_widget = QWidget(self.main_menu)
        self.header_widget.setObjectName(u"header_widget")
        self.horizontalLayout_4 = QHBoxLayout(self.header_widget)
        self.horizontalLayout_4.setObjectName(u"horizontalLayout_4")
        self.menu = QPushButton(self.header_widget)
        self.menu.setObjectName(u"menu")
        self.menu.setStyleSheet(u"border:none;")
        icon9 = QIcon()
        icon9.addFile(u":/image/align-justify.svg", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.menu.setIcon(icon9)
        self.menu.setIconSize(QSize(30, 30))
        self.menu.setCheckable(True)

        self.horizontalLayout_4.addWidget(self.menu)

        self.horizontalSpacer_2 = QSpacerItem(183, 20, QSizePolicy.Policy.Expanding, QSizePolicy.Policy.Minimum)

        self.horizontalLayout_4.addItem(self.horizontalSpacer_2)

        self.horizontalLayout = QHBoxLayout()
        self.horizontalLayout.setObjectName(u"horizontalLayout")
        self.lineEdit = QLineEdit(self.header_widget)
        self.lineEdit.setObjectName(u"lineEdit")

        self.horizontalLayout.addWidget(self.lineEdit)

        self.pushButton_16 = QPushButton(self.header_widget)
        self.pushButton_16.setObjectName(u"pushButton_16")
        icon10 = QIcon()
        icon10.addFile(u":/image/search.svg", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.pushButton_16.setIcon(icon10)

        self.horizontalLayout.addWidget(self.pushButton_16)


        self.horizontalLayout_4.addLayout(self.horizontalLayout)

        self.horizontalSpacer = QSpacerItem(183, 20, QSizePolicy.Policy.Expanding, QSizePolicy.Policy.Minimum)

        self.horizontalLayout_4.addItem(self.horizontalSpacer)

        self.pushButton_17 = QPushButton(self.header_widget)
        self.pushButton_17.setObjectName(u"pushButton_17")
        self.pushButton_17.setStyleSheet(u"border:none;")
        icon11 = QIcon()
        icon11.addFile(u":/image/user.svg", QSize(), QIcon.Mode.Normal, QIcon.State.Off)
        self.pushButton_17.setIcon(icon11)

        self.horizontalLayout_4.addWidget(self.pushButton_17)


        self.verticalLayout_5.addWidget(self.header_widget)

        self.stackedWidget = QStackedWidget(self.main_menu)
        self.stackedWidget.setObjectName(u"stackedWidget")
        self.stackedWidget.setStyleSheet(u"background-color: rgb(255, 255, 255);")
        self.dashboard_page = QWidget()
        self.dashboard_page.setObjectName(u"dashboard_page")
        self.label_7 = QLabel(self.dashboard_page)
        self.label_7.setObjectName(u"label_7")
        self.label_7.setGeometry(QRect(170, 160, 271, 101))
        font1 = QFont()
        font1.setPointSize(20)
        self.label_7.setFont(font1)
        self.stackedWidget.addWidget(self.dashboard_page)
        self.inicio_page = QWidget()
        self.inicio_page.setObjectName(u"inicio_page")
        self.label_8 = QLabel(self.inicio_page)
        self.label_8.setObjectName(u"label_8")
        self.label_8.setGeometry(QRect(240, 150, 271, 101))
        self.label_8.setFont(font1)
        self.stackedWidget.addWidget(self.inicio_page)
        self.competicoes_page = QWidget()
        self.competicoes_page.setObjectName(u"competicoes_page")
        self.label_9 = QLabel(self.competicoes_page)
        self.label_9.setObjectName(u"label_9")
        self.label_9.setGeometry(QRect(190, 170, 271, 101))
        self.label_9.setFont(font1)
        self.stackedWidget.addWidget(self.competicoes_page)
        self.explicacoes_page = QWidget()
        self.explicacoes_page.setObjectName(u"explicacoes_page")
        self.label_10 = QLabel(self.explicacoes_page)
        self.label_10.setObjectName(u"label_10")
        self.label_10.setGeometry(QRect(170, 160, 271, 101))
        self.label_10.setFont(font1)
        self.stackedWidget.addWidget(self.explicacoes_page)
        self.inqueritos_page = QWidget()
        self.inqueritos_page.setObjectName(u"inqueritos_page")
        self.label_11 = QLabel(self.inqueritos_page)
        self.label_11.setObjectName(u"label_11")
        self.label_11.setGeometry(QRect(160, 170, 271, 101))
        self.label_11.setFont(font1)
        self.stackedWidget.addWidget(self.inqueritos_page)
        self.perdidos_page = QWidget()
        self.perdidos_page.setObjectName(u"perdidos_page")
        self.label_12 = QLabel(self.perdidos_page)
        self.label_12.setObjectName(u"label_12")
        self.label_12.setGeometry(QRect(160, 160, 371, 101))
        self.label_12.setFont(font1)
        self.stackedWidget.addWidget(self.perdidos_page)
        self.tutoria_page = QWidget()
        self.tutoria_page.setObjectName(u"tutoria_page")
        self.label_13 = QLabel(self.tutoria_page)
        self.label_13.setObjectName(u"label_13")
        self.label_13.setGeometry(QRect(220, 160, 271, 101))
        self.label_13.setFont(font1)
        self.stackedWidget.addWidget(self.tutoria_page)
        self.eCommerce_page = QWidget()
        self.eCommerce_page.setObjectName(u"eCommerce_page")
        self.label_6 = QLabel(self.eCommerce_page)
        self.label_6.setObjectName(u"label_6")
        self.label_6.setGeometry(QRect(170, 160, 271, 101))
        self.label_6.setFont(font1)
        self.stackedWidget.addWidget(self.eCommerce_page)

        self.verticalLayout_5.addWidget(self.stackedWidget)


        self.gridLayout.addWidget(self.main_menu, 0, 2, 1, 1)

        MainWindow.setCentralWidget(self.centralwidget)

        self.retranslateUi(MainWindow)
        self.menu.toggled.connect(self.icon_only_widget.setHidden)
        self.menu.toggled.connect(self.icon_name_widget.setVisible)
        self.ecommerce_1.toggled.connect(self.ecommerce_2.setChecked)
        self.tutoria_1.toggled.connect(self.tutoria_2.setChecked)
        self.perdidosAchados_1.toggled.connect(self.perdidosAchados_2.setChecked)
        self.inqueritos_1.toggled.connect(self.inqueritos_2.setChecked)
        self.explicacoes_1.toggled.connect(self.explicacoes_2.setChecked)
        self.competicoes_1.toggled.connect(self.competicoes_2.setChecked)
        self.inicio_1.toggled.connect(self.inicio_2.setChecked)
        self.dashboard_2.toggled.connect(self.dashboard_1.setChecked)
        self.dashboard_1.toggled.connect(self.dashboard_2.setChecked)
        self.inicio_2.toggled.connect(self.inicio_1.setChecked)
        self.competicoes_2.toggled.connect(self.competicoes_1.setChecked)
        self.explicacoes_2.toggled.connect(self.explicacoes_1.setChecked)
        self.inqueritos_2.toggled.connect(self.inqueritos_1.setChecked)
        self.perdidosAchados_2.toggled.connect(self.perdidosAchados_1.setChecked)
        self.tutoria_2.toggled.connect(self.tutoria_1.setChecked)
        self.ecommerce_2.toggled.connect(self.ecommerce_1.setChecked)
        self.pushButton_6.toggled.connect(MainWindow.close)
        self.pushButton_14.toggled.connect(MainWindow.close)

        QMetaObject.connectSlotsByName(MainWindow)
    # setupUi

    def retranslateUi(self, MainWindow):
        MainWindow.setWindowTitle(QCoreApplication.translate("MainWindow", u"MainWindow", None))
        self.label.setText("")
        self.dashboard_2.setText("")
        self.inicio_1.setText("")
        self.competicoes_1.setText("")
        self.explicacoes_1.setText("")
        self.inqueritos_1.setText("")
        self.perdidosAchados_1.setText("")
        self.tutoria_1.setText("")
        self.ecommerce_1.setText("")
        self.pushButton_6.setText("")
        self.label_2.setText("")
        self.label_3.setText(QCoreApplication.translate("MainWindow", u"SideBar", None))
        self.dashboard_1.setText(QCoreApplication.translate("MainWindow", u"Dashboard", None))
        self.inicio_2.setText(QCoreApplication.translate("MainWindow", u"Inicio", None))
        self.competicoes_2.setText(QCoreApplication.translate("MainWindow", u"Competi\u00e7\u00f5es", None))
        self.explicacoes_2.setText(QCoreApplication.translate("MainWindow", u"Explica\u00e7\u00f5es", None))
        self.inqueritos_2.setText(QCoreApplication.translate("MainWindow", u"Inqu\u00e9ritos", None))
        self.perdidosAchados_2.setText(QCoreApplication.translate("MainWindow", u"Perdidos e achados", None))
        self.tutoria_2.setText(QCoreApplication.translate("MainWindow", u"Tutoria", None))
        self.ecommerce_2.setText(QCoreApplication.translate("MainWindow", u"E-commerce", None))
        self.pushButton_14.setText(QCoreApplication.translate("MainWindow", u"Sair", None))
        self.menu.setText("")
        self.pushButton_16.setText("")
        self.pushButton_17.setText("")
        self.label_7.setText(QCoreApplication.translate("MainWindow", u"Dashboard page", None))
        self.label_8.setText(QCoreApplication.translate("MainWindow", u"Inicio page", None))
        self.label_9.setText(QCoreApplication.translate("MainWindow", u"Competi\u00e7\u00f5es page", None))
        self.label_10.setText(QCoreApplication.translate("MainWindow", u"Explica\u00e7\u00f5es page", None))
        self.label_11.setText(QCoreApplication.translate("MainWindow", u"Inqueritos page", None))
        self.label_12.setText(QCoreApplication.translate("MainWindow", u"Perdidos e achados page", None))
        self.label_13.setText(QCoreApplication.translate("MainWindow", u"Tutoria page", None))
        self.label_6.setText(QCoreApplication.translate("MainWindow", u"E-commerce page", None))
    # retranslateUi

