import sensor, image, time

# 初始化摄像头
sensor.reset()
sensor.set_pixformat(sensor.RGB565)
sensor.set_framesize(sensor.QQVGA)
sensor.skip_frames(time=2000)
sensor.set_auto_gain(False)
sensor.set_auto_whitebal(False)

# 设置乒乓球的颜色阈值（白色乒乓球）
thresholds = [(20, 100, -64, -8, 30, 127),(55, 88, -56, 15, 24, -7),(3, 93, -4, 21, 58, -10)]  # 白色阈值，需要根据实际情况调整

while True:
    img = sensor.snapshot().lens_corr(1.8)  # 拍摄图像并进行镜头畸变校正

    # 检测乒乓球
    blobs = img.find_blobs(thresholds, pixels_threshold=200, area_threshold=200)
    if blobs:
        # 找到最大的乒乓球
        max_blob = max(blobs, key=lambda b: b.area())
        img.draw_rectangle(max_blob.rect(), color=(255, 0, 0))  # 绘制矩形框
        img.draw_cross(max_blob.cx(), max_blob.cy(), color=(0, 255, 0))  # 绘制中心点

        # 提取圆形
        circles = img.find_circles(threshold=3500, x_margin=10, y_margin=10, r_margin=10,
                                   r_min=2, r_max=100, r_step=2)
        if circles:
            for c in circles:
                img.draw_circle(c.x(), c.y(), c.r(), color=(0, 0, 255))  # 绘制圆形
                print("检测到圆形，圆心：({}, {}), 半径: {}".format(c.x(), c.y(), c.r()))

                # 判断是否为标准乒乓球
                if (max_blob.cx() - c.x()) ** 2 + (max_blob.cy() - c.y()) ** 2 < c.r() ** 2:
                    print("标准乒乓球，无凹陷")
                else:
                    print("非标准乒乓球，可能存在凹陷")
        else:
            print("未检测到圆形")
    else:
        print("未检测到乒乓球")
