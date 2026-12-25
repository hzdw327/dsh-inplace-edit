# 30-second demo

1. Create a folder containing `report.xlsx`.
2. Ask the agent:

```text
Open report.xlsx, change B4 to "已复核", preserve the existing formatting, save back to the same file, and report the changed cell and verification result.
```

3. The agent confirms the target path and planned cell change.
4. It saves the workbook to the same `report.xlsx` path.
5. It rereads the file and reports that B4 is `已复核`.
6. The folder still contains `report.xlsx`. It does not contain `report-final.xlsx` or `report-updated.xlsx`.
7. Open `report.xlsx` to confirm the visible change.
