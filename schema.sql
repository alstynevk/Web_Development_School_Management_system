-- Veritas SchoolOS — Production Relational Schema (SQL Server / T-SQL)
-- Author: Alstyne Victor K. Arthur

CREATE DATABASE VeritasSchoolDB;
GO
USE VeritasSchoolDB;
GO

CREATE TABLE dbo.Students (
    StudentID      INT IDENTITY(1,1) PRIMARY KEY,
    AdmissionNo    VARCHAR(20) NOT NULL UNIQUE,
    FullName       NVARCHAR(120) NOT NULL,
    Grade          VARCHAR(20) NOT NULL,
    Section        CHAR(1) NOT NULL,
    House          VARCHAR(20) NOT NULL,
    GuardianName   NVARCHAR(120) NOT NULL,
    GuardianPhone  VARCHAR(20) NOT NULL,
    Status         VARCHAR(20) NOT NULL DEFAULT 'Enrolled'
);

CREATE TABLE dbo.Attendance (
    AttendanceID   INT IDENTITY(1,1) PRIMARY KEY,
    StudentID      INT NOT NULL FOREIGN KEY REFERENCES dbo.Students(StudentID) ON DELETE CASCADE,
    RollCallDate   DATE NOT NULL,
    Status         VARCHAR(15) NOT NULL CHECK (Status IN ('Present', 'Absent', 'Late', 'Excused')),
    Note           NVARCHAR(200) NULL,
    CONSTRAINT UQ_School_Attendance UNIQUE (StudentID, RollCallDate)
);

CREATE TABLE dbo.Examinations (
    ExamID         INT IDENTITY(1,1) PRIMARY KEY,
    StudentID      INT NOT NULL FOREIGN KEY REFERENCES dbo.Students(StudentID) ON DELETE CASCADE,
    TermName       NVARCHAR(50) NOT NULL,
    Subject        NVARCHAR(80) NOT NULL,
    MaxMarks       INT NOT NULL DEFAULT 100,
    MarksObtained  DECIMAL(5,2) NOT NULL,
    Grade          AS (
        CASE
            WHEN (MarksObtained / NULLIF(MaxMarks, 0)) * 100 >= 90 THEN 'A+'
            WHEN (MarksObtained / NULLIF(MaxMarks, 0)) * 100 >= 80 THEN 'A'
            WHEN (MarksObtained / NULLIF(MaxMarks, 0)) * 100 >= 70 THEN 'B+'
            WHEN (MarksObtained / NULLIF(MaxMarks, 0)) * 100 >= 60 THEN 'B'
            WHEN (MarksObtained / NULLIF(MaxMarks, 0)) * 100 >= 45 THEN 'C'
            ELSE 'F'
        END
    ) PERSISTED
);
GO
