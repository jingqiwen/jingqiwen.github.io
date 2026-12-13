import sensor
from pyb import UART
import ustruct
sensor.reset()
sensor.set_pixformat(sensor.RGB565)
sensor.set_framesize(sensor.QQVGA)
sensor.skip_frames(time=2000)
sensor.set_auto_gain(False)
sensor.set_auto_whitebal(False)
uart = UART(3, 115200)
uart.init(115200, bits=8, parity=None, stop=1)
thresholds = [(20, 100, -64, -8, 30, 127), (55, 88, -56, 15, 24, -7), (95, 100, 2, -10, 18, -7),
             (64, 98, -17, 35, 59, 29),(100, 81, -34, 3, -12, 16)]
def sending_data(cx,cy):
    global uart;
    frame=[0x2C,18,cx%0xff,int(cx/0xff),cy%0xff,int(cy/0xff),0x5B];
    data = bytearray(frame)
    data = ustruct.pack("<bbhhhb",
                   0x2C,
                   0x12,
                   int(cx),
                   int(cy),
                   0x5B)
    uart.write(data);
while True:
    img = sensor.snapshot().lens_corr(1.7)
    blobs = img.find_blobs(thresholds, pixels_threshold=100, area_threshold=100)
    if blobs:
        circles = img.find_circles(threshold=3000, x_margin=10, y_margin=10, r_margin=20,
                                   r_min=1, r_max=100, r_step=2)
        if circles:
            circles_info = []
            for c in circles:
                circles_info.append((c, c.x(), c.y()))
            closest_circle, closest_x, closest_y = min(circles_info, key=lambda x: x[0].r())
            for c, x, y in circles_info:
                img.draw_circle(x, y, c.r(), color=(0, 0, 255), thickness=2)
                img.draw_cross(x, y, color=(0, 255, 0), size=5)
            img.draw_circle(closest_x, closest_y, closest_circle.r(), color=(255, 0, 0), thickness=2)
            img.draw_cross(closest_x, closest_y, color=(0, 0, 255), size=5)
            sending_data(closest_x, closest_y)
            print("最近的小球中心坐标：({}, {})".format(closest_x, closest_y))
        else:
            print("未检测到圆形")
    else:
        print("未检测到乒乓球")
    del img
